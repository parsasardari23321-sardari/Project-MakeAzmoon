const $ = s => document.querySelector(s);
function notify(message) { const el = document.createElement('div'); el.className = 'alert alert-primary shadow-sm rounded-4 py-3 px-4'; el.textContent = message; $('#toastArea').append(el); setTimeout(() => el.remove(), 3000) }
function info(title, body) { $('#infoTitle').textContent = title; $('#infoBody').textContent = body; bootstrap.Modal.getOrCreateInstance($('#infoModal')).show() }
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('.filter').forEach(x => x.classList.remove('active')); btn.classList.add('active'); let visible = 0; document.querySelectorAll('#sessionRows tr').forEach(row => { let show = btn.dataset.filter === 'all' || row.dataset.kind === btn.dataset.filter; row.style.display = show ? '' : 'none'; if (show) visible++ }); $('#emptyNote').style.display = visible ? 'none' : 'block' }));
$('#copyBtn').addEventListener('click', async () => { try { await navigator.clipboard.writeText('https://class.example.com/join/9math1'); notify('لینک ورود دانش‌آموزان کپی شد.') } catch (e) { info('لینک ورود', 'https://class.example.com/join/9math1') } });
$('#joinBtn').addEventListener('click', () => info('ورود به کلاس آنلاین', 'در نسخه نمایشی، اتصال به اسکای‌روم شبیه‌سازی شده است. لینک کلاس: https://class.example.com/live'));
$('#bellBtn').addEventListener('click', () => info('اعلان‌ها', 'اعلان جدیدی ندارید. همه جلسات شما به‌روز هستند.'));
document.querySelectorAll('[data-action]').forEach(btn => btn.addEventListener('click', () => { let action = btn.dataset.action; if (action === 'start') info('شروع جلسه', 'اتاق جلسه آماده ورود است. برای اتصال، لینک کلاس را در سامانه کلاس آنلاین باز کنید.'); if (action === 'watch') info('ویدیوی ضبط‌شده', 'پخش نمونه ویدیوی جلسه «جمع‌بندی هندسه تحلیلی» در این پیش‌نمایش شبیه‌سازی شده است.'); if (action === 'download') { let csv = 'عنوان جلسه,کلاس,وضعیت\\nجمع‌بندی هندسه تحلیلی,دهم ریاضی ۲,پایان‌یافته'; let a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); a.download = 'attendance.csv'; a.click(); URL.revokeObjectURL(a.href); notify('فایل حضور و غیاب دانلود شد.') } }));
$('#createForm').addEventListener('submit', e => { e.preventDefault(); let title = $('#classTitle').value.trim(), name = $('#className').value, date = $('#classDate').value, time = $('#classTime').value; if (!title || !date || !time) return; let tr = document.createElement('tr'); tr.dataset.kind = 'upcoming'; let dateFa = new Date(date + 'T00:00:00').toLocaleDateString('fa-IR'); tr.innerHTML = `<td></td><td></td><td></td><td><span class="status scheduled"><i class="bi bi-clock"></i> برنامه‌ریزی شده</span></td><td>—</td><td><button class="table-btn start" data-action="start"><i class="bi bi-play-fill"></i> شروع جلسه</button></td>`; tr.children[0].textContent = title; tr.children[1].textContent = name; tr.children[2].textContent = dateFa + ' - ' + time; $('#sessionRows').prepend(tr); tr.querySelector('[data-action]').addEventListener('click', () => info('شروع جلسه', 'اتاق جلسه آماده ورود است.')); $('#sessionsValue').textContent = '۲۵ جلسه'; bootstrap.Modal.getInstance($('#createModal')).hide(); e.target.reset(); notify('جلسه جدید با موفقیت ایجاد شد.'); document.querySelector('[data-filter="all"]').click() });
$('#chatFab').addEventListener('click', () => $('#chatBox').classList.toggle('show')); $('#closeChat').addEventListener('click', () => $('#chatBox').classList.remove('show'));
function sendMessage() { let v = $('#chatInput').value.trim(); if (!v) return; let p = document.createElement('p'); p.className = 'mb-2 text-end'; p.textContent = 'شما: ' + v; $('#chatMessages').append(p); $('#chatInput').value = ''; setTimeout(() => { let r = document.createElement('p'); r.className = 'mb-0 text-primary'; r.textContent = 'پشتیبانی: پیام شما ثبت شد. به‌زودی پاسخ‌گو خواهیم بود.'; $('#chatMessages').append(r) }, 450) }
$('#sendChat').addEventListener('click', sendMessage); $('#chatInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage() });


// Dashboard navigation and home-screen interactions.
function showPage(page) {
  const pages = { home: '#homePage', exams: '#myExamsPage', myExams: '#myExamsPage', builder: '#examBuilderPage', classes: '#classesPage', settings: '#settingsPage', reports: '#reportsPage', results: '#resultDetailPage', grading: '#gradingPage', students: '#studentsPage', help: '#helpPage', wallet: '#walletPage', chargeWallet: '#chargeWalletPage', questionUpload: '#questionUploadPage' };
  Object.values(pages).forEach(sel => { const el = $(sel); if (el) el.style.display = 'none' });
  const target = $(pages[page] || '#homePage'); if (target) target.style.display = 'block';
  document.querySelectorAll('.side-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.page === (page === 'grading' ? 'reports' : page)));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('.side-btn[data-page]').forEach(btn => btn.addEventListener('click', () => showPage(btn.dataset.page)));
$('#headerHome')?.addEventListener('click', () => showPage('home'));
$('#headerClasses')?.addEventListener('click', () => showPage('classes'));
$('#profileMenu')?.addEventListener('click', () => info('حساب کاربری دبیر', 'استاد علی احمدی | دبیر ریاضی\nوضعیت حساب: فعال'));
$('#createExamBtn')?.addEventListener('click', () => bootstrap.Modal.getOrCreateInstance($('#examModal')).show());
document.querySelectorAll('[data-home-stat]').forEach(btn => btn.addEventListener('click', () => {
  const key = btn.dataset.homeStat;
  const data = { answers: ['پاسخ‌های تصحیح‌شده', 'تاکنون ۵۴۰ پاسخ دانش‌آموزان تصحیح شده است.'], students: ['دانش‌آموزان ثبت‌نامی', '۱۲۸ دانش‌آموز در کلاس‌های شما ثبت‌نام شده‌اند.'], active: ['آزمون‌های فعال', 'در حال حاضر ۴ آزمون فعال دارید.'] };
  info(data[key][0], data[key][1]);
}));
$('#examForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const title = $('#examTitle').value.trim(), grade = $('#examGrade').value, count = $('#examQuestions').value;
  if (!title) return;
  const tr = document.createElement('tr'); tr.dataset.exam = title;
  tr.innerHTML = '<td></td><td><button class="exam-action results-action" data-exam-action="results"><i class="bi bi-bar-chart-line"></i> مشاهده نتایج</button></td><td><button class="exam-action edit-action" data-exam-action="edit"><i class="bi bi-pencil"></i> ویرایش</button></td><td><button class="exam-action link-action" data-exam-action="link"><i class="bi bi-link-45deg"></i> لینک آزمون</button></td>';
  tr.children[0].textContent = title + ' - ' + grade; $('#examRows').prepend(tr);
  const countEl = $('#activeExamCount'); countEl.textContent = (Number(countEl.textContent.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))) + 1).toLocaleString('fa-IR');
  bootstrap.Modal.getInstance($('#examModal')).hide(); e.target.reset(); notify('آزمون جدید ساخته و به فهرست اضافه شد.');
});
$('#examRows')?.addEventListener('click', async e => {
  const btn = e.target.closest('[data-exam-action]'); if (!btn) return;
  const row = btn.closest('tr'), title = row.dataset.exam || row.children[0].textContent;
  const action = btn.dataset.examAction;
  if (action === 'results') info('نتایج آزمون: ' + title, 'گزارش نمونه:\nتعداد شرکت‌کنندگان: ۲۸ نفر\nمیانگین نمرات: ۱۷٫۵\nبالاترین نمره: ۲۰');
  if (action === 'edit') {
    const next = prompt('عنوان جدید آزمون را وارد کنید:', title);
    if (next && next.trim()) { row.dataset.exam = next.trim(); row.children[0].textContent = next.trim(); notify('عنوان آزمون ویرایش شد.') }
  }
  if (action === 'link') {
    const link = row.dataset.examLink;
    if (link) { window.open(link, '_blank', 'noopener'); } else { notify('برای این آزمون هنوز لینک معتبری ساخته نشده است.') }
  }
});


