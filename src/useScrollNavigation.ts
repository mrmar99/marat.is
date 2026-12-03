import { useEffect, useRef } from 'react';
import { slugs, type Page, type Slug } from './routes';

const WHEEL_THRESHOLD = 60; // accumulated wheel delta, px
const SWIPE_THRESHOLD = 70; // finger travel, px
const COOLDOWN = 700; // ms after a navigation
const GESTURE_GAP = 180; // ms without wheel events before a new gesture counts
const SCROLL_SETTLE = 300; // ms after real scrolling before the edge counts as reached

function atTop() {
  return window.scrollY <= 1;
}

function atBottom() {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
}

/**
 * Scrolling past the end of a section opens the next one in the menu; scrolling
 * above the start opens the previous one. Supplements the visible menu — a page
 * that still has content to scroll scrolls normally first.
 */
export function useScrollNavigation(page: Page, navigate: (to: Slug) => void) {
  const current = useRef(page);
  current.current = page;

  useEffect(() => {
    let accumulated = 0;
    let lockedUntil = 0;
    let lastScrollAt = 0;
    let lastWheelAt = 0;
    let gestureScrolledPage = false;

    const step = (direction: 1 | -1) => {
      const index = (slugs as readonly Page[]).indexOf(current.current);
      const target = index === -1 ? undefined : slugs[index + direction]; // the 404 page is not in the menu
      if (!target) return false;
      navigate(target);
      return true;
    };

    const onScroll = () => {
      lastScrollAt = performance.now();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0) return; // pinch-zoom or horizontal scroll
      const now = performance.now();

      // Swallow the rest of the gesture (trackpad inertia) that triggered a navigation,
      // so it neither skips a section nor scrolls the one that just opened.
      if (now < lockedUntil) {
        lockedUntil = Math.max(lockedUntil, now + GESTURE_GAP);
        event.preventDefault();
        return;
      }
      // A pause between wheel events starts a new gesture.
      if (now - lastWheelAt > GESTURE_GAP) {
        accumulated = 0;
        gestureScrolledPage = false;
      }
      lastWheelAt = now;

      const direction = event.deltaY > 0 ? 1 : -1;
      const atEdge = direction === 1 ? atBottom() : atTop();
      // A gesture that scrolls the page is reading it, not leaving it — even if it
      // carries on after reaching the edge. Leaving takes a fresh gesture at the edge.
      if (!atEdge || now - lastScrollAt < SCROLL_SETTLE) gestureScrolledPage = true;
      if (gestureScrolledPage) {
        accumulated = 0;
        return;
      }

      if (Math.sign(accumulated) !== direction) accumulated = 0;
      accumulated += event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? event.deltaY : event.deltaY * 40;

      if (Math.abs(accumulated) >= WHEEL_THRESHOLD) {
        accumulated = 0;
        if (step(direction)) {
          lockedUntil = now + COOLDOWN;
          event.preventDefault(); // this event must not scroll the section that just opened
        }
      }
    };

    let touchStartY: number | null = null;
    let touchStartedAtTop = false;
    let touchStartedAtBottom = false;

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        touchStartY = null;
        return;
      }
      touchStartY = event.touches[0].clientY;
      touchStartedAtTop = atTop();
      touchStartedAtBottom = atBottom();
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (touchStartY === null) return;
      const travel = touchStartY - event.changedTouches[0].clientY; // > 0: finger moved up
      touchStartY = null;
      const now = performance.now();
      if (now < lockedUntil || Math.abs(travel) < SWIPE_THRESHOLD) return;

      const direction = travel > 0 ? 1 : -1;
      const startedAtEdge = direction === 1 ? touchStartedAtBottom : touchStartedAtTop;
      const stillAtEdge = direction === 1 ? atBottom() : atTop();
      if (startedAtEdge && stillAtEdge && step(direction)) lockedUntil = now + COOLDOWN;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [navigate]);
}
