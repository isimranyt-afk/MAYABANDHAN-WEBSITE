const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


(async function loadVerifiedAndroidRelease() {
  const downloadButton = document.getElementById('apk-download');
  const note = document.getElementById('download-note');
  const versionLabel = document.getElementById('apk-release-version');
  if (!downloadButton) return;

  try {
    const response = await fetch('https://api.github.com/repos/isimranyt-afk/MAYABANDHAN/releases?per_page=30', {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('Release lookup unavailable');
    const releases = await response.json();
    const release = releases
      .filter(item => !item.draft && !item.prerelease && /^android-release-\d+$/.test(item.tag_name))
      .sort((a, b) => new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at))[0];
    const apk = release && (release.assets || []).find(asset => asset.name === 'MAYABANDHAN-Android.apk');
    const checksum = release && (release.assets || []).find(asset => asset.name === 'MAYABANDHAN-Android.apk.sha256');

    if (!release || !apk || !checksum) return;
    downloadButton.href = apk.browser_download_url;
    downloadButton.style.display = 'inline-flex';
    downloadButton.setAttribute('aria-label', 'Download the latest verified signed MAYABANDHAN Android APK');
    if (note) note.textContent = 'Latest signed Android APK is ready. Web app content and features continue to update automatically from the hosted service.';
    if (versionLabel) versionLabel.textContent = release.name || release.tag_name;
  } catch (error) {
    if (note) note.textContent = 'Open MAYABANDHAN in Chrome and install the PWA. Hosted app updates are delivered automatically; a direct APK link appears when a verified signed release is available.';
  }
})();
