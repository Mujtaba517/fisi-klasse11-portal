/* Grade catalog. Klasse 11 keeps the existing page URLs.
   Klasse 10 uses the reviewed lessons from the readable class materials.
   Klasse 12 links directly into Lernraum. */
var GRADE_CATALOG = {
  '12': {
    id: '12', status: 'ready', home: 'index.html#lessons',
    subjects: ['index.html#course/k12-server', 'index.html#course/k12-security', 'index.html#course/k12-projekt']
  },
  '11': {
    id: '11',
    status: 'ready',
    home: 'index.html',
    lessonDir: 'lessons/',
    subjects: [
      'it-systeme.html',
      'it-technik.html',
      'fachpraxis.html',
      'bgwp.html',
      'aeup.html',
      'pug.html'
    ]
  },
  '10': {
    id: '10',
    status: 'ready',
    home: 'klasse-10.html',
    lessonDir: 'lessons/grade-10/',
    subjects: [
      'k10-fuit.html',
      'k10-ittechnik.html',
      'k10-aeup.html',
      'k10-bgwp.html',
      'k10-projekt.html',
      'k10-pug.html'
    ]
  }
};

(function () {
  if (typeof translations === 'undefined') return;
  var extra = {
    de: ['Klasse 12','Jahrgangsstufe 12 · drittes Ausbildungsjahr','Server & Automation','Betrieb & Sicherheit','IT-Projekt · Systemintegration','Methoden & KI','Karten'],
    en: ['Grade 12','Grade 12 · third year','Servers & automation','Operations & security','IT project · system integration','Methods & AI','Cards'],
    fa: ['صنف ۱۲','صنف ۱۲ · سال سوم آموزش','سرور و خودکارسازی','بهره‌برداری و امنیت','پروژهٔ IT و یکپارچه‌سازی سیستم','روش‌ها و هوش مصنوعی','کارت']
  };
  Object.keys(extra).forEach(function (lang) {
    if (!translations[lang]) return;
    ['grade12','pathway12','server12','security12','project12','ihkMethods','countCards'].forEach(function(key,i){
      translations[lang][key]=extra[lang][i];
    });
    translations[lang].supplement11 = {de:'Zusatzmodul', fa:'بخش تکمیلی', en:'Extra module'}[lang];
    translations[lang].grade12Title=translations[lang].grade12;
  });
})();

function selectedGrade() {
  var selected = new URLSearchParams(location.search).get('grade');
  if (['10','11','12'].includes(selected)) return selected;
  var saved = localStorage.getItem('fisi-grade');
  return ['10','11','12'].includes(saved) ? saved : '10';
}
function applyGrade(grade) {
  var next = ['10','11','12'].includes(grade) ? grade : '10';
  localStorage.setItem('fisi-grade', next);
  var panel11 = document.getElementById('grade11Panel');
  var panel10 = document.getElementById('grade10Panel');
  var panel12 = document.getElementById('grade12Panel');
  if (panel11) panel11.hidden = next !== '11';
  if (panel10) panel10.hidden = next !== '10';
  if (panel12) panel12.hidden = next !== '12';
  document.querySelectorAll('[data-grade]').forEach(function (btn) {
    var on = btn.getAttribute('data-grade') === next;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

document.addEventListener('click', function (e) {
  var btn = e.target.closest && e.target.closest('[data-grade]');
  if (!btn) return;
  applyGrade(btn.getAttribute('data-grade'));
});

function renderContinue() {
  var card = document.getElementById('continueCard');
  if (!card || typeof latestActivity !== 'function') return;
  var latest = latestActivity();
  card.replaceChildren();
  if (!latest) {
    card.hidden = true;
    return;
  }
  var lang = document.documentElement.lang || 'fa';
  var t = (window.translations && translations[lang]) || translations.de;
  var title = document.createElement('h2');
  title.textContent = t.continueTitle || 'Continue';
  var line = document.createElement('p');
  line.textContent = latest.title;
  var link = document.createElement('a');
  link.className = 'btn btn-primary';
  link.href = latest.page + '#' + latest.id;
  link.textContent = t.continueOpen || 'Open';
  card.hidden = false;
  card.append(title, line, link);
}

document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('grade11Panel') || document.getElementById('grade10Panel')) {
    applyGrade(selectedGrade());
  }
  renderContinue();
});
document.addEventListener('fisi-lang', renderContinue);
