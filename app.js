const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const projects = {
  or: {
    description: 'Operating room teams at Samut Sakhon and Tha Chalom hospitals use the floor plan to check cases, review bookings and choose surgery dates.',
    menu: ['menu', 0, 'LINE rich menu concept', 'OR SKH operating room schedule menu shown inside a LINE chat. Concept artwork.'],
    // Screenshot, video chapter start in seconds, title and accessible image description.
    scenes: [
      ['board', 0, 'Operating room map', 'Samut Sakhon floor plan with 13 operating rooms colored by department.'],
      ['room', 3.5, 'Daily case list', 'The five cases in OR 2, with scheduled times and surgery status indicators.'],
      ['note', 7, 'Surgeon’s notes', 'Case details and equipment requests for a fictional patient.'],
      ['alert', 10.5, 'Booking alerts', 'Four bookings that do not match the hospital schedule.'],
      ['book', 15, 'Room booking', 'Booking form with a surgery date and an optional time.'],
      ['calendar', 18.8, 'Surgery calendar', 'November calendar with available surgery dates.'],
      ['tha', 23, 'Tha Chalom Hospital', 'The second hospital’s layout with four operating rooms.']
    ]
  },
  p4p: {
    description: 'Physicians submit monthly pay-for-performance (P4P) scorecards through LINE. They can check scores, see their history and track reports by department.',
    menu: ['menu', 0, 'LINE rich menu', 'P4P status, rankings, eligible staff and upload options shown inside a LINE chat.'],
    scenes: [
      ['upload', 0, 'Reporting month', 'Monthly upload page with November selected and the December 5 deadline.'],
      ['confirm', 3.5, 'File confirmation', 'Excel file, reporting month and physician details ready for confirmation.'],
      ['result', 8, 'Score receipt', 'Receipt for a sample November scorecard submitted on time.'],
      ['history', 11.5, 'Submission history', 'A physician’s previous submissions, with scores and dates.'],
      ['pending', 15.5, 'Outstanding reports', 'Six outstanding reports on the monthly submission list.'],
      ['filter', 19, 'Department filter', 'The Orthopedics team’s submission status by physician.'],
      ['ranking', 23.5, 'On-time submissions', 'November submissions listed in the order they arrived.']
    ]
  },
  fellow: {
    description: 'Orthopedic trauma fellows record operative cases, classify fractures with an AO/OTA body map, review their case log and export a PDF. A LINE broadcast summarizes cases by fellow.',
    gallery: [
      ['menu-logbook', 0, 'Fellow rich menu', 'The original Open Logbook rich menu in a sample LINE chat.'],
      ['menu-staff', 0, 'Staff rich menu', 'The original Fellow Cases rich menu for verified staff in a sample LINE chat.'],
      ['broadcast', 0, 'Broadcast summary', 'Sample LINE Flex Message showing cases by fellow, with fictional names and counts.'],
      ['entry', 0, 'New case entry', 'Fictional case entry with operation date, timing and institution.'],
      ['diagnosis', 0, 'Diagnosis', 'Fictional diagnosis in the app’s real mobile form layout.'],
      ['classification', 0, 'AO/OTA body map', 'Interactive anatomic region diagram for fracture classification.'],
      ['region', 0, 'Fracture region', 'Forearm region selected on the AO/OTA diagram.'],
      ['procedure', 0, 'Procedure and role', 'Procedure, type of surgery and the fellow’s role.'],
      ['cases', 0, 'Case log', 'Two fictional operative cases in the searchable log.'],
      ['case-detail', 0, 'Case details', 'Expanded details of a fictional operation.'],
      ['pdf', 0, 'PDF export', 'Month range controls for exporting the logbook.']
    ],
    scenes: [
      ['entry', 0, 'Record a case', 'Date, timing and institution in the entry form.'],
      ['diagnosis', 4, 'Describe the injury', 'Diagnosis in the entry form.'],
      ['classification', 8, 'Classify the fracture', 'AO/OTA diagram in the mobile form.'],
      ['procedure', 12, 'Capture your role', 'Procedure details and role selection.'],
      ['cases', 16, 'Review cases', 'Searchable case log.'],
      ['case-detail', 20, 'Open case details', 'Expanded sample case.'],
      ['broadcast', 24, 'Share a summary', 'Sample cases by fellow Flex Message.']
    ]
  }
};

const dialog = $('dialog');
const zoomed = $('#zoomed');
const video = $('video');
const chapters = $('#chapters');
const gallery = $('.gallery');
const image = $('#shot');
let app, mode, index;
const visibleScenes = () => mode === 'gallery' ? (projects[app].gallery || [projects[app].menu, ...projects[app].scenes]) : projects[app].scenes;

