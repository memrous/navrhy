(function () {
  var script = document.currentScript;
  var home = new URL('index.html', script ? script.src : window.location.href).href;

  var link = document.createElement('a');
  link.href = home;
  link.textContent = '← Zpět na návrhy';
  link.setAttribute('aria-label', 'Zpět na přehled návrhů');
  link.style.cssText = [
    'position: fixed !important',
    'left: 16px !important',
    'bottom: 16px !important',
    'z-index: 2147483647 !important',
    'display: inline-flex !important',
    'align-items: center !important',
    'padding: 10px 16px !important',
    'border-radius: 9999px !important',
    'background-color: #18181b !important',
    'color: #ffffff !important',
    'font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif !important',
    'font-size: 14px !important',
    'font-weight: 500 !important',
    'line-height: 1.2 !important',
    'text-decoration: none !important',
    'border: 1px solid rgba(255, 255, 255, 0.16) !important',
    'box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22) !important',
    'box-sizing: border-box !important',
    'margin: 0 !important',
    'letter-spacing: normal !important',
    'transition: background-color 150ms ease, transform 150ms ease !important',
  ].join('; ');

  link.addEventListener('mouseenter', function () {
    link.style.setProperty('background-color', '#27272a', 'important');
    link.style.setProperty('transform', 'translateY(-1px)', 'important');
  });

  link.addEventListener('mouseleave', function () {
    link.style.setProperty('background-color', '#18181b', 'important');
    link.style.setProperty('transform', 'translateY(0)', 'important');
  });

  link.addEventListener('focus', function () {
    link.style.setProperty('outline', '3px solid #18181b', 'important');
    link.style.setProperty('outline-offset', '3px', 'important');
  });

  link.addEventListener('blur', function () {
    link.style.removeProperty('outline');
    link.style.removeProperty('outline-offset');
  });

  if (document.body) {
    document.body.appendChild(link);
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      document.body.appendChild(link);
    });
  }
})();