// Password visibility, strength guidance, validation and demo save.
document.querySelectorAll('[data-toggle-password]').forEach(btn => btn.addEventListener('click', () => {
  const input = $('#' + btn.dataset.togglePassword), icon = btn.querySelector('i');
  input.type = input.type === 'password' ? 'text' : 'password';
  icon.className = input.type === 'password' ? 'bi bi-eye-slash-fill' : 'bi bi-eye-fill';
}));
function updatePasswordStrength() {
  const value = $('#newPassword')?.value || '';
  const length = value.length >= 8, mix = /[A-Za-z]/.test(value) && /[0-9]/.test(value);
  const score = (length ? 1 : 0) + (mix ? 1 : 0) + (value.length >= 12 ? 1 : 0);
  $('#ruleLength').classList.toggle('valid', length); $('#ruleLength i').className = length ? 'bi bi-check-circle-fill' : 'bi bi-circle';
  $('#ruleMix').classList.toggle('valid', mix); $('#ruleMix i').className = mix ? 'bi bi-check-circle-fill' : 'bi bi-circle';
  $('#strengthBar').style.width = (score === 0 ? 0 : score === 1 ? 35 : score === 2 ? 70 : 100) + '%';
  $('#strengthBar').style.background = score === 0 ? '#e9edf3' : score === 1 ? '#e6a23c' : score === 2 ? '#18a66a' : '#0eae67';
  $('#strengthBadge').textContent = value.length === 0 ? 'راهنما' : score === 0 ? 'ضعیف' : score === 1 ? 'متوسط' : score === 2 ? 'خوب' : 'قوی';
  $('#strengthBadge').style.background = score >= 2 ? '#ddf8e8' : score === 1 ? '#fff1d8' : '#eef2f6';
  $('#strengthBadge').style.color = score >= 2 ? '#15985c' : score === 1 ? '#ad7519' : '#68758e';
}
$('#newPassword')?.addEventListener('input', updatePasswordStrength);
$('#passwordForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const current = $('#currentPassword').value, next = $('#newPassword').value, confirm = $('#confirmPassword').value;
  const feedback = $('#passwordFeedback');
  if (!current) { feedback.textContent = 'لطفاً رمز عبور فعلی را وارد کنید.'; $('#currentPassword').focus(); return; }
  if (next.length < 8 || !/[A-Za-z]/.test(next) || !/[0-9]/.test(next)) { feedback.textContent = 'رمز جدید باید حداقل ۸ کاراکتر و شامل حروف انگلیسی و عدد باشد.'; $('#newPassword').focus(); return; }
  if (next !== confirm) { feedback.textContent = 'رمز جدید و تکرار آن یکسان نیستند.'; $('#confirmPassword').focus(); return; }
  if (next === current) { feedback.textContent = 'رمز جدید باید با رمز فعلی متفاوت باشد.'; return; }
  feedback.textContent = '';
  info('رمز عبور آماده تغییر است', 'اعتبارسنجی فرم با موفقیت انجام شد. در این نسخه نمایشی، تغییر رمز به سرور متصل نیست و ذخیره واقعی انجام نمی‌شود.');
  e.target.reset(); updatePasswordStrength();
});
$('#cancelPassword')?.addEventListener('click', () => { $('#passwordForm').reset(); $('#passwordFeedback').textContent = ''; updatePasswordStrength(); notify('تغییرات فرم لغو شد.') });
$('#studentSearch')?.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('#studentRows tr').forEach(row => row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none');
});
$('#studentRows')?.addEventListener('click', e => { const btn = e.target.closest('[data-student]'); if (btn) info('پرونده دانش‌آموز', btn.dataset.student + '\nوضعیت: فعال\nاطلاعات بیشتر در نسخه متصل به سامانه قابل مشاهده است.') });
document.querySelectorAll('[data-help]').forEach(btn => btn.addEventListener('click', () => {
  const text = { exam: 'برای ساخت آزمون، از صفحه خانه دکمه «ساخت آزمون جدید» را انتخاب کنید و عنوان، پایه و تعداد سؤال را وارد کنید.', class: 'از آیکون دوربین در نوار کناری وارد صفحه کلاس‌های مجازی شوید. می‌توانید جلسه جدید تعریف کنید و جلسات را فیلتر کنید.', account: 'از بخش تنظیمات می‌توانید فرم تغییر رمز عبور را تکمیل و اعتبارسنجی کنید.' };
  info(btn.querySelector('b').textContent, text[btn.dataset.help]);
}));
$('#openSupport')?.addEventListener('click', () => { $('#chatBox').classList.add('show'); $('#chatInput').focus() });
updatePasswordStrength();

// Exam builder: add/remove questions, update summary and save to dashboard.
function refreshQuestionCards() { const cards = [...document.querySelectorAll('[data-question]')]; cards.forEach((card, i) => card.querySelector('.question-card-head b').textContent = 'سؤال ' + (i + 1).toLocaleString('fa-IR')); $('#questionCount').textContent = cards.length.toLocaleString('fa-IR') + ' سؤال'; }
$('#addQuestion')?.addEventListener('click', () => { const n = document.querySelectorAll('[data-question]').length + 1; const card = document.createElement('article'); card.className = 'question-card'; card.dataset.question = ''; card.innerHTML = `<div class="question-card-head"><b>سؤال ${n}</b><button type="button" class="remove-question" title="حذف سؤال"><i class="bi bi-trash3"></i></button></div><input class="form-control question-text" required placeholder="متن سؤال را بنویسید..."><div class="question-options"><input class="form-control" placeholder="گزینه اول"><input class="form-control" placeholder="گزینه دوم"><input class="form-control" placeholder="گزینه سوم"><input class="form-control" placeholder="گزینه چهارم"></div><label class="correct-answer-label">پاسخ صحیح</label><select class="form-select correct-answer"><option value="1">گزینه اول</option><option value="2">گزینه دوم</option><option value="3">گزینه سوم</option><option value="4">گزینه چهارم</option></select>`; $('#questionList').append(card); refreshQuestionCards(); card.querySelector('.question-text').focus(); });
$('#questionList')?.addEventListener('click', e => { const btn = e.target.closest('.remove-question'); if (!btn) return; if (document.querySelectorAll('[data-question]').length === 1) { notify('حداقل یک سؤال باید در آزمون وجود داشته باشد.'); return; } btn.closest('[data-question]').remove(); refreshQuestionCards(); });
$('#fullExamDuration')?.addEventListener('input', e => $('#durationSummary').textContent = (e.target.value || '۰') + ' دقیقه');
$('#fullExamType')?.addEventListener('change', e => $('#typeSummary').textContent = e.target.value);
refreshQuestionCards();

