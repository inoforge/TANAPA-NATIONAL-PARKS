(() => {
  'use strict';
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const story = one('#story');
  const hero = one('#elephant');
  const statement = one('#africa');
  const facts = one('#facts');
  const drift = one('.drift');
  const planes = all('.plate');
  const veil = one('.melt');
  const mapButton = one('.map-button');
  const portrait = one('.portrait');
  const pan = one('.portrait-pan');
  const record = new URLSearchParams(location.search).get('rec') === '1';
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => !record && motionPreference.matches;
  const ease = 'cubic-bezier(.19,.72,.2,1)';
  const clamp = value => Math.min(1, Math.max(0, value));
  let startTime;
  let camera;

  if (record) {
    document.documentElement.classList.add('recorder');
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    story.inert = true;
  }

  // Each heading keeps a single accessible name, independent of the animated spans.
  for (const fragment of all('[data-split]')) {
    const letters = document.createDocumentFragment();
    for (const char of fragment.textContent) {
      if (char === ' ') {
        letters.append(' ');
      } else {
        const span = document.createElement('span');
        span.className = 'letter';
        span.textContent = char;
        letters.append(span);
      }
    }
    fragment.setAttribute('aria-hidden', 'true');
    fragment.replaceChildren(letters);
  }

  const ring = one('.ticks');
  for (let i = 0; i < 48; i++) {
    const tick = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    tick.setAttribute('d', 'M42 0.8v8');
    tick.setAttribute('transform', 'rotate(' + (i * 7.5) + ' 42 42)');
    ring.append(tick);
  }

  function play(element, frames, duration, delay = 0, easing = ease, iterations = 1) {
    const animation = element.animate(frames, {
      duration, delay, easing, iterations, fill: 'backwards'
    });
    // Keep the recorder's motion on one clock even if the first frame takes time to paint.
    if (record) animation.startTime = startTime;
    return animation;
  }
  function fade(element, delay, y = 22, duration = 900) {
    play(element, [
      { opacity: 0, transform: 'translateY(' + y + 'px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], duration, delay);
  }

  function revealHero() {
    for (const plane of planes) {
      play(plane, [{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }], 2200, 0,
        'cubic-bezier(.18,.63,.29,1)');
    }
    fade(one('.nav'), 80, -14, 950);
    fade(one('.taxonomy'), 160, -12, 920);
    all('h1 .letter').forEach((letter, index) => {
      play(letter, [
        { opacity: 0, transform: 'translateY(.18em)', filter: 'blur(10px)' },
        { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
      ], 1000, 260 + 95 * index);
    });
    fade(mapButton, 1050, 24, 860);
  }

  function rise(selector, delay, interval) {
    all(selector + ' .letter').forEach((letter, index) => {
      play(letter, [
        { opacity: 0, transform: 'translateY(.55em) rotate(4deg)' },
        { opacity: 1, transform: 'translateY(0) rotate(0)' }
      ], 850, delay + index * interval);
    });
  }

  function revealStatement(at) {
    fade(one('.statement .label'), at, 14);
    rise('.statement', at + 60, 26);
    all('.round').forEach((circle, i) => {
      const time = at + (i ? 650 : 270);
      play(circle, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }],
        790, time, 'cubic-bezier(.26,1.58,.44,1)');
      play(circle.firstElementChild, [{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }],
        1250, time);
    });
    play(one('.emblem'), [
      { opacity: 0, transform: 'rotate(-90deg) scale(.6)' },
      { opacity: 1, transform: 'rotate(0) scale(1)' }
    ], 1100, at + 810);
  }

  function revealFacts(at) {
    fade(one('.facts-lead p'), at, 14);
    rise('.facts', at + 60, 30);
    fade(one('.profile p'), at + 190);
    fade(one('.fact-list'), at + 320);
    all('.fact-list div').forEach((row, i) => fade(row, at + 460 + 100 * i, 8, 720));
    fade(one('.listen'), at + 690);
    play(portrait, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }],
      1200, at + 120, 'cubic-bezier(.65,0,.2,1)');
    play(one('.portrait img'), [{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }],
      1450, at + 120);
  }

  // Keep unrevealed type out of view without hiding it from assistive technology.
  function onArrival(section, reveal) {
    if (!('IntersectionObserver' in window)) return;
    section.style.opacity = '0';
    let observer;
    function arrive() {
      observer.disconnect();
      window.removeEventListener('resize', observe);
      section.removeEventListener('focusin', focus);
      section.style.opacity = '';
      if (!reduced()) reveal(0);
    }
    function observe() {
      observer?.disconnect();
      // On narrow screens the facts column can be several viewports tall.
      const threshold = .35 * Math.min(1, window.innerHeight / section.offsetHeight);
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.intersectionRatio >= threshold)) arrive();
      }, { threshold });
      observer.observe(section);
    }
    function focus(event) {
      if (event.target !== section) arrive();
    }
    observe();
    section.addEventListener('focusin', focus);
    window.addEventListener('resize', observe);
  }

  function moveCamera() {
    const glide = 'cubic-bezier(.65,0,.35,1)';
    const stop = (top, ms, easing = 'linear') => ({
      transform: 'translate3d(0,' + -top + 'px,0)', offset: ms / 6500, easing
    });
    camera = story.animate([
      stop(0, 0), stop(0, 1950, glide), stop(statement.offsetTop, 3350),
      stop(statement.offsetTop, 4250, glide), stop(facts.offsetTop, 5550),
      stop(facts.offsetTop, 6500)
    ], { duration: 6500, fill: 'both' });
    camera.startTime = startTime;
  }

  let scheduled = false;
  function paint() {
    scheduled = false;
    const scroll = record ? -story.getBoundingClientRect().top : window.scrollY;
    const height = hero.offsetHeight;
    const y = Math.max(0, Math.min(scroll, height));
    const distance = y / height;
    const still = reduced();
    const melt = still ? 0 : clamp(distance / .6);
    const photo = portrait.getBoundingClientRect();
    const travel = clamp((window.innerHeight - photo.top) / (window.innerHeight + photo.height));

    drift.style.transform = 'translate3d(0,' + (still ? 0 : y * .32) + 'px,0)';
    veil.style.height = (34 + 66 * melt) + '%';
    veil.style.setProperty('--amount', melt);
    for (const plane of planes) plane.style.filter = melt ? 'blur(' + (6 * melt) + 'px)' : '';
    mapButton.style.opacity = 1 - clamp(melt * 2);
    mapButton.style.visibility = melt >= .5 ? 'hidden' : '';
    pan.style.transform = 'translateY(' + (still ? 0 : (travel * 2 - 1) * photo.height * .07) + 'px)';
    if (record && camera.playState !== 'finished') schedulePaint();
  }

  function schedulePaint() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paint);
    }
  }

  function start() {
    startTime = document.timeline.currentTime;
    if (!reduced()) {
      revealHero();
      play(ring, [{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], 16000, 0, 'linear', Infinity);
      if (record) {
        moveCamera();
        revealStatement(2650);
        revealFacts(4850);
      } else {
        onArrival(statement, revealStatement);
        onArrival(facts, revealFacts);
      }
    }
    document.documentElement.classList.remove('loading');
    if (!record) {
      window.addEventListener('scroll', schedulePaint, { passive: true });
      window.addEventListener('resize', schedulePaint);
      motionPreference.addEventListener('change', () => {
        if (reduced()) {
          story.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
          statement.style.opacity = facts.style.opacity = '';
        }
        schedulePaint();
      });
    }
    paint();
  }

  const ready = [document.fonts.ready, ...planes.map(el => (el.querySelector('img') || el).decode())];
  if (record) ready.push(...all('main img').map(img => img.decode()));
  Promise.allSettled(ready).then(() => requestAnimationFrame(start));
})();
