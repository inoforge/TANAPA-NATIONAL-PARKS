(() => {
  'use strict';
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const query = one('#query');
  const matches = one('#matches');
  const audio = one('audio');
  const slider = one('.progress input');
  const toggle = one('#toggle');
  const markers = all('.park-map button');
  let currentPark = 0;

  const parks = [
    'The Tarangire River draws elephant families into the park in the dry season. Look for them among the baobabs and along the riverbanks.',
    'Beyond the open plains, elephants browse in the acacia woodlands of the central and northern Serengeti. Family groups often move between shade and water.',
    'In southern Tanzania, elephants follow the Great Ruaha River. In the dry season, they dig through the sand of smaller riverbeds to reach water.',
    'The Rufiji River winds between lakes and floodplains in this vast southern park. Elephants move through the surrounding woodland to drink and bathe.'
  ];

  function choosePark(index) {
    currentPark = (index + markers.length) % markers.length;
    markers.forEach((marker, i) => marker.setAttribute('aria-pressed', i === currentPark));
    one('#park-title').textContent = markers[currentPark].textContent + ' National Park';
    one('#park-description').textContent = parks[currentPark];
    const name = markers[currentPark].textContent;
    one('#park-link').href = '/TANAPA-NATIONAL-PARKS/parks/' + name.toLowerCase() + '/';
    one('#park-link').textContent = 'Explore ' + name;
    one('#park-page').textContent = '0' + (currentPark + 1) + ' / 0' + markers.length;
  }
  markers.forEach((marker, i) => marker.addEventListener('click', () => choosePark(i)));
  one('#previous').onclick = () => choosePark(currentPark - 1);
  one('#next').onclick = () => choosePark(currentPark + 1);

  function openPanel(id, index) {
    one('dialog[open]')?.close();
    const panel = document.getElementById(id);
    if (id === 'map') choosePark(index ?? currentPark);
    if (id === 'search') {
      query.value = '';
      search();
    }
    panel.showModal();
    panel.scrollTop = 0;
    if (id === 'search') query.focus();
    if (id === 'audio') playAudio();
  }

  for (const panel of all('dialog')) {
    panel.querySelector('.close').onclick = () => panel.close();
    panel.addEventListener('click', event => {
      // A click outside the inset paper panel lands on the dialog's backdrop.
      if (event.target === panel) panel.close();
    });
  }
  for (const button of all('[data-panel]')) {
    button.onclick = () => openPanel(button.dataset.panel);
  }
  function visit(id) {
    one('dialog[open]')?.close();
    const section = document.getElementById(id);
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  }
  all('#menu a:not(.home)').forEach(link => {
    link.onclick = event => {
      event.preventDefault();
      visit(link.hash.slice(1));
    };
  });

  const entries = [
    ['Elephant', 'Loxodonta africana African bush savanna Tanzania National Parks TANAPA', () => visit('elephant')],
    ['Elephants in Africa', 'the largest land animal on the planet', () => visit('africa')],
    ['Quick facts', one('.profile').innerText + ' weight conservation endangered species', () => visit('facts')],
    ['Park map', 'habitat locations see on map Tanzania national parks elephants', () => openPanel('map')],
    ['Audio guide', 'listen play 7 minutes field guide transcript ' + one('.transcript').textContent, () => openPanel('audio')],
    ...markers.map((marker, i) => [marker.textContent + ' National Park', parks[i], () => openPanel('map', i)])
  ];

  function search() {
    const terms = query.value.toLowerCase().trim().split(/\s+/);
    const result = terms[0] ? entries.filter(([name, keywords]) =>
      terms.every(term => (name + ' ' + keywords).toLowerCase().includes(term))
    ).sort(([a], [b]) => {
      const score = name => terms.filter(term => name.toLowerCase().includes(term)).length;
      return score(b) - score(a);
    }) : entries.slice(0, 5);
    matches.replaceChildren();
    one('#match-count').textContent = !terms[0] ? 'Explore the guide' :
      result.length === 0 ? 'No matches. Try “elephant” or “park”.' :
      result.length + (result.length === 1 ? ' result' : ' results');
    for (const [name, , action] of result) {
      const button = document.createElement('button');
      button.textContent = name;
      button.onclick = action;
      matches.append(button);
    }
    matches.scrollTop = 0;
  }
  query.addEventListener('input', search);
  query.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === 'ArrowDown') {
      event.preventDefault();
      if (event.key === 'Enter') matches.firstElementChild?.click();
      else matches.firstElementChild?.focus();
    }
  });

  // The narration is an ordinary local audio file. Playback only starts on user input.
  async function playAudio() {
    one('#audio-message').textContent = '';
    try {
      if (audio.ended) audio.currentTime = 0;
      await audio.play();
    } catch (error) {
      if (error.name === 'AbortError') return;
      one('#audio-message').textContent = error.name === 'NotAllowedError'
        ? 'Press play to start the audio.'
        : 'Audio is unavailable. You can read the full guide below.';
    }
  }

  function showPlayerState() {
    toggle.setAttribute('aria-label', audio.paused ? 'Play audio' : 'Pause audio');
    toggle.querySelector('use').setAttribute('href', audio.paused ? '#icon-play' : '#icon-pause');
  }
  function showProgress() {
    const seconds = Math.min(420, audio.currentTime || 0);
    const label = Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
    one('#current').textContent = label;
    slider.value = seconds;
    slider.style.setProperty('--done', (seconds / 420 * 100) + '%');
    slider.setAttribute('aria-valuetext', label + ' of 7:00');
  }
  function seek(position) {
    audio.currentTime = Math.max(0, Math.min(420, position));
    showProgress();
  }
  slider.oninput = () => seek(slider.valueAsNumber);
  toggle.onclick = () => audio.paused ? playAudio() : audio.pause();
  one('#rewind').onclick = () => seek(audio.currentTime - 15);
  one('#forward').onclick = () => seek(audio.currentTime + 15);
  one('#audio').onclose = () => audio.pause();
  audio.onplay = audio.onpause = audio.onended = showPlayerState;
  audio.ontimeupdate = showProgress;
  for (const chapter of all('.chapter')) {
    chapter.onclick = () => {
      seek(Number(chapter.dataset.time));
      playAudio();
    };
  }
})();