// صفحه آزمون‌های برگزارشده: جست‌وجو، فیلتر، صفحه‌بندی و عملیات ردیف‌ها
(function initReportsPage() {
  const tableBody = $('#reportRows');
  if (!tableBody) return;
  let activeFilter = 'all', currentPage = 1;
  const pageSize = 5;
  const rows = () => [...tableBody.querySelectorAll('tr')];
  const faNumber = n => Number(n).toLocaleString('fa-IR');
  function visibleRows() {
    const query = ($('#reportSearch')?.value || '').trim().toLocaleLowerCase();
    const className = $('#reportClassFilter')?.value || 'all';
    return rows().filter(row => {
      const matchesStatus = activeFilter === 'all' || row.dataset.status === activeFilter;
      const matchesClass = className === 'all' || row.dataset.class === className;
      const matchesQuery = !query || row.textContent.toLocaleLowerCase().includes(query);
      return matchesStatus && matchesClass && matchesQuery;
    });
  }
  function render() {
    const filtered = visibleRows();
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    currentPage = Math.min(currentPage, pages);
    const start = (currentPage - 1) * pageSize;
    const shown = new Set(filtered.slice(start, start + pageSize));
    rows().forEach(row => row.style.display = shown.has(row) ? '' : 'none');
    $('#reportsEmpty').hidden = filtered.length !== 0;
    $('#reportCount').textContent = filtered.length ? `نمایش ${faNumber(start + 1)} تا ${faNumber(Math.min(start + pageSize, filtered.length))} از ${faNumber(filtered.length)} آزمون` : 'هیچ آزمونی برای نمایش وجود ندارد';
    $('#reportPageLabel').textContent = `${faNumber(currentPage)} از ${faNumber(pages)}`;
    $('#reportPrev').disabled = currentPage <= 1;
    $('#reportNext').disabled = currentPage >= pages;
  }
  $('#reportSearch')?.addEventListener('input', () => { currentPage = 1; render() });
  $('#reportClassFilter')?.addEventListener('change', () => { currentPage = 1; render() });
  document.querySelectorAll('[data-report-filter]').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.reportFilter; currentPage = 1;
    document.querySelectorAll('[data-report-filter]').forEach(item => item.classList.toggle('active', item === button));
    render();
  }));
  $('#reportPrev')?.addEventListener('click', () => { if (currentPage > 1) { currentPage--; render() } });
  $('#reportNext')?.addEventListener('click', () => { const pages = Math.max(1, Math.ceil(visibleRows().length / pageSize)); if (currentPage < pages) { currentPage++; render() } });
  tableBody.addEventListener('click', event => {
    const button = event.target.closest('[data-report-action]');
    if (!button) return;
    const row = button.closest('tr');
    const title = row.dataset.title || row.querySelector('.report-exam-name')?.textContent || 'آزمون';
    if (button.dataset.reportAction === 'results') {
      const pageTitle = $('#resultPageTitle');
      if (pageTitle) pageTitle.textContent = 'نتایج و کارنامه آزمون: ' + title;
      showPage('results');
    }
    if (button.dataset.reportAction === 'paper') {
      const paper = $('#examPaperModal');
      $('#paperTitle').textContent = 'برگه امتحانی: ' + title;
      $('#paperClass').textContent = row.dataset.class || '—';
      $('#paperDate').textContent = row.cells[2]?.textContent || '—';
      paper.classList.add('show'); paper.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    }
    if (button.dataset.reportAction === 'answers') {
      const gradingTitle = $('#gradingTitle');
      if (gradingTitle) gradingTitle.textContent = 'تصحیح پاسخ‌برگ‌ها: ' + title;
      window.currentGradingRow = row;
      showPage('grading');
    }
  });
  render();
})();

// نمایش، چاپ و خروجی برگه آزمون
(function initExamPaper() {
  const modal = $('#examPaperModal'); if (!modal) return;
  function close() { modal.classList.remove('show'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  modal.querySelectorAll('[data-close-paper]').forEach(btn => btn.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('show')) close() });
  $('#printPaper')?.addEventListener('click', () => window.print());
  $('#downloadPaper')?.addEventListener('click', async () => {
    const printable = $('#paperPrintable');
    if (!printable) return;
    if (typeof window.html2pdf !== 'function') {
      notify('ابزار ساخت PDF بارگذاری نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید.');
      return;
    }
    const button = $('#downloadPaper');
    const original = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="bi bi-hourglass-split"></i> در حال آماده‌سازی PDF...';
    const title = ($('#paperTitle')?.textContent || 'برگه-آزمون')
      .replace(/^برگه امتحانی:\\s*/, '')
      .replace(/[\\\\/:*?"<>|]+/g, '-')
      .trim();
    try {
      await window.html2pdf().set({
        margin: [8, 8, 8, 8],
        filename: (title || 'برگه-آزمون') + '.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollY: 0 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'] }
      }).from(printable).save();
      notify('فایل PDF با موفقیت دانلود شد.');
    } catch (error) {
      console.error('PDF export failed:', error);
      notify('ساخت فایل PDF ناموفق بود. دوباره تلاش کنید.');
    } finally {
      button.disabled = false;
      button.innerHTML = original;
    }
  });
})();


