/* Accessible mobile navigation. */
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var button = header.querySelector('.menu-toggle');
  var nav = document.getElementById('main-navigation');
  if (!button || !nav) return;

  function setOpen(open) {
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }
  function isOpen() {
    return button.getAttribute('aria-expanded') === 'true';
  }

  button.addEventListener('click', function () {
    setOpen(!isOpen());
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', function (event) {
    if (isOpen() && !header.contains(event.target)) setOpen(false);
  });
  header.addEventListener('focusout', function (event) {
    if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });
  var mobile = window.matchMedia('(max-width: 599px)');
  mobile.addEventListener('change', function () {
    var focusedInNav = nav.contains(document.activeElement);
    setOpen(false);
    if (mobile.matches && focusedInNav) button.focus();
    else if (!mobile.matches && document.activeElement === button) {
      var first = nav.querySelector('a');
      if (first) first.focus();
    }
  });
})();
