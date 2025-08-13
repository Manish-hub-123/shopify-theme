
document.addEventListener('DOMContentLoaded', function () {
  var hamburgerBtn = document.getElementById('hamburger-btn');
  var hamburgerNav = document.getElementById('hamburger-nav');
  var closeBtn = document.getElementById('close-btn');

  if (hamburgerBtn && hamburgerNav) {
    hamburgerBtn.addEventListener('click', function () {
      hamburgerNav.classList.add('open');
    });
  }

  if (closeBtn && hamburgerNav) {
    closeBtn.addEventListener('click', function () {
      hamburgerNav.classList.remove('open');
    });
  }
});


document.addEventListener('DOMContentLoaded', function () {
  var menuEvent = '{{ section.settings.menu_event }}';
  var header = document.querySelector('.main-header');
  if (!header) return;

  // Remove both event classes first
  header.classList.remove('menu-event-hover', 'menu-event-click');

  // Remove all submenu-open classes
  document.querySelectorAll('.nav-item.submenu-open').forEach(function(item) {
    item.classList.remove('submenu-open');
  });

  // Remove previous click listeners to avoid duplicates
  document.querySelectorAll('.nav-item.has-submenu > a').forEach(function(link) {
    link.onclick = null;
  });

  if (menuEvent === 'hover') {
    header.classList.add('menu-event-hover');
    // Hover handled by CSS, nothing to do in JS
  } else if (menuEvent === 'click') {
    header.classList.add('menu-event-click');
    header.querySelectorAll('.nav-item.has-submenu > a').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const parent = link.parentElement;
        const isOpen = parent.classList.contains('submenu-open');
        // Close all
        header.querySelectorAll('.nav-item.submenu-open').forEach(function (item) {
          item.classList.remove('submenu-open');
        });
        // Open if not already open
        if (!isOpen) {
          parent.classList.add('submenu-open');
        }
      });
    });
    // Close submenus on outside click
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-item')) {
        header.querySelectorAll('.nav-item.submenu-open').forEach(function (item) {
          item.classList.remove('submenu-open');
        });
      }
    });
  }
});
