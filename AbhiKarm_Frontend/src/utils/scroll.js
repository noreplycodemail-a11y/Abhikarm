function getTrueDocumentTop(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return null;

  const layer = el.closest('[data-curtain-layer]') || el.closest('#hero');
  const main = layer?.parentElement;
  if (layer && main) {
    let top = main.getBoundingClientRect().top + window.scrollY;
    for (const child of main.children) {
      if (child === layer) break;
      top += child.getBoundingClientRect().height;
    }
    if (el !== layer) {
      top += el.getBoundingClientRect().top - layer.getBoundingClientRect().top;
    }
    return top;
  }

  return el.getBoundingClientRect().top + window.scrollY;
}

export function smoothScrollTo(target, offset = -72) {
  const isHeroTop = target === '#hero' || target === 0;
  let scrollTarget = isHeroTop ? 0 : target;
  const resolvedOffset = isHeroTop ? 0 : offset;

  if (!isHeroTop && typeof target !== 'number') {
    const trueTop = getTrueDocumentTop(target);
    if (trueTop !== null) {
      scrollTarget = Math.max(0, trueTop + resolvedOffset);
    }
  }

  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(scrollTarget, {
      offset: typeof scrollTarget === 'number' ? 0 : resolvedOffset,
      duration: 1.15,
    });
    return;
  }

  if (typeof scrollTarget === 'number') {
    window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
    return;
  }

  const el = typeof scrollTarget === 'string' ? document.querySelector(scrollTarget) : scrollTarget;
  el?.scrollIntoView({ behavior: 'smooth' });
}
