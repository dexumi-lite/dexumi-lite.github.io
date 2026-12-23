/* Video sources and captions. Keep files local so the page works without a build step. */
const DEMOS = {
  collection: {src: 'assets/media/collection.mp4', poster: 'assets/media/collection.jpg', label: 'DexUMI-Lite task collection demonstrations', caption: 'From watering plants to assembling LEGO: human-operated demonstrations with direct robot-hand contact.'},
  operators: {src: 'assets/media/operators.mp4', poster: 'assets/media/operators.jpg', label: 'Demonstrations collected by different operators', caption: 'Different operators use the same wearable interface to collect dexterous demonstrations.'},
  replay: {src: 'assets/media/replay.mp4', poster: 'assets/media/replay.jpg', label: 'Recorded demonstration replay on a physical robot', caption: 'Trajectory replay: recorded wrist motion and hand commands reproduce the demonstrated interaction on a robot.'},
  policy: {src: 'assets/media/policy.mp4', poster: 'assets/media/policy.jpg', label: 'Learned policy executing tasks on robot platforms', caption: 'Policy rollouts: manipulation learned from DexUMI-Lite demonstrations and executed on robot platforms.'}
};

// Keep author links outside the disclosure button for valid keyboard interaction.
const authorToggle = document.querySelector('#author-toggle');
const authorList = document.querySelector('#author-list');
function setAuthors(expanded) {
  authorToggle.setAttribute('aria-expanded', String(expanded));
  authorToggle.hidden = expanded;
  authorList.hidden = !expanded;
  if (expanded) authorList.querySelector('a').focus({preventScroll:true});
  else authorToggle.focus({preventScroll:true});
}
authorToggle.addEventListener('click', () => setAuthors(true));
document.querySelector('#author-close').addEventListener('click', () => setAuthors(false));

// Accessible tabs. Videos only load when selected; play is initiated by the visitor.
const video = document.querySelector('#demo-video');
const tabs = [...document.querySelectorAll('[data-demo]')];
function selectDemo(key, play = false) {
  const demo = DEMOS[key];
  if (!demo) return;
  tabs.forEach(tab => {
    const selected = tab.dataset.demo === key;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  video.pause();
  video.poster = demo.poster;
  video.src = demo.src;
  video.setAttribute('aria-label', demo.label);
  document.querySelector('#demo-caption').textContent = demo.caption;
  document.querySelector('#demo-panel').setAttribute('aria-labelledby', `tab-${key}`);
  video.load();
  if (play) video.play().catch(() => {}); // Native controls remain available if playback is blocked.
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectDemo(tab.dataset.demo, true));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    selectDemo(tabs[next].dataset.demo);
  });
});
document.querySelectorAll('[data-select-demo]').forEach(button => {
  button.addEventListener('click', () => {
    selectDemo(button.dataset.selectDemo, true);
    document.querySelector('#demos').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    tabs.find(tab => tab.dataset.demo === button.dataset.selectDemo).focus({preventScroll:true});
  });
});

// Mark the section currently in view without changing browser history.
const links = [...document.querySelectorAll('nav a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin:'-15% 0px -55% 0px'});
  links.forEach(link => observer.observe(document.querySelector(link.hash)));
}
