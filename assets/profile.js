// Real fragment links keep sections bookmarkable and work without JavaScript.
(() => {
  const nav = document.querySelector('.tabs');
  const tabs = Array.from(nav.querySelectorAll('a'));
  const panels = tabs.map(tab => document.querySelector(tab.hash));
  const languages = document.querySelectorAll('.languages a');
  nav.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].tabIndex = 0;
  });

  function activate(hash) {
    const target = document.getElementById(hash.slice(1));
    const panel = target?.closest('.panel') || panels[0];
    tabs.forEach((tab, i) => {
      const selected = panels[i] === panel;
      tab.setAttribute('aria-selected', selected);
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    languages.forEach(link => { link.hash = target ? hash : ''; });
    return panel;
  }

  function show(tab) {
    if (location.hash !== tab.hash) history.pushState(null, '', tab.hash);
    activate(tab.hash);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button) return;
      event.preventDefault();
      show(tab);
    });
    tab.addEventListener('keydown', event => {
      if (event.key === ' ') {
        event.preventDefault();
        show(tab);
        return;
      }
      const keys = {ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1};
      if (typeof keys[event.key] !== "number") return;
      event.preventDefault();
      const next = tabs[(keys[event.key] + tabs.length) % tabs.length];
      next.focus();
      show(next);
    });
  });
  document.documentElement.classList.add('enhanced');
  activate(location.hash);
  window.addEventListener('hashchange', () => activate(location.hash));
})();
