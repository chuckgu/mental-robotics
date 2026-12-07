const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-navigation');

function closeMenu(restoreFocus = false) {
  menu.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menu.focus();
}

menu.hidden = false;
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-inner')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu(true);
  }
});

const player = document.querySelector('#demo-player');
const video = player.querySelector('video');
const videoError = player.querySelector('.video-error');
let demoTrigger;

function showDemo(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  demoTrigger = event.currentTarget;
  player.showModal();

  if (!video.hasAttribute('src') || video.error) {
    videoError.hidden = true;
    video.src = video.dataset.source;
  }

  video.play().catch(() => {
    if (video.error) videoError.hidden = false;
  });
}

if (typeof player.showModal === 'function') {
  for (const trigger of document.querySelectorAll('[data-demo-trigger]')) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', showDemo);
  }

  player.addEventListener('close', () => {
    video.pause();
    demoTrigger?.focus();
  });

  video.addEventListener('error', () => { videoError.hidden = false; });
}
