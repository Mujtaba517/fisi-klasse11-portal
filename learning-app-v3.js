// A cached copy of the sidebar page may still request this old entry point.
// Reload once with a fresh document URL, keeping the lesson or exercise link.
(() => {
  const url = new URL(location.href);
  if (!document.getElementById('sidebar') || url.searchParams.has('lernraum')) return;
  url.searchParams.set('lernraum', 'v10');
  location.replace(url.href);
})();
