import { useLayoutEffect, useRef } from 'react';
import { site } from '../site';

const DURATION = 500;
const EASING = 'cubic-bezier(.22, .8, .26, 1)';

function ghost(className: string, text: string, left: number, top: number) {
  const element = document.createElement('span');
  element.className = className;
  element.textContent = text;
  element.style.left = `${left}px`;
  element.style.top = `${top}px`;
  return element;
}

export function AddressHeading({ page }: { page: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const effectsRef = useRef<HTMLSpanElement>(null);
  const previousPage = useRef(page);

  // Route transition: the menu word flies up into the path part of the address while
  // the old word fades out. Everything temporary lives in `effects` and is removed by
  // the cleanup, so an interrupted transition can never leave the heading empty.
  useLayoutEffect(() => {
    const from = previousPage.current;
    previousPage.current = page;
    if (from === page) return;

    const heading = headingRef.current;
    const word = wordRef.current;
    const cursor = cursorRef.current;
    const effects = effectsRef.current;
    const source = document.querySelector<HTMLElement>(`[data-nav="${page}"]`);
    if (!heading || !word || !cursor || !effects || !source) return;
    if (typeof word.animate !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const origin = heading.getBoundingClientRect();
    const target = word.getBoundingClientRect();
    const start = source.getBoundingClientRect();
    if (!target.width || !start.width) return;
    const left = target.left - origin.left;
    const top = target.top - origin.top;

    const outgoing = ghost('address-ghost page', from, left, top);
    const incoming = ghost('address-ghost address-ghost-incoming', '', left, top);
    const italic = ghost('page', page, 0, 0);
    const upright = ghost('address-ghost-upright', page, 0, 0);
    incoming.append(italic, upright);
    effects.append(outgoing, incoming);

    const scale = start.width / target.width;
    const dx = start.left - target.left;
    const dy = start.top + start.height / 2 - (target.top + target.height / 2);
    const cursorShift = outgoing.getBoundingClientRect().width - target.width;
    const timing: KeyframeAnimationOptions = { duration: DURATION, easing: EASING, fill: 'both' };

    word.style.opacity = '0';
    const flight = incoming.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { transform: 'none' }],
      timing,
    );
    const animations = [
      flight,
      italic.animate([{ opacity: 0 }, { opacity: 1 }], timing),
      upright.animate([{ opacity: 1 }, { opacity: 0 }], timing),
      outgoing.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'both' }),
      cursor.animate([{ transform: `translateX(${cursorShift}px)` }, { transform: 'none' }], {
        duration: DURATION,
        easing: EASING,
      }),
    ];

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      animations.forEach((animation) => animation.cancel());
      effects.replaceChildren();
      word.style.opacity = '';
    };
    flight.finished.then(finish, () => {});
    return finish;
  }, [page]);

  return (
    <header>
      <h1 className="address" ref={headingRef}>
        <span className="domain">{site.domain}</span>
        <span className="slash">/</span>
        <span className="page" ref={wordRef}>
          {page}
        </span>
        <span className="cursor" ref={cursorRef} aria-hidden="true" />
        <span className="address-effects" ref={effectsRef} aria-hidden="true" />
      </h1>
    </header>
  );
}
