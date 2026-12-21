import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { ResponsiveImage } from '../ResponsiveImage.tsx';

interface StorySlide {
  id: string;
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

const PIPULU_STORIES: readonly StorySlide[] = [
  {
    id: 'story-01-orange',
    src: '/assets/aistudio/PIPULU_Story_01_Orange_Revised_75069bc4.png',
    alt: 'PIPULU Instagram Story 01 — Orange Crush: Too Juicy To Handle',
    label: 'Story 01 — Orange Crush',
    width: 941,
    height: 1672,
  },
  {
    id: 'story-02-cherry',
    src: '/assets/aistudio/PIPULU_Story_02_Cherry_Revised_e054617a.png',
    alt: 'PIPULU Instagram Story 02 — Cherry Trouble: Little Rebel',
    label: 'Story 02 — Cherry Trouble',
    width: 941,
    height: 1672,
  },
  {
    id: 'story-03-peach',
    src: '/assets/aistudio/PIPULU_Story_03_Peach_Revised_cfca494c.png',
    alt: 'PIPULU Instagram Story 03 — Peach Please: Pick Your Pop',
    label: 'Story 03 — Peach Please',
    width: 941,
    height: 1671,
  },
] as const;

type SlotPosition = 'left' | 'center' | 'right';
type RotationDirection = 'next' | 'prev';

const STORY_COUNT = PIPULU_STORIES.length;
const SIDE_SCALE = 0.82;
const AUTOPLAY_INTERVAL_MS = 5000;
const TRANSITION_DURATION_MS = 900;
const TRANSITION_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

function getLayoutMetrics(containerWidth: number): { cardWidth: number; cardHeight: number; gap: number } {
  const safeWidth = Math.max(320, containerWidth);
  let gap = 32;
  let cardWidth: number;

  if (safeWidth < 640) {
    gap = 16;
    cardWidth = Math.min(280, Math.round(safeWidth * 0.68));
  } else if (safeWidth < 1024) {
    gap = 32;
    const horizontalPadding = 64;
    cardWidth = Math.round((safeWidth - horizontalPadding - gap * 2) / 2.64);
  } else {
    gap = 32;
    const horizontalPadding = 96;
    const maxCardWidth = safeWidth >= 1600 ? 410 : 370;
    cardWidth = Math.min(
      maxCardWidth,
      Math.round((safeWidth - horizontalPadding - gap * 2) / 2.64)
    );
  }

  const clampedWidth = Math.max(160, cardWidth);
  const cardHeight = Math.round((clampedWidth * 16) / 9);
  return { cardWidth: clampedWidth, cardHeight, gap };
}

function getSlotForStory(storyIdx: number, activeIdx: number): SlotPosition {
  const rel = ((storyIdx - activeIdx) % STORY_COUNT + STORY_COUNT) % STORY_COUNT;
  if (rel === 0) return 'center';
  if (rel === 1) return 'right';
  return 'left';
}

function getZIndexForSlot(slot: SlotPosition, lastDirection: RotationDirection): number {
  if (slot === 'center') return 30;
  if (lastDirection === 'next') {
    // Rotating forward (right -> center -> left -> right):
    // outgoing center lands on left (z-20), while the card crossing left -> right stays behind (z-10)
    return slot === 'left' ? 20 : 10;
  }
  // Rotating backward (left -> center -> right -> left):
  // outgoing center lands on right (z-20), while the card crossing right -> left stays behind (z-10)
  return slot === 'right' ? 20 : 10;
}

export function PipuluStoriesCarousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isOutsideRef = useRef<boolean>(true);

