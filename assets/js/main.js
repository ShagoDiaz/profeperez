/* ============================================================
   ProfePerez - JavaScript Principal
   Funcionalidades compartidas entre todas las paginas
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------
     1. MENU MOVIL (HAMBURGER)
     ---------------------------------------- */
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('is-active');
      mobileMenu.classList.toggle('is-open');

      /* Evitar scroll del body cuando el menu esta abierto */
      if (mobileMenu.classList.contains('is-open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    /* Cerrar menu al hacer click en un enlace */
    var mobileLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('is-active');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ----------------------------------------
     2. HEADER SCROLL EFFECT
     ---------------------------------------- */
  var header = document.querySelector('.site-header');

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }

  /* ----------------------------------------
     3. CANTIDAD (+/-) EN DETALLE DE REPUESTO
     ---------------------------------------- */
  var qtyMinus = document.getElementById('qtyMinus');
  var qtyPlus = document.getElementById('qtyPlus');
  var qtyValue = document.getElementById('qtyValue');

  if (qtyMinus && qtyPlus && qtyValue) {
    qtyMinus.addEventListener('click', function () {
      var current = parseInt(qtyValue.value) || 1;
      if (current > 1) {
        qtyValue.value = current - 1;
      }
    });

    qtyPlus.addEventListener('click', function () {
      var current = parseInt(qtyValue.value) || 1;
      if (current < 99) {
        qtyValue.value = current + 1;
      }
    });
  }

  /* ----------------------------------------
     4. GALERIA DE THUMBNAILS (DETALLE)
     ---------------------------------------- */
  var thumbs = document.querySelectorAll('.detail-gallery__thumb');
  var mainImage = document.querySelector('.detail-gallery__main img');

  if (thumbs.length > 0 && mainImage) {
    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        /* Quitar clase activa de todos */
        thumbs.forEach(function (t) {
          t.classList.remove('is-active');
        });

        /* Activar el seleccionado */
        thumb.classList.add('is-active');

        /* Cambiar imagen principal */
        var newSrc = thumb.getAttribute('data-img');
        if (newSrc) {
          mainImage.style.opacity = '0';
          setTimeout(function () {
            mainImage.src = newSrc;
            mainImage.style.opacity = '1';
          }, 200);
        }
      });
    });

    /* Transicion suave para la imagen */
    mainImage.style.transition = 'opacity 0.2s ease';
  }

  /* ----------------------------------------
     5. BOTON AGREGAR AL CARRITO (VISUAL)
     ---------------------------------------- */
  var addToCartBtn = document.getElementById('addToCartBtn');

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function () {
      var originalText = addToCartBtn.innerHTML;
      addToCartBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg> Agregado';
      addToCartBtn.style.backgroundColor = '#16a34a';
      addToCartBtn.style.borderColor = '#16a34a';
      addToCartBtn.style.color = '#fff';

      setTimeout(function () {
        addToCartBtn.innerHTML = originalText;
        addToCartBtn.style.backgroundColor = '';
        addToCartBtn.style.borderColor = '';
        addToCartBtn.style.color = '';
      }, 2000);
    });
  }

  /* ----------------------------------------
     6. PAGINACION (VISUAL)
     ---------------------------------------- */
  var paginationBtns = document.querySelectorAll('.pagination__btn');

  if (paginationBtns.length > 0) {
    paginationBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        paginationBtns.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
      });
    });
  }

  /* ----------------------------------------
     7. ANIMACION DE ENTRADA (SCROLL REVEAL)
     ---------------------------------------- */
  var revealElements = document.querySelectorAll(
    '.category-card, .benefit-card, .product-card, .classics__content, .classics__image'
  );

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    /* Inicializar ocultos */
    revealElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

});
