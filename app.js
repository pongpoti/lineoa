const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const dialog = $('dialog');
const language = $('#language');
const languages = $('#languages');
const isThai = () => document.documentElement.lang === 'th';
const t = (en, th) => isThai() ? th : en;

function toggleLanguages(open) {
  languages.hidden = !open;
  language.setAttribute('aria-expanded', String(open));
}
language.onclick = () => toggleLanguages(languages.hidden);
document.addEventListener('click', e => {
  if (!e.target.closest('.language')) toggleLanguages(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.language')) toggleLanguages(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !languages.hidden) {
    toggleLanguages(false);
    language.focus();
  }
});

function translate(lang) {
  document.documentElement.lang = lang;
  $('#language span').textContent = lang.toUpperCase();
  language.setAttribute("aria-label", t("EN · Change language", "TH · เปลี่ยนภาษา"));
  $$('#languages button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.lang === lang)));
  $$('[data-th]').forEach(el => {
    el.dataset.en ??= el.textContent;
    el.textContent = t(el.dataset.en, el.dataset.th);
  });
  $$('.cards article').forEach(el => {
    const btn = el.querySelector('button');
    btn.setAttribute('aria-label', btn.textContent + ' ' + el.querySelector('h3').textContent);
    preview(el.querySelector('.device'), btn.dataset.app, false);
  });
}
$$('#languages button').forEach(btn => btn.onclick = () => {
  translate(btn.lang);
  try { localStorage.setItem('locale', btn.lang); } catch {}
  toggleLanguages(false);
  language.focus();
});
$$('.layout button').forEach(btn => btn.onclick = () => {
  $('.cards').classList.toggle('list', btn.dataset.mode === 'list');
  $$('.layout button').forEach(option => option.setAttribute('aria-pressed', String(option === btn)));
});

// These small, self-contained examples never connect to the hospital systems.
const rooms = [
  ['08:00', '10:30', '13:00'], ['09:30', '11:30'], ['08:30', '10:00', '12:30', '15:00'],
  ['09:00'], ['08:30', '14:00'], ['10:00', '13:00', '15:30']
];
const reports = [
  { en: 'Jan', th: 'ม.ค.', received: 72, total: 80, day: 3 },
  { en: 'Feb', th: 'ก.พ.', received: 68, total: 80, day: 4 },
  { en: 'Mar', th: 'มี.ค.', received: 76, total: 80, day: 2 }
];

function preview(device, app, interactive) {
  const or = app === 'or';
  const controls = or ? rooms.map((_, i) => 'OR ' + (i + 1)) : reports.map(m => t(m.en, m.th));
  const tag = interactive ? 'button' : 'span';
  const title = or ? 'OR SKH' : 'P4P SakhonMSO';
  device.innerHTML = `
    <div class="screen">
      <div class="status" aria-hidden="true">9:41<i></i>
        <svg viewBox="0 0 56 14">
          <path d="M1 12V10m4 2V8m4 4V6m4 6V3" stroke-width="3"/>
          <path d="M19 5q6-6 13 0M21 8q4-4 9 0m-6 3q1.5-1.6 3 0" stroke-width="2.5"/>
          <rect x="37" y="3" width="16" height="9" rx="2" fill="currentColor"/><path d="M55.5 6v3"/>
        </svg>
      </div>
      <div class="app-bar"><svg><use href="#${app}-icon"/></svg>${title}</div>
      <div class="dashboard">
        <strong>${or ? t('Room schedule','ตารางห้องผ่าตัด') : t('P4P dashboard','ภาพรวม P4P')}</strong>
        <small>${or ? t('Monday, 16 March','วันจันทร์ที่ 16 มีนาคม') : t('Monthly submissions','สถานะการส่งรายเดือน')}</small>
        <div class="choices">
          ${controls.map(label => `<${tag}>${label}</${tag}>`).join('')}
        </div>
        <div class="results" aria-live="polite"></div>
      </div>
    </div>`;
  const options = device.querySelectorAll('.choices > *');
  const results = device.querySelector('.results');
  function select(index) {
    options.forEach((option, i) => {
      option.classList.toggle('active', i === index);
      if (interactive) option.setAttribute('aria-pressed', String(i === index));
    });
    if (or) {
      results.innerHTML = `<b>OR ${index+1} · ${t('Schedule','ตารางเวลา')}</b>` +
        rooms[index].map((time, i) => `<div class="row"><b>${time}</b><span>${t('Case','เคสที่')} ${i+1}</span></div>`).join('');
    } else {
      const { received, total, day } = reports[index];
      const percent = Math.round(received / total * 100);
      const nextMonth = [t('Feb','ก.พ.'),t('Mar','มี.ค.'),t('Apr','เม.ย.')][index];
      results.innerHTML = `
        <div class="stats">
          <div class="donut" style="--percentage: ${percent}%"><b>${percent}%</b></div>
          <div><b>${received} / ${total}</b><small>${t('Submitted','ส่งแล้ว')}</small></div>
        </div>
        <div class="row">${t('Pending','รอส่ง')}<b>${total-received}</b></div>
        <div class="row">${t('My scorecard','ไฟล์ของฉัน')}<b>✓ ${day} ${nextMonth}</b></div>`;
    }
  }
  if (interactive) options.forEach((option, i) => option.onclick = () => select(i));
  select(or ? 0 : 2);
}

$$('[data-app]').forEach(button => button.onclick = () => {
  const app = button.dataset.app;
  const or = app === 'or';
  dialog.className = app;
  $('#project-name').textContent = button.closest('article').querySelector('h3').textContent;
  $('.details use').setAttribute('href', '#' + app + '-icon');
  $('#overview').textContent = or
    ? t('Staff at Samut Sakhon and Tha Chalom hospitals can open the operating suite floor plan in LINE. Selecting a room shows its scheduled cases for the day.',
        'บุคลากรโรงพยาบาลสมุทรสาครและโรงพยาบาลท่าฉลอมเปิดแผนผังห้องผ่าตัดใน LINE แล้วเลือกห้องเพื่อดูรายการผ่าตัดในแต่ละวันได้')
    : t('Physicians use LINE to upload their monthly pay-for-performance (P4P) scorecards as Excel files. They can check their submission history and see which reports are still due by physician or department.',
        'แพทย์ส่งไฟล์ Excel คะแนน P4P ประจำเดือนผ่าน LINE ดูประวัติการส่ง และตรวจสอบสถานะการส่งตามชื่อแพทย์หรือกลุ่มงานได้');
  $('#instructions').textContent = or
    ? t('Choose a room to see its time slots.', 'เลือกห้องเพื่อดูตารางผ่าตัด')
    : t('Choose a month to see how many scorecards have arrived and when yours was submitted.', 'เลือกเดือนเพื่อดูจำนวนไฟล์ที่ส่งแล้วและวันที่คุณส่งไฟล์');
  preview($('.demo .device'), app, true);
  dialog.showModal();
  dialog.scrollTop = 0;
});
$('#close').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };

let initialLanguage = 'en';
try { if (localStorage.getItem('locale') === 'th') initialLanguage = 'th'; } catch {}
translate(initialLanguage);
