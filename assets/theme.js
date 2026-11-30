(function () {
  'use strict';

  /* Menú móvil: se cierra con Escape, al tocar fuera y al pasar a pantalla ancha. */
  function initMobileMenu() {
    var menu = document.querySelector('.kr-mobile-menu');
    if (!menu) return;
    var toggle = menu.querySelector('summary');

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        if (toggle) toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (menu.open && !menu.contains(event.target)) {
        menu.open = false;
      }
    });

    var wide = window.matchMedia('(min-width: 901px)');
    var closeOnWide = function (event) {
      if (event.matches) menu.open = false;
    };
    if (wide.addEventListener) {
      wide.addEventListener('change', closeOnWide);
    } else if (wide.addListener) {
      wide.addListener(closeOnWide);
    }
  }

  /* Producto: al cambiar de variante actualiza precio, disponibilidad y la URL. */
  function initVariantSelects() {
    var selects = document.querySelectorAll('[data-kr-variant-select]');
    Array.prototype.forEach.call(selects, function (select) {
      var root = select.closest('[data-kr-product]') || document;
      var form = select.closest('form');
      var priceEl = root.querySelector('[data-kr-price]');
      var compareEl = root.querySelector('[data-kr-compare]');
      var button = form ? form.querySelector('[data-kr-add-button]') : null;

      select.addEventListener('change', function () {
        var option = select.options[select.selectedIndex];
        if (!option) return;

        if (priceEl) priceEl.textContent = option.getAttribute('data-price') || '';

        if (compareEl) {
          var compare = option.getAttribute('data-compare') || '';
          compareEl.textContent = compare;
          compareEl.hidden = !compare;
        }

        if (button) {
          var available = option.getAttribute('data-available') === 'true';
          button.disabled = !available;
          button.textContent = available
            ? button.getAttribute('data-label-add')
            : button.getAttribute('data-label-soldout');
        }

        if (window.history && window.history.replaceState && window.URL) {
          var url = new URL(window.location.href);
          url.searchParams.set('variant', select.value);
          window.history.replaceState({}, '', url.toString());
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.remove('no-js');
    initMobileMenu();
    initVariantSelects();
  });
})();
