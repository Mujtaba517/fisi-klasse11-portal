/* Settings: adds a "Benutzer" tab (admins only). It points to admin.html, which manages the Supabase registrations. */
(function () {
  'use strict';
  var panel = null, tab = null;

  function isAdmin() {
    try { var u = JSON.parse(sessionStorage.getItem('fisi-auth') || 'null'); return !!u && u.role === 'admin'; } catch (e) { return false; }
  }
  function render() {
    if (!panel) return;
    panel.innerHTML = '<section class="settings-card"><h2>Benutzerverwaltung</h2>'
      + '<p class="card-sub">Konten direkt anlegen, bearbeiten, freigeben oder Passwörter zurücksetzen.</p>'
      + '<a class="btn btn-primary" href="admin.html#new">+ Benutzer hinzufügen</a> '
      + '<a class="btn" href="admin.html">Alle Benutzer verwalten</a></section>';
  }
  function showTab() {
    document.querySelectorAll('.tab').forEach(function (o) {
      var on = o === tab;
      o.classList.toggle('is-active', on);
      o.setAttribute('aria-selected', on ? 'true' : 'false');
      o.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll('.tab-panel').forEach(function (p) { p.hidden = p.id !== 'panel-users'; });
    render();
  }
  function build() {
    var page = document.getElementById('settingsPage');
    var bar = page && page.querySelector('.tabbar');
    if (!bar || document.getElementById('tab-users') || !isAdmin()) return;
    tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab';
    tab.id = 'tab-users';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', 'false');
    tab.setAttribute('aria-controls', 'panel-users');
    tab.setAttribute('data-tab', 'users');
    tab.tabIndex = -1;
    tab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg><span>Benutzer</span>';
    bar.appendChild(tab);
    panel = document.createElement('div');
    panel.className = 'tab-panel';
    panel.id = 'panel-users';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', 'tab-users');
    panel.hidden = true;
    page.appendChild(panel);
    tab.addEventListener('click', showTab);
    if (location.hash === '#users') showTab();
  }
  document.addEventListener('DOMContentLoaded', build);
})();