$$('.layout button').forEach(button => {
  button.onclick = () => {
    $('.cards').classList.toggle('list', button.dataset.mode === 'list');
    $$('.layout button').forEach(option => option.setAttribute('aria-pressed', option === button));
  };
});

function asset(file) {
  return 'assets/' + app + '/' + file;
}

function showScene(position) {
  const scenes = visibleScenes();
  index = (position + scenes.length) % scenes.length;
  const [file, , title, description] = scenes[index];
  Array.from(chapters.children).forEach((button, i) => {
    button.setAttribute('aria-current', i === index ? 'step' : 'false');
  });
  if (mode === 'gallery') {
    image.src = asset(file + '.webp');
    image.alt = description;
    $('#caption').textContent = title + ' · ' + (index + 1) + ' / ' + scenes.length;
  }
}

function playScene(position) {
  showScene(position);
  if (!video.hasAttribute('src')) video.src = asset('tour.mp4');
  video.currentTime = projects[app].scenes[index][1];
  // Native controls remain available if the browser requires a second tap.
  video.play().catch(() => {});
}

function setView(next) {
  if (mode && mode !== next) index = 0;
  mode = next;
  const watching = next === 'video';
  $$('.modes button').forEach(button => button.setAttribute('aria-pressed', button.dataset.view === next));
  chapters.setAttribute('aria-label', watching ? 'Video chapters' : 'Gallery screenshots');
  gallery.hidden = watching;
  video.hidden = !watching;
  $('#fallback').hidden = true;
  chapters.replaceChildren();
  visibleScenes().forEach(([file, start, name], i) => {
    const row = document.createElement('button');
    const thumbnail = new Image();
    thumbnail.alt = '';
    thumbnail.src = asset(file + '.webp');
    const time = document.createElement('span');
    time.textContent = '0:' + String(Math.round(start)).padStart(2, '0');
    row.append(thumbnail, name, time);
    row.onclick = () => mode === 'video' ? playScene(i) : showScene(i);
    chapters.append(row);
  });
  if (watching) {
    playScene(index);
  } else {
    video.pause();
    showScene(index);
  }
}

function openViewer(button, initialIndex = 0) {
  const card = button.closest('article');
  app = card.dataset.app;
  const project = projects[app];
  const title = card.querySelector('h3').textContent;
  dialog.className = app;
  $('#project-name').textContent = title;
  $('.viewer-title use').setAttribute('href', '#' + app + '-icon');
  $('#overview').textContent = project.description;
  $('#gallery-count').textContent = project.gallery ? project.gallery.length : project.scenes.length + 1;
  video.setAttribute('aria-label', title + ' feature walkthrough with on-screen titles');
  video.poster = asset('poster.webp');
  $('#fallback a').href = asset('tour.mp4');
  mode = undefined;
  index = initialIndex;
  dialog.showModal();
  $('.details').scrollTop = 0;
  setView(button.dataset.open);
}

$$('[data-open]').forEach(button => button.onclick = () => openViewer(button));
$$('[data-view]').forEach(button => button.onclick = () => {
  if (mode !== button.dataset.view) setView(button.dataset.view);
});
video.ontimeupdate = () => {
  if (!dialog.open || mode !== 'video') return;
  const i = projects[app].scenes.findLastIndex(scene => scene[1] <= video.currentTime);
  if (i >= 0 && index !== i) showScene(i);
};
video.onerror = () => {
  if (dialog.open && mode === 'video') {
    video.hidden = true;
    $('#fallback').hidden = false;
  }
};

$('#prev').onclick = () => showScene(index - 1);
$('#next').onclick = () => showScene(index + 1);
dialog.onkeydown = event => {
  if (mode !== 'gallery') return;
  if (event.key === 'ArrowLeft') showScene(index - 1);
  if (event.key === 'ArrowRight') showScene(index + 1);
};
const photo = $('#photo');
let touch;
photo.onpointerdown = event => {
  if (event.pointerType !== 'touch') return;
  touch = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
};
photo.onpointercancel = () => { touch = null; };
photo.onpointerup = event => {
  if (!touch) return;
  const dx = event.clientX - touch.x;
  const dy = event.clientY - touch.y;
  touch = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    showScene(index + (dx < 0 ? 1 : -1));
  } else if (Math.hypot(dx, dy) < 10) {
    enlarge();
  }
};
photo.onclick = event => {
  if (event.pointerType !== 'touch' && !zoomed.open) enlarge();
};
function enlarge() {
  const full = $('#zoomed img');
  full.src = image.src;
  full.alt = image.alt;
  zoomed.showModal();
  zoomed.scrollTop = 0;
}
$('#shrink').onclick = () => zoomed.close();
$('#close').onclick = () => dialog.close();
[dialog, zoomed].forEach(viewer => {
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
});
dialog.onclose = () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
};
