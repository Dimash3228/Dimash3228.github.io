// Keep the visible section when following the other language link.
const languageLink = document.querySelector('.languages a:not([aria-current])');
const sections = Array.from(document.querySelectorAll('section[id]'));
function syncSection() {
  const marker = Math.min(180, window.innerHeight / 3);
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const target = sections.find(item => '#' + item.id === location.hash);
  // Short sections near the footer cannot always scroll to the top.
  const section = atEnd
    ? (target && target.getBoundingClientRect().top >= 54 ? target : sections[sections.length - 1])
    : sections.filter(item => item.getBoundingClientRect().top <= marker).pop();
  languageLink.hash = section ? section.id : '';
}
if (languageLink && sections.length) {
  languageLink.addEventListener('click', syncSection);
  languageLink.addEventListener('contextmenu', syncSection);
}

// Restore the original embedded portrait from the last pre-redesign commit.
// The GitHub avatar remains as a fallback if the request is blocked or offline.
(async () => {
  try {
    const url = 'https://raw.githubusercontent.com/Dimash3228/Dimash3228.github.io/8d3c300ef89e120abc95daa6ad1dfb6fab7437e2/index.html';
    const response = await fetch(url);
    if (!response.ok) return;
    const source = await response.text();
    const match = source.match(/<img\s+src="(data:image\/jpeg;base64,[^"]+)"/i);
    if (match) document.getElementById('portrait').src = match[1];
  } catch (_) {}
})();