// صفحه جزئیات نتایج و کارنامه
(function initResultDetail() {
  const page = $('#resultDetailPage'); if (!page) return;
  const body = $('#resultStudentRows');
  const allRows = [...body.querySelectorAll('tr')];
  let pageNo = 1; const pageSize = 4;
  function render() {
    const pages = Math.max(1, Math.ceil(allRows.length / pageSize));
    pageNo = Math.max(1, Math.min(pageNo, pages));
    allRows.forEach((row, i) => row.style.display = (i >= (pageNo - 1) * pageSize && i < pageNo * pageSize) ? '' : 'none');
    $('#resultRowsCount').textContent = allRows.length.toLocaleString('fa-IR') + ' دانش‌آموز';
    $('#resultPageInfo').textContent = pageNo.toLocaleString('fa-IR') + ' از ' + pages.toLocaleString('fa-IR');
    $('#resultPrev').disabled = pageNo === 1; $('#resultNext').disabled = pageNo === pages;
  }
  $('#resultPrev')?.addEventListener('click', () => { pageNo--; render() });
  $('#resultNext')?.addEventListener('click', () => { pageNo++; render() });
  body.addEventListener('click', e => {
    const btn = e.target.closest('[data-result-paper]'); if (!btn) return;
    const examTitle = $('#resultPageTitle')?.textContent.replace('نتایج و کارنامه آزمون: ', '') || 'ریاضی نهم فصل ۴';
    const reportRow = [...document.querySelectorAll('#reportRows tr')].find(row => row.dataset.title === examTitle);
    const modal = $('#examPaperModal');
    if (!modal) return;
    $('#paperTitle').textContent = 'برگه امتحانی: ' + examTitle;
    $('#paperClass').textContent = reportRow?.dataset.class || '—';
    $('#paperDate').textContent = reportRow?.cells[2]?.textContent || '—';
    const studentNameField = modal.querySelector('.paper-meta > div:nth-child(2) strong');
    if (studentNameField) studentNameField.textContent = btn.dataset.resultPaper;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  function exportTable(ext, mime, content) {
    const blob = new Blob(['\\ufeff', content], { type: mime });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'نتایج-و-کارنامه-' + ext; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify('فایل خروجی با موفقیت آماده شد.');
  }
  function tableHtml() {
    const title = $('#resultPageTitle').textContent;
    const rows = allRows.map(r => '<tr>' + [...r.cells].map(c => '<td>' + c.innerText.trim() + '</td>').join('') + '</tr>').join('');
    return '<html><head><meta charset="utf-8"></head><body dir="rtl"><h2>' + title + '</h2><table border="1" cellspacing="0" cellpadding="8"><thead><tr>' + [...body.parentElement.querySelectorAll('thead th')].map(th => '<th>' + th.innerText + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table></body></html>';
  }
  $('#exportExcel')?.addEventListener('click', () => exportTable('xlsx.xls', 'application/vnd.ms-excel', tableHtml()));
  $('#exportWord')?.addEventListener('click', () => exportTable('doc', 'application/msword', tableHtml()));
  $('#exportPdf')?.addEventListener('click', () => { document.body.classList.add('printing-results'); window.print(); setTimeout(() => document.body.classList.remove('printing-results'), 700) });
  render();
})();


// صفحه تصحیح پاسخ‌برگ‌ها
(function initGradingPage() {
  const page = $('#gradingPage'); if (!page) return;
  const students = [
    { name: 'علی رضایی', score: '1.75', comment: 'حل صحیح است و نمودار به‌درستی رسم شده است.', question: 'سؤال ۳: نامعادله زیر را حل کرده و مجموعه جواب را روی محور نمایش دهید.', answer: 'x > −1', ai: 'پاسخ دانش‌آموز شامل حل صحیح نامعادله و نمایش مجموعه جواب روی محور است. تنها نکته جزئی در خوش‌خطی و مرتب‌سازی پاسخ دیده می‌شود.', suggestion: '1.75' },
    { name: 'مریم حسینی', score: '2', comment: 'پاسخ کامل و دقیق است.', question: 'سؤال ۲: عبارت جبری را ساده کنید و مراحل حل را بنویسید.', answer: '3x + 2', ai: 'مراحل حل کامل است و پاسخ نهایی با روش درست به دست آمده است.', suggestion: '2' },
    { name: 'محمد کیانی', score: '1.5', comment: 'روش حل درست است؛ در نوشتن پاسخ نهایی دقت بیشتری شود.', question: 'سؤال ۴: معادله را حل کرده و جواب را بررسی کنید.', answer: 'x = 4', ai: 'روش کلی صحیح است، اما در مرحله پایانی یک خطای محاسباتی کوچک دیده می‌شود.', suggestion: '1.5' },
    { name: 'سارا محمدی', score: '1.25', comment: 'بخشی از مراحل درست است؛ توضیح بیشتری لازم است.', question: 'سؤال ۱: حاصل عبارت را با ذکر مراحل محاسبه کنید.', answer: '2x + 5 = 13', ai: 'بخشی از مسیر حل درست انجام شده است؛ پیشنهاد می‌شود برای پاسخ نهایی بخشی از نمره منظور شود.', suggestion: '1.25' }
  ];
  try { const saved = JSON.parse(localStorage.getItem('azmoonGradingData') || '{}'); students.forEach(student => Object.assign(student, saved[student.name] || {})); } catch (error) { }
  let index = 0;
  const select = $('#gradingStudent'), score = $('#teacherScore'), comment = $('#teacherComment');
  function fa(n) { return String(n).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]).replace('.', '٫') }
  function render() {
    const s = students[index];
    select.value = String(index); select.options[index].text = `دانش‌آموز: ${s.name} (${fa(index + 1)} از ۴)`;
    score.value = s.score; comment.value = s.comment;
    $('#gradingQuestionTitle').textContent = s.question;
    $('#answerExpression').textContent = s.answer;
    $('#aiFeedback').textContent = s.ai;
    $('#aiScore').innerHTML = '<i class="bi bi-star-fill"></i> نمره پیشنهادی: ' + fa(s.suggestion) + ' از ۲';
    $('#gradingPrev').disabled = index === 0; $('#gradingNext').disabled = index === students.length - 1;
  }
  select.addEventListener('change', () => { index = Number(select.value); render() });
  $('#gradingPrev').addEventListener('click', () => { if (index > 0) { index--; render() } });
  $('#gradingNext').addEventListener('click', () => { if (index < students.length - 1) { index++; render() } });
  $('#applyAiScore').addEventListener('click', () => { score.value = students[index].suggestion; notify('نمره پیشنهادی هوش مصنوعی اعمال شد.') });
  $('#saveGrading').addEventListener('click', () => {
    const value = Number(score.value);
    if (!Number.isFinite(value) || value < 0 || value > 2) { notify('نمره باید بین صفر تا ۲ باشد.'); score.focus(); return; }
    students[index].score = String(value); students[index].comment = comment.value.trim();
    try { const saved = JSON.parse(localStorage.getItem('azmoonGradingData') || '{}'); saved[students[index].name] = { score: students[index].score, comment: students[index].comment }; localStorage.setItem('azmoonGradingData', JSON.stringify(saved)); } catch (error) { }
    const row = window.currentGradingRow;
    if (row) { row.dataset.status = 'done'; const statusCell = row.cells[5]; if (statusCell) statusCell.innerHTML = '<span class="report-status completed"><i class="bi bi-check-lg"></i> تصحیح‌شده</span>'; }
    notify('نمره و توضیحات ' + students[index].name + ' با موفقیت ذخیره شد.');
  });
  render();
})();


// مدیریت کامل فهرست دانش‌آموزان
(function initStudentManagement() {
  const body = document.querySelector('#studentRows'); if (!body) return;
  const seed = [
    { id: 1, name: 'امیرحسین حسینی', code: '۰۰۳۴۵۶۷۸۹۱', className: 'دهم ریاضی ۱', phone: '۰۹۱۲۳۴۵۶۷۸۹', status: 'active' },
    { id: 2, name: 'سینا محمدی', code: '۰۰۳۴۵۶۷۸۹۲', className: 'دهم ریاضی ۱', phone: '۰۹۱۲۸۷۶۵۴۳۲', status: 'active' },
    { id: 3, name: 'فاطمه رضایی', code: '۰۰۳۴۵۶۷۸۹۳', className: 'یازدهم تجربی ۲', phone: '۰۹۱۲۳۴۵۶۷۸۱', status: 'inactive' },
    { id: 4, name: 'زهرا کریمی', code: '۰۰۳۴۵۶۷۸۹۴', className: 'یازدهم تجربی ۲', phone: '۰۹۱۲۹۸۷۶۵۴۳', status: 'active' },
    { id: 5, name: 'علیرضا نادری', code: '۰۰۳۴۵۶۷۸۹۵', className: 'دهم ریاضی ۱', phone: '۰۹۱۲۰۹۸۷۶۵۴', status: 'active' }
  ];
  const demoNames = ['محمد امینی', 'نگار موسوی', 'پارسا جعفری', 'آوا شریفی', 'مهدی اکبری', 'نازنین مرادی', 'علی صالحی', 'ریحانه قاسمی', 'آرین حیدری', 'هلیا نوری', 'کیان عباسی', 'یاسمن احمدی', 'سامان کاظمی', 'مهسا رحیمی', 'بردیا صادقی', 'ترانه کریمی', 'آراد یوسفی', 'سارا فلاحی', 'طاها محمدی', 'مریم حاتمی'];
  const demoClasses = ['دهم ریاضی ۱', 'یازدهم تجربی ۲', 'دهم تجربی ۲'];
  demoNames.forEach((name, i) => seed.push({ id: i + 6, name, code: '۰۰۳۴۵۶۷' + String(i + 6).padStart(3, '۰'), className: demoClasses[i % demoClasses.length], phone: '۰۹۱۲۳۴۵۶' + String(i + 10).padStart(3, '۰'), status: i % 6 === 0 ? 'inactive' : 'active' }));
  let students = seed, page = 1, pageSize = 5, editingId = null;
  const fa = n => Number(n).toLocaleString('fa-IR');
  const modal = () => bootstrap.Modal.getOrCreateInstance(document.querySelector('#studentEditModal'));
  function filtered() {
    const q = (document.querySelector('#studentSearch').value || '').trim().toLocaleLowerCase();
    const cls = document.querySelector('#studentClassFilter').value;
    const grade = document.querySelector('#studentGradeFilter').value;
    return students.filter(s => (cls === 'all' || s.className === cls) && (grade === 'all' || s.className.includes(grade)) && (!q || [s.name, s.code, s.phone, s.className].some(v => String(v).toLocaleLowerCase().includes(q))));
  }
  function render() {
    const list = filtered(), pages = Math.max(1, Math.ceil(list.length / pageSize)); page = Math.min(page, pages);
    const from = (page - 1) * pageSize, shown = list.slice(from, from + pageSize);
    body.innerHTML = '';
    shown.forEach((s, i) => {
      const tr = document.createElement('tr'); const values = [fa(from + i + 1), s.name, s.code, s.className, s.phone];
      values.forEach(v => { const td = document.createElement('td'); td.textContent = v; tr.appendChild(td) });
      const status = document.createElement('td'); status.innerHTML = s.status === 'active' ? '<span class="student-status active"><i class="bi bi-check-lg"></i> فعال</span>' : '<span class="student-status inactive"><i class="bi bi-x-lg"></i> غیرفعال</span>'; tr.appendChild(status);
      const actions = document.createElement('td'); actions.className = 'student-row-actions';
      actions.innerHTML = '<button class="student-op edit" data-student-action="edit"><i class="bi bi-pencil-square"></i> ویرایش</button><button class="student-op history" data-student-action="history"><i class="bi bi-bar-chart-line-fill"></i> مشاهده سوابق</button><button class="student-op delete" data-student-action="delete"><i class="bi bi-trash3"></i> حذف</button>';
      actions.querySelectorAll('button').forEach(b => b.dataset.id = s.id); tr.appendChild(actions); body.appendChild(tr);
    });
    document.querySelector('#studentsEmpty').hidden = list.length !== 0;
    document.querySelector('#studentsCountText').textContent = `نمایش ${fa(shown.length)} مورد از ${fa(248 + Math.max(0, students.length - seed.length))} دانش‌آموز`;
    document.querySelector('#studentsPageLabel').textContent = `${fa(page)} از ${fa(pages)}`;
    document.querySelector('#studentsPrev').disabled = page <= 1; document.querySelector('#studentsNext').disabled = page >= pages;
  }
  function fillClassOptions() {
    const selects = [document.querySelector('#studentClassFilter'), document.querySelector('#studentClassName')];
    const known = [...new Set([...students.map(s => s.className), ...Array.from(document.querySelectorAll('#studentClassFilter option')).map(o => o.value).filter(v => v !== 'all')])];
    selects.forEach((sel, index) => { const current = sel.value; const base = index === 0 ? '<option value="all">همه کلاس‌ها</option>' : ''; sel.innerHTML = base + known.map(c => `<option>${c}</option>`).join(''); if ([...sel.options].some(o => o.value === current)) sel.value = current; });
  }
  function openForm(student) {
    editingId = student?.id ?? null; document.querySelector('#studentModalTitle').textContent = student ? 'ویرایش اطلاعات دانش‌آموز' : 'افزودن دانش‌آموز جدید';
    document.querySelector('#studentRecordId').value = student?.id ?? '';
    document.querySelector('#studentFullName').value = student?.name ?? '';
    document.querySelector('#studentNationalCode').value = student?.code ?? '';
    document.querySelector('#studentClassName').value = student?.className ?? 'دهم ریاضی ۱';
    document.querySelector('#studentPhone').value = student?.phone ?? '';
    document.querySelector('#studentAccountStatus').value = student?.status ?? 'active';
    modal().show();
  }
  document.querySelector('#addStudentBtn').addEventListener('click', () => openForm());
  document.querySelector('#studentSearch').addEventListener('input', () => { page = 1; render() });
  ['#studentClassFilter', '#studentGradeFilter'].forEach(sel => document.querySelector(sel).addEventListener('change', () => { page = 1; render() }));
  document.querySelector('#studentsPrev').addEventListener('click', () => { if (page > 1) { page--; render() } });
  document.querySelector('#studentsNext').addEventListener('click', () => { if (page < Math.ceil(filtered().length / pageSize)) { page++; render() } });
  body.addEventListener('click', e => {
    const btn = e.target.closest('[data-student-action]'); if (!btn) return;
    const student = students.find(s => s.id === Number(btn.dataset.id)); if (!student) return;
    if (btn.dataset.studentAction === 'edit') openForm(student);
    if (btn.dataset.studentAction === 'history') info('سوابق دانش‌آموز: ' + student.name, `کلاس: ${student.className}\nوضعیت حساب: ${student.status === 'active' ? 'فعال' : 'غیرفعال'}\nآزمون‌های ثبت‌شده: ۴\nمیانگین نمرات: ۱۷٫۵\nاین اطلاعات در نسخه نمایشی هستند.`);
    if (btn.dataset.studentAction === 'delete' && confirm(`آیا از حذف ${student.name} مطمئن هستید؟`)) { students = students.filter(s => s.id !== student.id); render(); notify('دانش‌آموز از فهرست حذف شد.'); }
  });
  document.querySelector('#studentEditForm').addEventListener('submit', e => {
    e.preventDefault(); const record = { id: editingId || Date.now(), name: document.querySelector('#studentFullName').value.trim(), code: document.querySelector('#studentNationalCode').value.trim(), className: document.querySelector('#studentClassName').value, phone: document.querySelector('#studentPhone').value.trim(), status: document.querySelector('#studentAccountStatus').value };
    if (!record.name) return;
    if (editingId) { students = students.map(s => s.id === editingId ? record : s); notify('اطلاعات دانش‌آموز ویرایش شد.'); }
    else { students.unshift(record); notify('دانش‌آموز جدید اضافه شد.'); }
    fillClassOptions(); page = 1; render(); bootstrap.Modal.getInstance(document.querySelector('#studentEditModal')).hide();
  });
  document.querySelector('#newStudentClassBtn').addEventListener('click', () => bootstrap.Modal.getOrCreateInstance(document.querySelector('#studentClassModal')).show());
  document.querySelector('#studentClassForm').addEventListener('submit', e => {
    e.preventDefault(); const name = document.querySelector('#newStudentClassName').value.trim(); if (!name) return;
    if ([...document.querySelector('#studentClassFilter').options].some(o => o.value === name)) { notify('این کلاس قبلاً ثبت شده است.'); return; }
    const filter = document.querySelector('#studentClassFilter'); const option = document.createElement('option'); option.textContent = name; filter.appendChild(option);
    const classSelect = document.querySelector('#studentClassName'); const opt = document.createElement('option'); opt.textContent = name; classSelect.appendChild(opt);
    filter.value = name; document.querySelector('#studentGradeFilter').value = 'all'; document.querySelector('#studentClassForm').reset(); bootstrap.Modal.getInstance(document.querySelector('#studentClassModal')).hide(); page = 1; render(); notify('کلاس جدید با موفقیت تعریف شد.');
  });
  document.querySelector('#importStudentsBtn').addEventListener('click', () => document.querySelector('#studentsExcelFile').click());
  document.querySelector('#studentsExcelFile').addEventListener('change', async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      let rows = [];
      if (file.name.toLowerCase().endsWith('.csv')) {
        const text = await file.text(); rows = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean).map(line => line.split(/[;,]/));
      } else if (window.XLSX) { const data = await file.arrayBuffer(); const wb = XLSX.read(data, { type: 'array' }); rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' }); }
      else { throw new Error('برای خواندن فایل اکسل اتصال اینترنت و بارگذاری کتابخانه اکسل لازم است. می‌توانید فایل CSV انتخاب کنید.'); }
      const imported = rows.slice(1).filter(r => r.some(v => String(v).trim())).map((r, i) => ({ id: Date.now() + i, name: String(r[0] || '').trim(), code: String(r[1] || '').trim(), className: String(r[2] || 'دهم ریاضی ۱').trim(), phone: String(r[3] || '').trim(), status: /غیرفعال|inactive/i.test(String(r[4] || '')) ? 'inactive' : 'active' })).filter(s => s.name);
      if (!imported.length) throw new Error('ردیف معتبری پیدا نشد. ستون‌ها باید به‌ترتیب نام، کد ملی، کلاس، شماره تماس و وضعیت باشند.');
      students = [...imported, ...students]; fillClassOptions(); page = 1; render(); notify(`${fa(imported.length)} دانش‌آموز وارد شد.`);
    } catch (err) { info('خطا در ورود گروهی', err.message || 'خواندن فایل امکان‌پذیر نبود.'); }
    e.target.value = '';
  });
  fillClassOptions(); render();
})();


