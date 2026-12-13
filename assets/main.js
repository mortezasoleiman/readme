const root = document.documentElement;
const items = [...document.querySelectorAll('[data-en]')];
items.forEach(el => el.dataset.fa = el.innerHTML);
const faTitle = document.title;
const langBtn = document.getElementById('lang');
const menuBtn = document.getElementById('menu');
const nav = document.getElementById('nav');

function setLang(lang) {
  const en = lang === 'en';
  root.lang = en ? 'en' : 'fa';
  root.dir = en ? 'ltr' : 'rtl';
  items.forEach(el => el.innerHTML = en ? el.dataset.en : el.dataset.fa);
  langBtn.textContent = en ? 'فارسی' : 'English';
  langBtn.lang = en ? 'fa' : 'en';
  document.title = en ? 'Morteza Soleiman Kikhai | Development, Infrastructure and Construction' : faTitle;
}
function closeMenu() { nav.classList.remove('on'); menuBtn.setAttribute('aria-expanded', 'false'); }

langBtn.addEventListener('click', () => {
  const next = root.lang === 'fa' ? 'en' : 'fa';
  setLang(next);
  try { localStorage.setItem('lang', next); } catch {}
});
menuBtn.addEventListener('click', () => menuBtn.setAttribute('aria-expanded', nav.classList.toggle('on')));
nav.addEventListener('click', closeMenu);
document.addEventListener('keydown', e => e.key === 'Escape' && closeMenu());
document.getElementById('print').addEventListener('click', () => window.print());

let saved;
try { saved = localStorage.getItem('lang'); } catch {}
const wanted = new URLSearchParams(location.search).get('lang') || saved;
if (wanted === 'en') setLang('en');