  // Start with Story 01 (index 0, Orange) so sequence runs Orange → Cherry → Peach
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lastDirection, setLastDirection] = useState<RotationDirection>('next');
  const [progressCycle, setProgressCycle] = useState<number>(0);
  const [inViewport, setInViewport] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [containerWidth, setContainerWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const metrics = useMemo(() => getLayoutMetrics(containerWidth), [containerWidth]);
  const { cardWidth, cardHeight, gap } = metrics;
  const centerToSide = 0.91 * cardWidth + gap; // 0.5 * W + gap + 0.41 * W

  // Track reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Responsive container measurement (updates only when width changes)
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const syncWidth = () => {
      const nextWidth = Math.round(section.clientWidth);
      if (nextWidth > 0) {
        setContainerWidth((prev) => (prev === nextWidth ? prev : nextWidth));
      }
    };

    syncWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', syncWidth, { passive: true });
      return () => window.removeEventListener('resize', syncWidth);
    }

    const resizeObserver = new ResizeObserver(syncWidth);
    resizeObserver.observe(section);
    return () => resizeObserver.disconnect();
  }, []);

  // Start/restart the synchronized progress bar and story rotation when entering the viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      setProgressCycle((prev) => prev + 1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (isOutsideRef.current) {
            isOutsideRef.current = false;
            setInViewport(true);
            setProgressCycle((prev) => prev + 1);
          }
        } else {
          isOutsideRef.current = true;
          setInViewport(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Single 5000ms timer synchronized with the active centered story's progress bar
  useEffect(() => {
    if (!inViewport || prefersReducedMotion) return;

    const timeoutId = window.setTimeout(() => {
      setLastDirection('next');
      setActiveIndex((prev) => (prev + 1) % STORY_COUNT);
      setProgressCycle((prev) => prev + 1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, progressCycle, inViewport, prefersReducedMotion]);

  const rotateTo = useCallback((direction: RotationDirection) => {
    setLastDirection(direction);
    setActiveIndex((prev) =>
      direction === 'next'
        ? (prev + 1) % STORY_COUNT
        : (prev - 1 + STORY_COUNT) % STORY_COUNT
    );
    setProgressCycle((prev) => prev + 1);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        rotateTo('next');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rotateTo('prev');
      }
    },
    [rotateTo]
  );

  return (
    <section
      ref={sectionRef}
      aria-label="PIPULU Instagram Stories"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="w-full bg-[#FFF1DF] py-16 md:py-20 lg:py-24 overflow-hidden select-none focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#9E3128]"
    >
      <div
        style={{ height: `${cardHeight}px` }}
        className="relative w-full"
      >
        {PIPULU_STORIES.map((story, idx) => {
          const slot = getSlotForStory(idx, activeIndex);
          const isCenter = slot === 'center';
          const x =
            slot === 'center'
              ? 0
              : slot === 'right'
              ? centerToSide
              : -centerToSide;
          const scale = isCenter ? 1 : SIDE_SCALE;
          const zIndex = getZIndexForSlot(slot, lastDirection);

          return (
            <button
              key={story.id}
              type="button"
              data-slot={slot}
              aria-label={`${story.label} (${idx + 1} of ${STORY_COUNT})`}
              aria-current={isCenter ? 'true' : undefined}
              onClick={() => {
                if (slot === 'left') {
                  rotateTo('prev');
                } else if (slot === 'right') {
                  rotateTo('next');
                }
              }}
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                marginLeft: `${-cardWidth / 2}px`,
                marginTop: `${-cardHeight / 2}px`,
                transform: `translate3d(${x.toFixed(2)}px, 0px, 0px) scale(${scale})`,
                transition: `transform ${TRANSITION_DURATION_MS}ms ${TRANSITION_EASING}`,
                zIndex,
              }}
              className={`absolute left-1/2 top-1/2 block rounded-[16px] overflow-hidden opacity-100 p-0 border-0 bg-transparent appearance-none origin-center will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E3128] ${
                isCenter ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <ResponsiveImage
                src={story.src}
                alt={story.alt}
                sizes="(max-width: 639px) 68vw, (max-width: 1023px) 36vw, 410px"
                draggable={false}
                className="w-full h-full aspect-[9/16] object-cover object-center block rounded-[16px] pointer-events-none select-none opacity-100"
              />

              {/* Three-segment Story Progress Indicator (2.2% top, 4% horizontal margins, 4px gap) */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-[2.2%] left-[4%] right-[4%] z-10 flex items-center gap-[4px] transition-opacity duration-300 ${
                  isCenter ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {PIPULU_STORIES.map((seg, segIdx) => {
                  const isCompleted = segIdx < idx;
                  const isCurrent = segIdx === idx;

                  return (
                    <span
                      key={seg.id}
                      className="flex-1 h-[2.5px] rounded-full bg-white/45 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                    >
                      {isCompleted && (
                        <span className="block w-full h-full bg-white rounded-full" />
                      )}
                      {isCurrent && isCenter && (
                        prefersReducedMotion ? (
                          <span className="block w-full h-full bg-white rounded-full" />
                        ) : inViewport ? (
                          <span
                            key={`${story.id}-${progressCycle}`}
                            style={{ animationDuration: `${AUTOPLAY_INTERVAL_MS}ms` }}
                            className="pipulu-story-progress-fill block w-full h-full bg-white rounded-full"
                          />
                        ) : null
                      )}
                    </span>
                  );
                })}
              </div>
            </button>
          );
        })}
      </div>

      <span className="sr-only" aria-live="polite">
        Showing {PIPULU_STORIES[activeIndex].label}
      </span>
    </section>
  );
}
