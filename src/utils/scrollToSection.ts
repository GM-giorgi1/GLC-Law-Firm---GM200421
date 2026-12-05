/**
 * Smoothly scrolls to a section by ID while accounting for the fixed global navbar height.
 * Returns true if the element was found and scrolled to, false otherwise.
 */
export function scrollToSection(sectionId: string, behavior: ScrollBehavior = 'smooth'): boolean {
  if (typeof window === 'undefined' || !sectionId) return false;
  const el = document.getElementById(sectionId);
  if (!el) return false;

  const navbar = document.querySelector<HTMLElement>('header[data-global-navbar="true"]');
  const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 76;
  const targetTop = el.getBoundingClientRect().top + window.scrollY - navbarHeight - 8;

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior,
  });

  return true;
}

let activeRetryTimer: number | null = null;

/**
 * Scrolls to a section ID, retrying briefly if deferred sections are still mounting.
 * Returns a cleanup callback to cancel pending retries.
 */
export function scrollToSectionWithRetry(
  sectionId: string,
  behavior: ScrollBehavior = 'smooth',
  maxWaitMs = 2500,
  intervalMs = 60
): () => void {
  if (activeRetryTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeRetryTimer);
    activeRetryTimer = null;
  }

  if (typeof window === 'undefined' || !sectionId) {
    return () => {};
  }

  if (scrollToSection(sectionId, behavior)) {
    return () => {};
  }

  const deadline = Date.now() + maxWaitMs;
  let cancelled = false;

  const attempt = () => {
    if (cancelled) return;
    if (scrollToSection(sectionId, behavior)) {
      activeRetryTimer = null;
      return;
    }
    if (Date.now() < deadline) {
      activeRetryTimer = window.setTimeout(attempt, intervalMs);
    } else {
      activeRetryTimer = null;
    }
  };

  activeRetryTimer = window.setTimeout(attempt, intervalMs);

  return () => {
    cancelled = true;
    if (activeRetryTimer !== null) {
      window.clearTimeout(activeRetryTimer);
      activeRetryTimer = null;
    }
  };
}