// صفحه «آزمون‌های من»؛ دکمه ساخت آزمون جدید عمداً برای مرحله بعد خالی است.
(function initMyExams() {
  const rows = document.querySelector('#myExamRows');
  if (!rows) return;
  const search = document.querySelector('#myExamSearch');
  const status = document.querySelector('#myExamStatus');
  const subject = document.querySelector('#myExamSubject');
  const empty = document.querySelector('#myExamsEmpty');
  const fa = n => Number(n).toLocaleString('fa-IR');
  function applyFilters() {
    const q = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    [...rows.querySelectorAll('tr')].forEach(row => {
      const title = row.querySelector('.my-exam-title').textContent.toLocaleLowerCase();
      const matches = (status.value === 'all' || row.dataset.status === status.value)
        && (subject.value === 'all' || row.dataset.subject === subject.value)
        && (!q || title.includes(q) || row.dataset.subject.toLocaleLowerCase().includes(q));
      row.hidden = !matches; if (matches) visible++;
    });
    empty.hidden = visible !== 0;
  }
  search.addEventListener('input', applyFilters);
  status.addEventListener('change', applyFilters);
  subject.addEventListener('change', applyFilters);
  rows.addEventListener('click', e => {
    const btn = e.target.closest('[data-my-exam-action]');
    if (!btn) return;
    const row = btn.closest('tr');
    const title = row.querySelector('.my-exam-title').textContent.trim();
    const action = btn.dataset.myExamAction;
    if (action === 'view') {
      document.querySelector('#myExamInfoTitle').textContent = title;
      document.querySelector('#myExamInfoBody').textContent =
        `درس: ${row.dataset.subject}\nتعداد سؤال‌ها: ${row.children[2].textContent.trim()}\nوضعیت: ${row.dataset.status === 'active' ? 'فعال' : 'غیرفعال'}\nتاریخ ایجاد: ${row.children[4].textContent.trim()}`;
      bootstrap.Modal.getOrCreateInstance(document.querySelector('#myExamInfoModal')).show();
    }
    if (action === 'edit') {
      const next = prompt('عنوان جدید آزمون را وارد کنید:', title);
      if (next && next.trim()) {
        row.querySelector('.my-exam-title').textContent = next.trim();
        notify('عنوان آزمون با موفقیت ویرایش شد.');
        applyFilters();
      }
    }
    if (action === 'delete' && confirm(`آیا از حذف آزمون «${title}» مطمئن هستید؟`)) {
      row.remove(); applyFilters(); notify('آزمون از فهرست حذف شد.');
    }
  });
  applyFilters();
})();

