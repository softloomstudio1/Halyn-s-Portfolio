import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import type {
  InquiryItem,
  PortfolioData,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio.ts';
import { MediaFrame } from './MediaFrame.tsx';

interface AdminViewProps {
  portfolio: PortfolioData;
  onPortfolioUpdated: (next: PortfolioData) => void;
  onExitAdmin: () => void;
}

type AdminTab = 'profile' | 'projects' | 'inquiries';

const CATEGORIES: ProjectCategory[] = [
  'Product Design',
  'UI/UX Design',
  'Branding',
  'Graphic Design',
  'Logo Design',
];

function createBlankProject(order: number): ProjectItem {
  const id = `proj-${Date.now()}`;
  return {
    id,
    slug: `project-${order}`,
    title: 'New Case Study',
    category: 'Product Design',
    projectType: 'Client Work',
    subtitle: 'Digital Product & Visual System',
    year: String(new Date().getFullYear()),
    role: 'Product & Brand Designer',
    timeline: '6 Weeks',
    tools: ['Figma', 'Design System'],
    featured: false,
    order,
    coverImage: '/src/assets/images/nexora_hero_fintech_1797299116983.jpg',
    summary: 'Concise overview of the problem solved and visual/product outcome.',
    deliverables: ['User Research', 'UI Design System', 'Interactive Prototype'],
    accessibilityNotes: 'Verified WCAG 2.1 AA contrast and keyboard navigation.',
    caseStudy: {
      overview: {
        purpose: 'Define the project goal and context.',
        duration: '6 Weeks',
        role: 'Lead Designer',
        team: 'Cross-functional product & engineering team',
        contextNote: '',
      },
      problem: {
        statement: 'Summarize the core user or business problem.',
        painPoints: ['Key friction point 1', 'Key friction point 2'],
      },
      research: {
        methods: ['User interviews', 'Competitive audit'],
        insights: ['Primary research finding'],
      },
      strategy: {
        direction: 'Describe the strategic product or brand direction.',
        priorities: ['P0: Core priority'],
      },
      process: {
        iaSummary: 'Information architecture and key flow decisions.',
        userFlowSteps: ['01. Entry', '02. Core Action', '03. Confirmation'],
        wireframeNotes: ['Key wireframe iteration note'],
      },
      design: {
        visualDirection: 'Describe typography, color tokens, and layout grid.',
        designSystemTokens: [
          { label: 'Canvas', value: '#F3F4F6' },
          { label: 'Accent', value: '#315EFB' },
        ],
        keyHighlights: ['Reusable Figma components and documented states.'],
      },
      validation: {
        approach: 'Usability testing or stakeholder review approach.',
        findings: ['Observed test finding'],
        iterations: ['Refinement made after feedback'],
      },
      outcome: {
        summary: 'Summarize project deliverables and transparent outcomes.',
        learnings: ['Key takeaway from the project'],
        nextSteps: ['Recommended next phase'],
      },
    },
  };
}

export function AdminView({
  portfolio,
  onPortfolioUpdated,
  onExitAdmin,
}: AdminViewProps) {
  // Keep admin token strictly in React memory
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<{
    loading: boolean;
    configured: boolean;
    source: string;
  }>({ loading: true, configured: true, source: 'env' });

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [draft, setDraft] = useState<PortfolioData>(() => structuredClone(portfolio));
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    portfolio.projects[0]?.id ?? ''
  );
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteProjId, setConfirmDeleteProjId] = useState<string | null>(null);

  useEffect(() => {
    setDraft(structuredClone(portfolio));
  }, [portfolio]);

  const checkStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/status');
      const data = (await res.json()) as { configured: boolean; source: string };
      setAuthStatus({
        loading: false,
        configured: Boolean(data.configured),
        source: data.source || 'env',
      });
    } catch {
      setAuthStatus({ loading: false, configured: true, source: 'env' });
    }
  }, []);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  const fetchInquiries = useCallback(async (authToken: string) => {
    setInquiriesLoading(true);
    try {
      const res = await fetch('/api/inquiries', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      if (res.ok) {
        const list = (await res.json()) as InquiryItem[];
        setInquiries(list);
      }
    } finally {
      setInquiriesLoading(false);
    }
  }, []);

  const handleSetupPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcodeInput.trim().length < 4) {
      setAuthError('Passcode must be at least 4 characters.');
      return;
    }
    if (passcodeInput !== confirmPasscodeInput) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not configure passcode.');
        await checkStatus();
      } else {
        setToken(data.token);
        setPasscodeInput('');
        setConfirmPasscodeInput('');
        await fetchInquiries(data.token);
      }
    } catch {
      setAuthError('Network error while setting passcode.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Incorrect passcode.');
      } else {
        setToken(data.token);
        setPasscodeInput('');
        await fetchInquiries(data.token);
      }
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveAll = async () => {
    if (!token) return;
    setSaving(true);
    setSaveError(null);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as PortfolioData & { error?: string };
      if (res.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        setSaveError(data.error || 'Failed to save changes.');
      } else {
        onPortfolioUpdated(data);
        setSaveMessage('All portfolio changes saved.');
        setTimeout(() => setSaveMessage(null), 3000);
      }
    } catch {
      setSaveError('Network error while saving changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    if (!token) return;
    setSaving(true);
    setSaveError(null);
    try {
      const res = await fetch('/api/portfolio/reset', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = (await res.json()) as PortfolioData;
        onPortfolioUpdated(data);
        setDraft(structuredClone(data));
        setSelectedProjectId(data.projects[0]?.id ?? '');
        setConfirmReset(false);
        setSaveMessage('Restored default portfolio content.');
        setTimeout(() => setSaveMessage(null), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleToggleInquiryStatus = async (item: InquiryItem) => {
    if (!token) return;
    const nextStatus = item.status === 'new' ? 'reviewed' : 'new';
    const res = await fetch(`/api/inquiries/${item.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((q) => (q.id === item.id ? { ...q, status: nextStatus } : q))
      );
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((q) => q.id !== id));
    }
  };

  // Unauthenticated View (First-run Setup or Passcode Login)
  if (!token) {
    return (
      <section className="max-w-md mx-auto px-5 py-16 md:py-24">
        <div className="bg-white hairline-border rounded-2xl p-6 md:p-8">
          <div className="w-10 h-10 rounded-lg bg-[#F3F4F6] hairline-border flex items-center justify-center text-[#171717] mb-5">
            <Lock className="w-4 h-4" aria-hidden="true" />
          </div>

          {authStatus.loading ? (
            <p className="text-sm text-[#667085]">Checking admin configuration...</p>
          ) : !authStatus.configured ? (
            <form onSubmit={handleSetupPasscode} className="space-y-4">
              <div>
                <p className="text-xs font-mono-tabular text-[#315EFB]">First-Run Setup</p>
                <h1 className="mt-1 font-display text-2xl font-semibold text-[#171717]">
                  Set Admin Passcode
                </h1>
                <p className="mt-2 text-xs leading-relaxed text-[#667085]">
                  Create your portfolio editor passcode (minimum 4 characters, e.g. <span className="font-mono-tabular font-semibold text-[#171717]">1111</span>). It is hashed securely on the server.
                </p>
              </div>

              <div>
                <label htmlFor="setup-passcode" className="block text-xs font-semibold text-[#171717] mb-1.5">
                  New Passcode
                </label>
                <input
                  id="setup-passcode"
                  type="password"
                  autoFocus
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode (e.g. 1111)"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg text-[#171717] focus:outline-none focus:border-[#315EFB]"
                />
              </div>

              <div>
                <label htmlFor="setup-confirm" className="block text-xs font-semibold text-[#171717] mb-1.5">
                  Confirm Passcode
                </label>
                <input
                  id="setup-confirm"
                  type="password"
                  required
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  placeholder="Re-enter passcode"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg text-[#171717] focus:outline-none focus:border-[#315EFB]"
                />
              </div>

              {authError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {authError}
                </p>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={onExitAdmin}
                  className="text-xs font-medium text-[#667085] hover:text-[#171717] cursor-pointer"
                >
                  Back to Portfolio
                </button>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#315EFB] hover:bg-[#172B4D] rounded-lg transition-colors cursor-pointer"
                >
                  {authBusy ? 'Saving...' : 'Claim & Enter Admin'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <p className="text-xs font-mono-tabular text-[#667085]">Portfolio CMS</p>
                <h1 className="mt-1 font-display text-2xl font-semibold text-[#171717]">
                  Admin Sign In
                </h1>
                <p className="mt-2 text-xs leading-relaxed text-[#667085]">
                  Enter your administrator passcode to edit projects, case studies, profile copy, and view inquiries.
                </p>
              </div>

              <div>
                <label htmlFor="admin-passcode" className="block text-xs font-semibold text-[#171717] mb-1.5">
                  Passcode
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  autoFocus
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg text-[#171717] focus:outline-none focus:border-[#315EFB]"
                />
              </div>

              {authError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {authError}
                </p>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={onExitAdmin}
                  className="text-xs font-medium text-[#667085] hover:text-[#171717] cursor-pointer"
                >
                  Back to Portfolio
                </button>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#171717] hover:bg-[#315EFB] rounded-lg transition-colors cursor-pointer"
                >
                  {authBusy ? 'Verifying...' : 'Sign In'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    );
  }

  const activeProject =
    draft.projects.find((p) => p.id === selectedProjectId) ?? draft.projects[0];

  const updateActiveProject = (updater: (proj: ProjectItem) => ProjectItem) => {
    if (!activeProject) return;
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === activeProject.id ? updater(p) : p)),
    }));
  };

  return (
    <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-10 md:py-14">
      {/* Admin Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 hairline-b">
        <div>
          <p className="text-xs font-mono-tabular text-[#315EFB]">Portfolio Admin CMS</p>
          <h1 className="mt-1 font-display text-2xl md:text-3xl font-semibold text-[#171717]">
            Manage Content &amp; Inquiries
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {saveMessage && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#315EFB] mr-2">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              {saveMessage}
            </span>
          )}
          {saveError && (
            <span className="text-xs font-semibold text-red-700 mr-2">{saveError}</span>
          )}

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#315EFB] hover:bg-[#172B4D] rounded-lg transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#667085] bg-white hover:text-[#171717] hairline-border rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="px-3 py-2 text-xs font-semibold text-white bg-red-700 rounded-lg cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-2 text-xs font-medium text-[#667085] bg-white hairline-border rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setToken(null);
              onExitAdmin();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#171717] bg-white hover:bg-[#F3F4F6] hairline-border rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F4F6] rounded-xl">
        {(
          [
            { id: 'projects', label: `Projects (${draft.projects.length})` },
            { id: 'profile', label: 'Profile & Copy' },
            {
              id: 'inquiries',
              label: `Inquiries (${inquiries.filter((i) => i.status === 'new').length} new)`,
            },
          ] as { id: AdminTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === 'inquiries' && token) fetchInquiries(token);
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-[#171717] shadow-xs'
                : 'text-[#667085] hover:text-[#171717]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content: PROJECTS */}
      {activeTab === 'projects' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Project List */}
          <div className="lg:col-span-4 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                const next = createBlankProject(draft.projects.length + 1);
                setDraft((prev) => ({ ...prev, projects: [...prev.projects, next] }));
                setSelectedProjectId(next.id);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-white bg-[#171717] hover:bg-[#315EFB] rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add New Project</span>
            </button>

            <div className="space-y-2 pt-2">
              {[...draft.projects]
                .sort((a, b) => a.order - b.order)
                .map((proj) => {
                  const active = proj.id === activeProject?.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        setSelectedProjectId(proj.id);
                        setConfirmDeleteProjId(null);
                      }}
                      className={`w-full text-left p-3.5 rounded-xl hairline-border transition-colors cursor-pointer ${
                        active ? 'bg-white border-[#315EFB]' : 'bg-white/60 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-sm font-semibold text-[#171717]">
                          {proj.title}
                        </p>
                        <span className="font-mono-tabular text-xs text-[#667085]">
                          #{proj.order}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {proj.category} · {proj.featured ? 'Featured' : 'Archive'}
                      </p>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Right Project Editor */}
          {activeProject && (
            <div className="lg:col-span-8 bg-white hairline-border rounded-2xl p-6 md:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4 hairline-b">
                <h2 className="font-display text-lg font-semibold text-[#171717]">
                  Editing: {activeProject.title}
                </h2>
                {draft.projects.length > 1 &&
                  (confirmDeleteProjId === activeProject.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const remaining = draft.projects.filter(
                            (p) => p.id !== activeProject.id
                          );
                          setDraft((prev) => ({ ...prev, projects: remaining }));
                          setSelectedProjectId(remaining[0]?.id ?? '');
                          setConfirmDeleteProjId(null);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-red-700 rounded-lg cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteProjId(null)}
                        className="px-2.5 py-1.5 text-xs text-[#667085] bg-[#F3F4F6] rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteProjId(activeProject.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete Project</span>
                    </button>
                  ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={activeProject.title}
                    onChange={(e) =>
                      updateActiveProject((p) => ({ ...p, title: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={activeProject.slug}
                    onChange={(e) =>
                      updateActiveProject((p) => ({
                        ...p,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
                      }))
                    }
                    className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#F3F4F6] hairline-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    Category
                  </label>
                  <select
                    value={activeProject.category}
                    onChange={(e) =>
                      updateActiveProject((p) => ({
                        ...p,
                        category: e.target.value as ProjectCategory,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    Project Type Label
                  </label>
                  <input
                    type="text"
                    value={activeProject.projectType}
                    onChange={(e) =>
                      updateActiveProject((p) => ({ ...p, projectType: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={activeProject.subtitle}
                    onChange={(e) =>
                      updateActiveProject((p) => ({ ...p, subtitle: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      Year
                    </label>
                    <input
                      type="text"
                      value={activeProject.year}
                      onChange={(e) =>
                        updateActiveProject((p) => ({ ...p, year: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={activeProject.order}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          order: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                      className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    Role
                  </label>
                  <input
                    type="text"
                    value={activeProject.role}
                    onChange={(e) =>
                      updateActiveProject((p) => ({ ...p, role: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    Timeline
                  </label>
                  <input
                    type="text"
                    value={activeProject.timeline}
                    onChange={(e) =>
                      updateActiveProject((p) => ({ ...p, timeline: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <input
                  id="proj-featured"
                  type="checkbox"
                  checked={activeProject.featured}
                  onChange={(e) =>
                    updateActiveProject((p) => ({ ...p, featured: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#315EFB]"
                />
                <label htmlFor="proj-featured" className="text-xs font-semibold text-[#171717]">
                  Feature on Homepage Selected Work (top 4 shown)
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-8">
                  <label className="block text-xs font-semibold text-[#171717] mb-1">
                    Cover Image Path or URL
                  </label>
                  <input
                    type="text"
                    value={activeProject.coverImage}
                    onChange={(e) =>
                      updateActiveProject((p) => ({ ...p, coverImage: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs font-mono-tabular bg-[#F3F4F6] hairline-border rounded-lg"
                  />
                </div>
                <div className="sm:col-span-4">
                  <MediaFrame
                    src={activeProject.coverImage}
                    alt={activeProject.title}
                    titleFallback={activeProject.title}
                    className="aspect-[4/3] rounded-lg hairline-border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#171717] mb-1">
                  Summary
                </label>
                <textarea
                  rows={2}
                  value={activeProject.summary}
                  onChange={(e) =>
                    updateActiveProject((p) => ({ ...p, summary: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
                />
              </div>

              {/* Structured Case Study Sections */}
              <div className="pt-4 hairline-t space-y-4">
                <h3 className="font-display text-sm font-semibold text-[#171717]">
                  Case Study Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      01. Overview Purpose
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.overview.purpose}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            overview: { ...p.caseStudy.overview, purpose: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      02. Problem Statement
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.problem.statement}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            problem: { ...p.caseStudy.problem, statement: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      03. Research Insights (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.research.insights.join('\n')}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            research: {
                              ...p.caseStudy.research,
                              insights: e.target.value.split('\n').filter(Boolean),
                            },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      04. Strategy Direction
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.strategy.direction}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            strategy: { ...p.caseStudy.strategy, direction: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      05. Process / IA Summary
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.process.iaSummary}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            process: { ...p.caseStudy.process, iaSummary: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      06. Design Visual Direction
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.design.visualDirection}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            design: { ...p.caseStudy.design, visualDirection: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      07. Validation Approach
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.validation.approach}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            validation: { ...p.caseStudy.validation, approach: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717] mb-1">
                      08. Outcome Summary
                    </label>
                    <textarea
                      rows={3}
                      value={activeProject.caseStudy.outcome.summary}
                      onChange={(e) =>
                        updateActiveProject((p) => ({
                          ...p,
                          caseStudy: {
                            ...p.caseStudy,
                            outcome: { ...p.caseStudy.outcome, summary: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F3F4F6] hairline-border rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab Content: PROFILE & COPY */}
      {activeTab === 'profile' && (
        <div className="mt-8 bg-white hairline-border rounded-2xl p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                Designer Name
              </label>
              <input
                type="text"
                value={draft.profile.name}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, name: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                Positioning Title
              </label>
              <input
                type="text"
                value={draft.profile.title}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, title: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                Location
              </label>
              <input
                type="text"
                value={draft.profile.location}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, location: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                Availability
              </label>
              <input
                type="text"
                value={draft.profile.availability}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, availability: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                Contact Email
              </label>
              <input
                type="email"
                value={draft.profile.email}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, email: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                LinkedIn Profile URL
              </label>
              <input
                type="url"
                value={draft.profile.linkedinUrl}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, linkedinUrl: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717] mb-1">
              Hero Headline
            </label>
            <input
              type="text"
              value={draft.profile.heroHeadline}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, heroHeadline: e.target.value },
                }))
              }
              className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                Hero Subheadline
              </label>
              <input
                type="text"
                value={draft.profile.heroSubheadline}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: { ...prev.profile, heroSubheadline: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717] mb-1">
                Tools (comma separated)
              </label>
              <input
                type="text"
                value={draft.profile.tools.join(', ')}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    profile: {
                      ...prev.profile,
                      tools: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717] mb-1">
              Hero Description
            </label>
            <textarea
              rows={2}
              value={draft.profile.heroDescription}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, heroDescription: e.target.value },
                }))
              }
              className="w-full px-3.5 py-2.5 text-sm bg-[#F3F4F6] hairline-border rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Tab Content: INQUIRIES */}
      {activeTab === 'inquiries' && (
        <div className="mt-8">
          {inquiriesLoading ? (
            <p className="text-sm text-[#667085]">Loading inquiries...</p>
          ) : inquiries.length === 0 ? (
            <div className="bg-white hairline-border rounded-2xl p-10 text-center">
              <p className="text-sm font-medium text-[#171717]">No contact inquiries yet.</p>
              <p className="mt-1 text-xs text-[#667085]">
                Submissions from the Contact page will appear here for review.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-white hairline-border rounded-xl p-5 md:p-6 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#667085]">
                      <span className="font-semibold text-[#315EFB]">{inq.type}</span>
                      <span className="mx-2 text-[#667085]" aria-hidden="true">·</span>
                      <span>{inq.status === 'new' ? 'New' : 'Reviewed'}</span>
                      <span className="mx-2 text-[#667085]" aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {new Date(inq.createdAt).toLocaleDateString('en-CA')}
                      </span>
                    </p>
                    <p className="font-display text-base font-semibold text-[#171717]">
                      {inq.name} ({inq.email})
                      {inq.company && (
                        <span className="font-normal text-[#667085]"> — {inq.company}</span>
                      )}
                    </p>
                    {inq.serviceInterest && (
                      <p className="text-xs font-medium text-[#171717]">
                        Scope / Role: {inq.serviceInterest}
                      </p>
                    )}
                    <p className="text-sm leading-relaxed text-[#667085] pt-1">
                      {inq.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleInquiryStatus(inq)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#171717] bg-[#F3F4F6] hover:bg-[#E5E7EB] hairline-border rounded-lg cursor-pointer"
                    >
                      {inq.status === 'new' ? 'Mark Reviewed' : 'Mark New'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteInquiry(inq.id)}
                      aria-label="Delete inquiry"
                      className="p-2 text-[#667085] hover:text-red-700 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
