import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { defaultPortfolioData } from './src/data/defaultPortfolio.ts';
import type { InquiryItem, InquiryType, PortfolioData } from './src/types/portfolio.ts';

dotenv.config();

interface AdminAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

interface PersistedStore {
  portfolio: PortfolioData;
  inquiries: InquiryItem[];
  adminAuth: AdminAuthRecord | null;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'portfolio-store.json');
const PORT = 3000;

// Ephemeral HMAC secret fallback for signing short-lived admin session tokens
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function ensureStore(): PersistedStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: PersistedStore = {
      portfolio: defaultPortfolioData,
      inquiries: [],
      adminAuth: null,
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;
    return {
      portfolio: parsed.portfolio ?? defaultPortfolioData,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      adminAuth: parsed.adminAuth ?? null,
    };
  } catch {
    const fallback: PersistedStore = {
      portfolio: defaultPortfolioData,
      inquiries: [],
      adminAuth: null,
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

function saveStore(store: PersistedStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = path.resolve(DATA_DIR, `portfolio-store.${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function verifyEnvPasscode(candidate: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function verifyStoredPasscode(candidate: string, record: AdminAuthRecord): boolean {
  const candidateBuf = Buffer.from(hashPasscode(candidate, record.salt), 'hex');
  const storedBuf = Buffer.from(record.hash, 'hex');
  if (candidateBuf.length !== storedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(candidateBuf, storedBuf);
}

function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(12).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function sanitizePortfolioPayload(data: PortfolioData): PortfolioData | null {
  if (!data || typeof data !== 'object' || !data.profile || !Array.isArray(data.projects)) {
    return null;
  }
  if (!isSafeUrl(data.profile.linkedinUrl)) {
    return null;
  }
  for (const project of data.projects) {
    if (!project.id || !project.slug || !project.title || !isSafeUrl(project.coverImage)) {
      return null;
    }
  }
  return data;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid.' });
    return;
  }
  next();
}

const VALID_INQUIRY_TYPES: ReadonlySet<InquiryType> = new Set([
  'Job opportunity',
  'Freelance project',
  'Collaboration',
  'Other inquiry',
]);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Public portfolio read
  app.get('/api/portfolio', (_req, res) => {
    const store = ensureStore();
    res.json(store.portfolio);
  });

  // Public inquiry submission
  app.post('/api/inquiries', (req, res) => {
    const body = req.body as Partial<InquiryItem>;
    const type = body.type;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const serviceInterest = typeof body.serviceInterest === 'string' ? body.serviceInterest.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!type || !VALID_INQUIRY_TYPES.has(type)) {
      res.status(400).json({ error: 'Please select a valid inquiry category.' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({ error: 'Please share a brief message (at least 10 characters).' });
      return;
    }

    const store = ensureStore();
    const inquiry: InquiryItem = {
      id: crypto.randomUUID(),
      type,
      name: name.slice(0, 120) || 'Prospective Contact',
      email,
      company: company.slice(0, 120),
      serviceInterest: serviceInterest.slice(0, 120) || undefined,
      message,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    store.inquiries.unshift(inquiry);
    saveStore(store);
    res.status(201).json({ ok: true, id: inquiry.id });
  });

  // Admin status check (never leaks secret or hashes)
  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.json({ configured: true, source: 'env' });
      return;
    }
    const store = ensureStore();
    if (store.adminAuth) {
      res.json({ configured: true, source: 'claimed' });
      return;
    }
    res.json({ configured: false, source: 'unconfigured' });
  });

  // One-time first-run admin passcode setup (locks automatically once claimed or when env secret is set)
  app.post('/api/admin/setup', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.status(403).json({ error: 'Admin passcode is managed via environment configuration.' });
      return;
    }
    const store = ensureStore();
    if (store.adminAuth) {
      res.status(409).json({ error: 'Admin passcode has already been configured.' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 4 || passcode.length > 64) {
      res.status(400).json({ error: 'Passcode must be between 4 and 64 characters.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(passcode, salt);
    store.adminAuth = {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    };
    saveStore(store);
    const token = createSessionToken();
    res.status(201).json({ token });
  });

  // Admin login
  app.post('/api/admin/login', (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Please enter your passcode.' });
      return;
    }

    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      if (!verifyEnvPasscode(passcode, envPasscode)) {
        res.status(401).json({ error: 'Incorrect passcode.' });
        return;
      }
      res.json({ token: createSessionToken() });
      return;
    }

    const store = ensureStore();
    if (!store.adminAuth) {
      res.status(409).json({ error: 'Admin passcode not configured yet.' });
      return;
    }
    if (!verifyStoredPasscode(passcode, store.adminAuth)) {
      res.status(401).json({ error: 'Incorrect passcode.' });
      return;
    }
    res.json({ token: createSessionToken() });
  });

  // Admin verify session
  app.get('/api/admin/session', requireAdmin, (_req, res) => {
    res.json({ authenticated: true });
  });

  // Protected portfolio update
  app.put('/api/portfolio', requireAdmin, (req, res) => {
    const sanitized = sanitizePortfolioPayload(req.body as PortfolioData);
    if (!sanitized) {
      res.status(400).json({ error: 'Invalid portfolio payload or unsupported URL scheme.' });
      return;
    }
    const store = ensureStore();
    store.portfolio = sanitized;
    saveStore(store);
    res.json(store.portfolio);
  });

  // Protected reset to defaults
  app.post('/api/portfolio/reset', requireAdmin, (_req, res) => {
    const store = ensureStore();
    store.portfolio = defaultPortfolioData;
    saveStore(store);
    res.json(store.portfolio);
  });

  // Protected inquiries list & management
  app.get('/api/inquiries', requireAdmin, (_req, res) => {
    const store = ensureStore();
    res.json(store.inquiries);
  });

  app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
    const id = req.params.id;
    const status = req.body?.status;
    if (status !== 'new' && status !== 'reviewed') {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }
    const store = ensureStore();
    const target = store.inquiries.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    target.status = status;
    saveStore(store);
    res.json(target);
  });

  app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
    const id = req.params.id;
    const store = ensureStore();
    store.inquiries = store.inquiries.filter((item) => item.id !== id);
    saveStore(store);
    res.json({ ok: true });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Static asset caching headers for optimized media in both dev and production
  app.use('/assets', (_req, res, next) => {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    next();
  });

  // Vite middleware in dev, static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const vitePromise = createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use((req, res, next) => {
      vitePromise
        .then((vite) => vite.middlewares(req, res, next))
        .catch(next);
    });
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distPath, {
        maxAge: '1y',
        immutable: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer();
