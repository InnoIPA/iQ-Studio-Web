// GA4 via the GTM dataLayer: clicks on the Contact us buttons (floating, nav, mobile menu) and on the
// "View on innodisk.com" links of the Product page. Uses one delegated listener, so it keeps working
// after the page re-renders.
(function () {
  function push(data) {
    try { (window.dataLayer = window.dataLayer || []).push(data); } catch (e) { /* tracking must never break the page */ }
  }
  function text(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }

  document.addEventListener('click', function (e) {
    try {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';

      // Contact us (all three entry points point at the Innodisk inquiry form)
      if (href.indexOf('innodisk.com/cht/inquiry') !== -1) {
        push({
          event: 'contact_click',
          click_location: a.classList.contains('iq-contact') ? 'floating_button'
            : a.classList.contains('iq-nav__contact') ? 'nav_button' : 'mobile_menu',
          link_url: a.href, page_path: location.pathname, page_title: document.title
        });
        return;
      }

      // Product page -> product page on innodisk.com
      var card = a.closest('.pg-prod');
      if (card && /innodisk\.com/.test(a.hostname)) {
        push({
          event: 'product_click',
          product_name: text(card.querySelector('h3')),
          product_chip: text(card.querySelector('.pg-chipbadge')),
          product_type: text(card.querySelector('.pg-tag')),
          link_url: a.href, page_path: location.pathname, page_title: document.title
        });
      }
    } catch (err) { /* ignore */ }
  }, true);
})();
