// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// Blocking pre-paint theme and accent initializer (replaces inline <script> for strict CSP).
(function () {
  try {
    var r = document.documentElement;
    var s = localStorage.getItem('szakmasztar_theme_v1');
    var t = s === 'light' || s === 'dark' ? s : s === 'system' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var a = localStorage.getItem('szakmasztar_accent_v1') || 'sage';
    var dc = { purple: '#141218', blue: '#111318', sage: '#11140f', terracotta: '#1a110f' };
    var lc = { purple: '#fef7ff', blue: '#f6f7fa', sage: '#f6f7f2', terracotta: '#fff8f6' };
    var df = { purple: '#e6e0e9', blue: '#e2e2e9', sage: '#e1e4da', terracotta: '#f1dfda' };
    var lf = { purple: '#1d1b20', blue: '#181d24', sage: '#1a2018', terracotta: '#231917' };
    if (!dc[a]) a = 'sage';
    var bg = t === 'dark' ? dc[a] : lc[a];
    var fg = t === 'dark' ? df[a] : lf[a];
    r.classList.remove('light', 'dark');
    r.classList.add(t);
    r.dataset.accent = a;
    r.style.backgroundColor = bg;
    r.style.color = fg;
    var cs = document.querySelector('meta[name="color-scheme"]');
    if (cs) cs.setAttribute('content', s === 'light' || s === 'dark' ? s : 'light dark');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', bg);
  } catch (e) {}
})();