// سه‌مرحله‌ای ساخت آزمون آنلاین
let currentBuilderStage = 1;
function setBuilderStage(stage) {
  currentBuilderStage = Math.max(1, Math.min(3, stage));
  document.querySelectorAll('[data-stage]').forEach(el => el.classList.toggle('active', Number(el.dataset.stage) === currentBuilderStage));
  document.querySelectorAll('[data-builder-step]').forEach(el => { const n = Number(el.dataset.builderStep); el.classList.toggle('active', n === currentBuilderStage); el.classList.toggle('completed', n < currentBuilderStage) });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-next-stage]').forEach(btn => btn.addEventListener('click', () => {
  const next = Number(btn.dataset.nextStage);
  if (currentBuilderStage === 1) { if (!$('#fullExamTitle').value.trim()) { notify('ابتدا عنوان آزمون را وارد کنید.'); $('#fullExamTitle').focus(); return; } }
  if (currentBuilderStage === 2) { const cards = [...document.querySelectorAll('[data-question]')]; if (!cards.length || cards.some(c => !c.querySelector('.question-text').value.trim())) { notify('متن تمام سؤال‌ها را تکمیل کنید.'); return; } }
  setBuilderStage(next);
}));
document.querySelectorAll('[data-prev-stage]').forEach(btn => btn.addEventListener('click', () => setBuilderStage(Number(btn.dataset.prevStage))));
document.querySelectorAll('[data-builder-step]').forEach(btn => btn.addEventListener('click', () => { const n = Number(btn.dataset.builderStep); if (n <= currentBuilderStage) setBuilderStage(n); else notify('برای رفتن به مرحله بعد، ابتدا مرحله فعلی را تکمیل کنید.') }));
$('#myExamsCreateBtn')?.addEventListener('click', () => { setBuilderStage(1); showPage('builder') });
$('#fullExamDuration')?.addEventListener('input', e => $('#durationSummary').textContent = (e.target.value || '۰') + ' دقیقه');
$('#fullExamType')?.addEventListener('change', e => $('#typeSummary').textContent = e.target.value);
// ثبت نهایی آزمون: اعتبارسنجی روشن و بدون خطاهای کاذب
function makeExamCode() {
  const bytes = new Uint8Array(5);
  if (window.crypto?.getRandomValues) window.crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return [...bytes].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
}
function setDefaultExamDates() {
  const start = $('#examStartDate'), end = $('#examEndDate');
  if (!start || !end) return;
  const today = new Date();
  const iso = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  if (!start.value) start.value = iso(today);
  if (!end.value) end.value = start.value;
}
setDefaultExamDates();
$('#fullExamForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const title = $('#fullExamTitle')?.value.trim() || '';
  const cards = [...document.querySelectorAll('#questionList [data-question]')];
  if (!title) { notify('لطفاً عنوان آزمون را وارد کنید.'); setBuilderStage(1); $('#fullExamTitle')?.focus(); return; }
  if (!cards.length) { notify('حداقل یک سؤال به آزمون اضافه کنید.'); setBuilderStage(2); return; }
  const emptyQuestion = cards.find(c => !(c.querySelector('.question-text')?.value || '').trim());
  if (emptyQuestion) { notify('متن سؤال خالی است؛ لطفاً آن را تکمیل کنید.'); setBuilderStage(2); emptyQuestion.querySelector('.question-text')?.focus(); return; }
  const startDate = $('#examStartDate')?.value || '', endDate = $('#examEndDate')?.value || '';
  const startTime = $('#examStartTime')?.value || '', endTime = $('#examEndTime')?.value || '';
  if (!startDate || !endDate || !startTime || !endTime) { notify('لطفاً تاریخ و ساعت شروع و پایان را کامل کنید.'); setBuilderStage(3); return; }
  // مقایسه رشته‌ای تاریخ ISO و ساعت، بدون وابستگی به منطقه زمانی دستگاه
  if (`${endDate}T${endTime}` <= `${startDate}T${startTime}`) { notify('زمان پایان باید بعد از زمان شروع باشد.'); setBuilderStage(3); $('#examEndTime')?.focus(); return; }
  const allowedFrom = $('#examAllowedFrom')?.value || '', allowedTo = $('#examAllowedTo')?.value || '';
  if (allowedFrom && allowedTo && allowedTo < allowedFrom) { notify('ساعت پایان بازه مجاز ورود باید بعد از ساعت شروع باشد.'); setBuilderStage(3); $('#examAllowedTo')?.focus(); return; }
  const code = makeExamCode();
  const examData = { code, title, grade: $('#fullExamGrade')?.value || '', subject: $('#fullExamSubject')?.value || '', type: $('#fullExamType')?.value || '', startDate, startTime, endDate, endTime, questions: cards.map((card, index) => ({ text: card.querySelector('.question-text')?.value.trim() || '', options: [...card.querySelectorAll('.question-options input')].map(input => input.value.trim()), correct: card.querySelector('.correct-answer')?.value || '1', score: card.querySelector('.question-score')?.value || '1', number: index + 1 })) };
  try { localStorage.setItem('azmoon_exam_' + code, JSON.stringify(examData)); } catch (storageError) { notify('ذخیره محلی آزمون در این مرورگر ممکن نشد.') }
  const linkUrl = new URL(window.location.href); linkUrl.searchParams.set('takeExam', code); linkUrl.hash = ''; const link = linkUrl.href;
  const tr = document.createElement('tr'); tr.dataset.exam = title; tr.dataset.examLink = link;
  tr.innerHTML = '<td></td><td><button class="exam-action results-action" data-exam-action="results"><i class="bi bi-bar-chart-line"></i> مشاهده نتایج</button></td><td><button class="exam-action edit-action" data-exam-action="edit"><i class="bi bi-pencil"></i> ویرایش</button></td><td><button class="exam-action link-action" data-exam-action="link"><i class="bi bi-link-45deg"></i> لینک آزمون</button></td>';
  tr.children[0].textContent = `${title} - ${$('#fullExamGrade')?.value || ''} ${$('#fullExamSubject')?.value || ''}`;
  $('#examRows')?.prepend(tr);
  const count = $('#activeExamCount');
  if (count) { const fa = '۰۱۲۳۴۵۶۷۸۹'; const current = Number([...count.textContent].map(c => fa.includes(c) ? fa.indexOf(c) : c).join('').replace(/[^0-9]/g, '')) || 0; count.textContent = (current + 1).toLocaleString('fa-IR'); }
  const linkOutput = $('#generatedExamLink'); if (linkOutput) { linkOutput.innerHTML = ''; const anchor = document.createElement('a'); anchor.href = link; anchor.target = '_blank'; anchor.rel = 'noopener'; anchor.textContent = link; anchor.style.cssText = 'color:#3155bd;text-decoration:underline;direction:ltr;display:inline-block'; linkOutput.append(anchor); }
  const copyButton = $('#copyGeneratedLink'); if (copyButton) { copyButton.disabled = false; copyButton.dataset.link = link; }
  const myRow = document.createElement('tr'); myRow.dataset.subject = $('#fullExamSubject')?.value || ''; myRow.dataset.status = 'active'; myRow.dataset.examLink = link;
  myRow.innerHTML = '<td class="my-exam-title"></td><td></td><td></td><td><span class="my-exam-status active"><i class="bi bi-circle-fill"></i> فعال</span></td><td></td><td><div class="my-exam-actions"><button class="my-exam-op view" data-my-exam-action="view"><i class="bi bi-eye"></i> مشاهده</button><button class="my-exam-op edit" data-my-exam-action="edit"><i class="bi bi-pencil"></i> ویرایش</button><button class="my-exam-op delete" data-my-exam-action="delete"><i class="bi bi-trash3"></i> حذف</button></div></td>';
  myRow.children[0].textContent = title; myRow.children[1].textContent = $('#fullExamSubject')?.value || ''; myRow.children[2].textContent = cards.length.toLocaleString('fa-IR'); myRow.children[4].textContent = new Date().toLocaleDateString('fa-IR'); $('#myExamRows')?.prepend(myRow);
  notify('آزمون ثبت شد و لینک اختصاصی آن ساخته شد.');
  setBuilderStage(3); linkOutput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
$('#copyGeneratedLink')?.addEventListener('click', async () => { const link = $('#copyGeneratedLink').dataset.link; if (!link) return; try { await navigator.clipboard.writeText(link); notify('لینک آزمون کپی شد.') } catch (err) { info('لینک آزمون', link) } });


// نمایش صفحه شرکت در آزمون از طریق لینک تولیدشده
(function openStudentExamFromLink() {
  const params = new URLSearchParams(location.search), code = params.get('takeExam'); if (!code) return;
  let exam = null; try { exam = JSON.parse(localStorage.getItem('azmoon_exam_' + code) || 'null') } catch (e) { }
  document.body.innerHTML = ''; document.body.dir = 'rtl'; document.body.style.cssText = 'margin:0;background:#eef7ff;font-family:Tahoma,Arial,sans-serif;color:#102b69';
  const shell = document.createElement('main'); shell.style.cssText = 'max-width:950px;margin:35px auto;padding:24px';
  if (!exam) { shell.innerHTML = '<section style="background:white;border-radius:22px;padding:35px;text-align:center;box-shadow:0 10px 35px #174b8715"><h2>آزمون در این مرورگر پیدا نشد</h2><p>این لینک در همان مرورگری باز شود که آزمون در آن ساخته شده است. برای دسترسی دانش‌آموزان از دستگاه‌های دیگر، پروژه باید به سرور و پایگاه‌داده متصل شود.</p></section>'; document.body.append(shell); return; }
  const heading = document.createElement('section'); heading.style.cssText = 'background:white;border-radius:22px;padding:25px;margin-bottom:18px;box-shadow:0 10px 35px #174b8715'; heading.innerHTML = '<div style="color:#1688ed;font-weight:bold">آزمون‌ساز آنلاین</div>'; const h = document.createElement('h1'); h.textContent = exam.title; h.style.cssText = 'font-size:25px;margin:12px 0'; heading.append(h); const meta = document.createElement('p'); meta.textContent = (exam.grade || '') + ' | ' + (exam.subject || '') + ' | ' + exam.questions.length + ' سؤال'; heading.append(meta); shell.append(heading);
  const form = document.createElement('form'); form.style.cssText = 'background:white;border-radius:22px;padding:24px;box-shadow:0 10px 35px #174b8715';
  exam.questions.forEach((q, i) => { const card = document.createElement('section'); card.style.cssText = 'padding:18px 0;border-bottom:1px solid #e8eef8'; const title = document.createElement('h3'); title.textContent = 'سؤال ' + (i + 1) + ' - ' + q.text; card.append(title); (q.options || []).forEach((opt, j) => { if (!opt) return; const label = document.createElement('label'); label.style.cssText = 'display:block;padding:10px;margin:7px 0;background:#f2f7ff;border-radius:12px;cursor:pointer'; const radio = document.createElement('input'); radio.type = 'radio'; radio.name = 'q' + i; radio.value = String(j + 1); radio.required = true; label.append(radio, document.createTextNode(' ' + opt)); card.append(label) }); form.append(card) });
  const submit = document.createElement('button'); submit.type = 'submit'; submit.textContent = 'ثبت پاسخ‌ها'; submit.style.cssText = 'margin-top:22px;background:#1688ed;color:white;border:0;border-radius:14px;padding:14px 28px;font-size:16px;cursor:pointer'; form.append(submit); form.addEventListener('submit', e => { e.preventDefault(); let score = 0; exam.questions.forEach((q, i) => { const chosen = form.querySelector('input[name="q' + i + '"]:checked'); if (chosen && chosen.value === String(q.correct)) score += Number(q.score) || 0 }); form.innerHTML = '<div style="text-align:center;padding:35px"><h2>پاسخ‌های شما ثبت شد</h2><p>نمره آزمایشی شما: ' + score + '</p><p>این ثبت در نسخه نمایشی روی همین مرورگر انجام شد.</p></div>' }); shell.append(form); document.body.append(shell);
})();


// Wallet and demo top-up experience (no real payment processing).
(function initWallet() {
  const balanceEl = $('#walletBalance'), txBody = $('#walletTransactions'); if (!balanceEl || !txBody) return;
  const fa = n => Math.round(Number(n) || 0).toLocaleString('fa-IR');
  const money = n => fa(n) + ' تومان';
  let wallet = { balance: 250000, totalIn: 250000, totalOut: 0, transactions: [{ title: 'اعتبار اولیه حساب', date: 'امروز', type: 'in', amount: 250000, status: 'نمونه' }] };
  try { const saved = JSON.parse(localStorage.getItem('azmoonWalletDemo') || 'null'); if (saved && typeof saved === 'object') wallet = { ...wallet, ...saved }; } catch (e) { }
  function save() { try { localStorage.setItem('azmoonWalletDemo', JSON.stringify(wallet)); } catch (e) { } }
  function render() {
    balanceEl.innerHTML = fa(wallet.balance) + ' <small>تومان</small>';
    $('#walletTotalIn').textContent = money(wallet.totalIn); $('#walletTotalOut').textContent = money(wallet.totalOut);
    $('#chargeCurrentBalance').textContent = money(wallet.balance); updateChargeSummary();
    txBody.innerHTML = '';
    const list = [...wallet.transactions];
    if (!list.length) { $('#walletEmpty').hidden = false; return; } $('#walletEmpty').hidden = true;
    list.forEach(tx => {
      const tr = document.createElement('tr'); const cells = [['b', tx.title], ['', tx.date], ['span', tx.type === 'in' ? 'افزایش موجودی' : 'کاهش موجودی'], ['', (tx.type === 'in' ? '+' : '−') + money(tx.amount)], ['status', tx.status || 'ثبت‌شده']];
      cells.forEach((c, i) => { const td = document.createElement('td'); if (i === 0) { const b = document.createElement('b'); b.textContent = c[1]; td.append(b); } else if (i === 2) { const sp = document.createElement('span'); sp.className = 'wallet-type ' + (tx.type === 'in' ? 'positive' : 'negative'); sp.textContent = c[1]; td.append(sp); } else if (i === 4) { const sp = document.createElement('span'); sp.className = 'wallet-success'; sp.textContent = c[1]; td.append(sp); } else { td.textContent = c[1]; if (i === 3) td.className = tx.type === 'in' ? 'positive' : 'negative'; } tr.append(td); }); txBody.append(tr);
    });
  }
  function selectedAmount() { return Number($('#customChargeAmount').value) || 0; }
  function updateChargeSummary() { const amount = selectedAmount(); $('#chargeSummaryAmount').textContent = money(amount); $('#chargeFinalAmount').innerHTML = fa(amount) + ' <small>تومان</small>'; $('#chargeAfterBalance').textContent = money(wallet.balance + amount); }
  document.querySelectorAll('[data-charge-amount]').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('[data-charge-amount]').forEach(b => b.classList.toggle('selected', b === btn)); $('#customChargeAmount').value = btn.dataset.chargeAmount; updateChargeSummary(); }));
  $('#customChargeAmount').addEventListener('input', () => { document.querySelectorAll('[data-charge-amount]').forEach(b => b.classList.toggle('selected', Number(b.dataset.chargeAmount) === selectedAmount())); updateChargeSummary(); });
  $('#confirmWalletCharge').addEventListener('click', () => {
    const amount = selectedAmount(); if (!Number.isInteger(amount) || amount < 10000 || amount > 5000000) { notify('مبلغ شارژ باید بین ۱۰٬۰۰۰ تا ۵٬۰۰۰٬۰۰۰ تومان باشد.'); $('#customChargeAmount').focus(); return; }
    wallet.balance += amount; wallet.totalIn += amount; wallet.transactions.unshift({ title: 'شارژ آزمایشی کیف پول', date: new Date().toLocaleDateString('fa-IR'), type: 'in', amount, status: 'ثبت‌شده (آزمایشی)' }); save(); render(); notify('شارژ آزمایشی با موفقیت ثبت شد؛ موجودی کیف پول به‌روزرسانی شد.'); showPage('wallet');
  });
  document.querySelectorAll('[data-wallet-go-charge]').forEach(b => b.addEventListener('click', () => showPage('chargeWallet')));
  document.querySelectorAll('[data-wallet-go-wallet]').forEach(b => b.addEventListener('click', () => showPage('wallet')));
  $('#walletExport').addEventListener('click', () => { const rows = [['شرح تراکنش', 'تاریخ', 'نوع', 'مبلغ', 'وضعیت'], ...wallet.transactions.map(t => [t.title, t.date, t.type === 'in' ? 'افزایش موجودی' : 'کاهش موجودی', t.amount, t.status || 'ثبت‌شده'])]; if (!wallet.transactions.length) rows.push(['اعتبار اولیه حساب', 'امروز', 'افزایش موجودی', 250000, 'نمونه']); const csv = '\ufeff' + rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = 'گزارش-کیف-پول.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); notify('گزارش تراکنش‌ها دانلود شد.'); });
  render();
})();


