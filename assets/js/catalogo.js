/* ============================================================
   ProfePerez - JavaScript del Catalogo
   Funcionalidades especificas de la pagina catalogo.html
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------
     1. FILTROS: TOGGLE DE CHECKBOX
     ---------------------------------------- */
  var filterItems = document.querySelectorAll('.filter-block__item');

  filterItems.forEach(function (item) {
    item.addEventListener('click', function () {
      item.classList.toggle('is-checked');

      /* Actualizar conteo visual en el header */
      updateFilterCount();
    });
  });

  /**
   * Cuenta los filtros activos y actualiza el texto
   * del header de catalogo (solo visual, sin backend)
   */
  function updateFilterCount() {
    var checkedItems = document.querySelectorAll('.filter-block__item.is-checked');
    var countEl = document.querySelector('.catalog-header__count');

    if (countEl) {
      if (checkedItems.length > 0) {
        countEl.textContent = checkedItems.length + ' filtro(s) activo(s) - Mostrando resultados filtrados';
      } else {
        countEl.textContent = 'Mostrando 12 de 350 productos';
      }
    }
  }

  /* ----------------------------------------
     2. BOTONES DE VISTA (GRID / LIST)
     ---------------------------------------- */
  var viewBtns = document.querySelectorAll('.catalog-grid__view-btn');
  var productGrid = document.getElementById('productGrid');

  if (viewBtns.length > 0 && productGrid) {
    viewBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        /* Actualizar boton activo */
        viewBtns.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');

        /* Cambiar layout del grid */
        var view = btn.getAttribute('data-view');

        if (view === 'list') {
          productGrid.style.gridTemplateColumns = '1fr';
        } else {
          productGrid.style.gridTemplateColumns = '';
        }
      });
    });
  }

  /* ----------------------------------------
     3. ORDENAMIENTO (VISUAL)
     ---------------------------------------- */
  var sortSelect = document.getElementById('sortSelect');

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      var cards = productGrid.querySelectorAll('.product-card');

      /* Efecto visual de recarga */
      cards.forEach(function (card) {
        card.style.opacity = '0.4';
        card.style.transform = 'scale(0.98)';
      });

      setTimeout(function () {
        cards.forEach(function (card) {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        });
      }, 400);
    });
  }

  /* ----------------------------------------
     4. LIMPIAR FILTROS
     ---------------------------------------- */
  /* Si en el futuro se agrega un boton "Limpiar filtros",
     esta funcion puede ser invocada */
  window.clearAllFilters = function () {
    filterItems.forEach(function (item) {
      item.classList.remove('is-checked');
    });
    updateFilterCount();
  };

});