// Question submission: local demo workflow. Real moderation/rewards require a backend.
(function initQuestionSubmissions() {
  const form = $('#questionSubmissionForm');
  if (!form) return;
  const fileInput = $('#questionAttachment'), dropzone = $('#questionDropzone'), preview = $('#questionFilePreview');
  const titleInput = $('#submittedQuestionTitle'), errorEl = $('#questionUploadError'), listEl = $('#questionSubmissionList');
  const DB_NAME = 'AzmoonQuestionFiles', STORE = 'attachments', META_KEY = 'azmoonQuestionSubmissionsDemo';
  let selectedFile = null, previewUrl = null;
  const fa = n => Number(n || 0).toLocaleString('fa-IR');
  function readItems() { try { return JSON.parse(localStorage.getItem(META_KEY) || '[]') } catch (e) { return [] } }
  function saveItems(items) { try { localStorage.setItem(META_KEY, JSON.stringify(items)); return true } catch (e) { return false } }
  function showError(message) { errorEl.textContent = message; errorEl.hidden = !message }
  function openDb() { return new Promise((resolve, reject) => { if (!('indexedDB' in window)) { reject(new Error('ذخیره‌سازی فایل در این مرورگر پشتیبانی نمی‌شود.')); return; } const req = indexedDB.open(DB_NAME, 1); req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE) }; req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error || new Error('خطا در ذخیره فایل')) }) }
  async function storeFile(id, file) { const db = await openDb(); return new Promise((resolve, reject) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(file, id); tx.oncomplete = () => { db.close(); resolve() }; tx.onerror = () => { db.close(); reject(tx.error) } }) }
  async function getFile(id) { const db = await openDb(); return new Promise((resolve, reject) => { const tx = db.transaction(STORE, 'readonly'); const req = tx.objectStore(STORE).get(id); req.onsuccess = () => { const result = req.result; db.close(); resolve(result) }; req.onerror = () => { db.close(); reject(req.error) } }) }
  async function deleteFile(id) { try { const db = await openDb(); await new Promise((resolve, reject) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).delete(id); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error) }); db.close() } catch (e) { } }
  function formatSize(bytes) { return bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + ' کیلوبایت' : (bytes / 1024 / 1024).toFixed(1) + ' مگابایت' }
  function clearSelected() { selectedFile = null; fileInput.value = ''; preview.hidden = true; dropzone.hidden = false; if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = null } }
  function chooseFile(file) { showError(''); if (!file) return; const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf']; const ext = (file.name.split('.').pop() || '').toLowerCase(); const validExt = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'pdf']; if (!allowed.includes(file.type) || !validExt.includes(ext)) { showError('فقط فایل تصویری JPG، PNG، WEBP، GIF یا PDF مجاز است.'); fileInput.value = ''; return } if (file.size > 5 * 1024 * 1024) { showError('حجم فایل نباید بیشتر از ۵ مگابایت باشد.'); fileInput.value = ''; return } selectedFile = file; $('#questionFileName').textContent = file.name; $('#questionFileSize').textContent = formatSize(file.size); dropzone.hidden = true; preview.hidden = false; if (previewUrl) URL.revokeObjectURL(previewUrl); previewUrl = URL.createObjectURL(file) }
  function render() { const items = readItems(); $('#questionSubmissionCount').textContent = fa(items.length) + ' ارسال'; listEl.querySelectorAll('.question-submission-item').forEach(el => el.remove()); $('#questionListEmpty').hidden = items.length > 0; items.forEach(item => { const row = document.createElement('article'); row.className = 'question-submission-item'; const main = document.createElement('div'); main.className = 'question-submission-main'; const icon = document.createElement('span'); icon.className = 'question-submission-file-icon'; icon.innerHTML = item.fileType === 'application/pdf' ? '<i class="bi bi-file-earmark-pdf-fill"></i>' : '<i class="bi bi-file-earmark-image-fill"></i>'; const info = document.createElement('div'); info.className = 'question-submission-info'; const title = document.createElement('b'); title.textContent = item.title; const meta = document.createElement('small'); meta.textContent = 'ارسال: ' + item.date + ' · ' + item.fileName; info.append(title, meta); main.append(icon, info); const status = document.createElement('span'); status.className = 'question-submission-status' + (item.status === 'approved' ? ' approved' : item.status === 'rejected' ? ' rejected' : ''); status.innerHTML = item.status === 'approved' ? '<i class="bi bi-check-circle-fill"></i> تأییدشده · +۳۰ سکه' : item.status === 'rejected' ? '<i class="bi bi-x-circle-fill"></i> ردشده' : '<i class="bi bi-clock-fill"></i> در انتظار بررسی'; row.append(main, status); const actions = document.createElement('div'); actions.className = 'question-submission-actions'; const view = document.createElement('button'); view.type = 'button'; view.className = 'question-submission-view'; view.dataset.questionFileAction = 'view'; view.dataset.id = item.id; view.innerHTML = '<i class="bi bi-eye"></i> مشاهده فایل'; const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'question-submission-delete'; remove.dataset.questionFileAction = 'delete'; remove.dataset.id = item.id; remove.innerHTML = '<i class="bi bi-trash3"></i> حذف'; actions.append(view); if (item.status === 'pending') actions.append(remove); row.append(actions); listEl.append(row) }) }
  fileInput.addEventListener('change', () => chooseFile(fileInput.files[0]));
  $('#removeQuestionFile').addEventListener('click', clearSelected);
  $('#resetQuestionForm').addEventListener('click', () => { clearSelected(); showError('') });
  ['dragenter', 'dragover'].forEach(type => dropzone.addEventListener(type, e => { e.preventDefault(); dropzone.classList.add('dragover') }));
  ['dragleave', 'drop'].forEach(type => dropzone.addEventListener(type, e => { e.preventDefault(); dropzone.classList.remove('dragover') }));
  dropzone.addEventListener('drop', e => { const files = e.dataTransfer?.files; if (files?.length) { if (files.length > 1) { showError('فقط امکان انتخاب یک فایل وجود دارد.'); return } chooseFile(files[0]) } });
  form.addEventListener('submit', async e => { e.preventDefault(); showError(''); const title = titleInput.value.trim(); if (title.length < 4) { showError('عنوان سؤال باید حداقل ۴ نویسه باشد.'); titleInput.focus(); return } if (!selectedFile) { showError('لطفاً یک تصویر یا فایل PDF انتخاب کن.'); return } const id = 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8); const item = { id, title, fileName: selectedFile.name, fileType: selectedFile.type, fileSize: selectedFile.size, date: new Date().toLocaleDateString('fa-IR'), status: 'pending' }; const items = readItems(); try { await storeFile(id, selectedFile); items.unshift(item); if (!saveItems(items)) { await deleteFile(id); throw new Error('فضای ذخیره‌سازی اطلاعات تکمیل شده است.') } render(); form.reset(); clearSelected(); notify('سؤال شما با موفقیت ثبت شد و در انتظار بررسی مدیران است.') } catch (err) { showError(err.message || 'ذخیره فایل انجام نشد. دوباره تلاش کن.') } });
  listEl.addEventListener('click', async e => { const btn = e.target.closest('[data-question-file-action]'); if (!btn) return; const item = readItems().find(x => x.id === btn.dataset.id); if (!item) return; if (btn.dataset.questionFileAction === 'view') { try { const file = await getFile(item.id); if (!file) { notify('فایل این ارسال در این مرورگر پیدا نشد.'); return } const url = URL.createObjectURL(file); const tab = window.open(url, '_blank', 'noopener'); if (!tab) { const a = document.createElement('a'); a.href = url; a.download = item.fileName; a.click() } setTimeout(() => URL.revokeObjectURL(url), 60000) } catch (err) { notify('باز کردن فایل ممکن نشد.') } } if (btn.dataset.questionFileAction === 'delete') { if (!confirm('این سؤال از فهرست ارسال‌های این مرورگر حذف شود؟')) return; const next = readItems().filter(x => x.id !== item.id); saveItems(next); await deleteFile(item.id); render(); notify('ارسال از فهرست محلی حذف شد.') } });
  render();
})();
