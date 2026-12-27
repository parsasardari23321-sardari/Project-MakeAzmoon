const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const studentTab = $('#student-tab');
const guestTab = $('#guest-tab');
const studentForm = $('#student-form');
const guestForm = $('#guest-form');
const loginStage = $('#login-stage');
const examStage = $('#exam-stage');
const resultStage = $('#result-stage');
const finishModal = $('#finish-modal');
let currentUser = { name: '', type: 'مهمان' };
let currentQuestion = 0;
let remainingSeconds = 45 * 60;
let timerInterval = null;
let examFinished = false;

const questions = [
  {type:'mcq', label:'چهارگزینه‌ای', instruction:'گزینهٔ صحیح را انتخاب کنید:', prompt:'ریشه‌های معادلهٔ درجه دوم  x² − ۵x + ۶ = ۰  کدام‌اند؟', options:['۲ و ۳','۱- و ۶','۲- و ۳-','۱ و ۶'], answer:''},
  {type:'essay', label:'تشریحی', instruction:'راه‌حل خود را به‌صورت کامل و مرحله‌به‌مرحله بنویسید:', prompt:'معادلهٔ خطی را بنویسید که از نقطهٔ A(2, 3) گذشته و با خط y = 2x − 1 موازی باشد.', answer:''},
  {type:'tf', label:'صحیح یا غلط', instruction:'عبارت زیر را بخوانید و مشخص کنید صحیح است یا غلط:', prompt:'هر دو خط عمود بر یک خط، با یکدیگر موازی هستند.', answer:''},
  {type:'fill', label:'جای خالی', instruction:'عبارت زیر را با کلمه یا عدد مناسب کامل کنید:', prompt:'مجموع زاویه‌های داخلی یک مثلث همواره برابر با …… درجه است.', answer:''},
  {type:'mcq', label:'چهارگزینه‌ای', instruction:'گزینهٔ درست را انتخاب کنید:', prompt:'حاصل عبارت  ۳² + ۴²  برابر است با:', options:['۲۵','۱۴','۴۹','۱۲'], answer:''},
  {type:'tf', label:'صحیح یا غلط', instruction:'درستی یا نادرستی عبارت را مشخص کنید:', prompt:'مجموع زاویه‌های داخلی هر چهارضلعی برابر با ۳۶۰ درجه است.', answer:''},
  {type:'fill', label:'جای خالی', instruction:'جای خالی را با پاسخ مناسب پر کنید:', prompt:'عدد اول، دقیقاً …… مقسوم‌علیه مثبت دارد.', answer:''},
  {type:'essay', label:'تشریحی', instruction:'پاسخ خود را همراه با توضیح بنویسید:', prompt:'تفاوت میان میانگین حسابی و میانه را توضیح دهید و برای هرکدام یک مثال بزنید.', answer:''},
  {type:'mcq', label:'چهارگزینه‌ای', instruction:'گزینهٔ صحیح را انتخاب کنید:', prompt:'کدام عدد بر ۳ بخش‌پذیر است؟', options:['۱۲۴','۲۳۱','۴۰۱','۵۰۲'], answer:''},
  {type:'tf', label:'صحیح یا غلط', instruction:'عبارت زیر صحیح است یا غلط؟', prompt:'اگر دو زاویه متمم باشند، مجموع اندازهٔ آن‌ها ۱۸۰ درجه است.', answer:''},
  {type:'fill', label:'جای خالی', instruction:'عبارت را کامل کنید:', prompt:'محیط مربع با ضلع ۵ سانتی‌متر برابر با …… سانتی‌متر است.', answer:''},
  {type:'essay', label:'تشریحی', instruction:'راه‌حل و محاسبات خود را بنویسید:', prompt:'اگر قیمت کالایی ۲۰۰ هزار تومان باشد و ۱۵ درصد تخفیف بخورد، قیمت نهایی آن را محاسبه کنید.', answer:''},
  {type:'mcq', label:'چهارگزینه‌ای', instruction:'پاسخ درست را انتخاب کنید:', prompt:'حاصل  (−۳) × (−۴)  کدام است؟', options:['−۱۲','۱۲','۷','−۷'], answer:''},
  {type:'tf', label:'صحیح یا غلط', instruction:'درستی عبارت را مشخص کنید:', prompt:'هر عدد طبیعی، یک عدد صحیح نیز هست.', answer:''},
  {type:'fill', label:'جای خالی', instruction:'جای خالی را کامل کنید:', prompt:'به چندضلعی‌ای که سه ضلع دارد، …… می‌گویند.', answer:''},
  {type:'essay', label:'تشریحی', instruction:'پاسخ تشریحی خود را وارد کنید:', prompt:'مراحل حل یک معادلهٔ یک‌مجهولی را با ذکر یک نمونه توضیح دهید.', answer:''},
  {type:'mcq', label:'چهارگزینه‌ای', instruction:'گزینهٔ صحیح را انتخاب کنید:', prompt:'کدام کسر با ۱/۲ برابر است؟', options:['۲/۳','۳/۶','۴/۶','۵/۸'], answer:''},
  {type:'tf', label:'صحیح یا غلط', instruction:'عبارت زیر را بررسی کنید:', prompt:'عدد صفر نه مثبت است و نه منفی.', answer:''},
  {type:'fill', label:'جای خالی', instruction:'عدد مناسب را وارد کنید:', prompt:'اگر x = ۴ باشد، مقدار ۲x + ۳ برابر با …… است.', answer:''},
  {type:'essay', label:'تشریحی', instruction:'پاسخ خود را با توضیح کامل بنویسید:', prompt:'یک مسئلهٔ روزمره طرح کنید که با استفاده از درصد حل شود و راه‌حل آن را بنویسید.', answer:''}
];

function showMode(mode) {
  const isStudent = mode === 'student';
  studentForm.classList.toggle('d-none', !isStudent);
  guestForm.classList.toggle('d-none', isStudent);
  studentTab.classList.toggle('active', isStudent);
  guestTab.classList.toggle('active', !isStudent);
  studentTab.setAttribute('aria-selected', String(isStudent));
  guestTab.setAttribute('aria-selected', String(!isStudent));
}
studentTab.addEventListener('click', () => showMode('student'));
guestTab.addEventListener('click', () => showMode('guest'));

function toEnglishDigits(value) {
  return value.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
}
function validMobile(value) { return /^09\d{9}$/.test(toEnglishDigits(value)); }
function startExam(name, type) {
  currentUser = { name, type };
  $('#user-type').textContent = type === 'student' ? 'دانش‌آموز' : 'مهمان';
  loginStage.classList.add('d-none');
  resultStage.classList.add('d-none');
  examStage.classList.remove('d-none');
  currentQuestion = 0;
  remainingSeconds = 45 * 60;
  examFinished = false;
  questions.forEach(q => { q.answer = ''; q.marked = false; q.file = null; });
  renderQuestionGrid();
  renderQuestion();
  updateProgress();
  startTimer();
  window.scrollTo({top:0, behavior:'smooth'});
}

studentForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#student-name').value.trim();
  const national = toEnglishDigits($('#national-code').value.trim());
  const mobile = toEnglishDigits($('#student-mobile').value.trim());
  const error = $('#student-error'); error.textContent = '';
  if (!name || !national || !mobile) { error.textContent = 'لطفاً همهٔ فیلدها را تکمیل کنید.'; return; }
  if (!/^\d{10}$/.test(national)) { error.textContent = 'کد ملی باید ۱۰ رقم باشد.'; return; }
  if (!validMobile(mobile)) { error.textContent = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.'; return; }
  startExam(name, 'student');
});
guestForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#guest-name').value.trim();
  const mobile = toEnglishDigits($('#guest-mobile').value.trim());
  const error = $('#guest-error'); error.textContent = '';
  if (!name) { error.textContent = 'لطفاً نام و نام خانوادگی را وارد کنید.'; return; }
  if (mobile && !validMobile(mobile)) { error.textContent = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.'; return; }
  startExam(name, 'guest');
});

function faNumber(number) { return String(number).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]); }
function isAnswered(q) { return q.type === 'essay' ? q.answer.replace(/<[^>]*>/g,'').trim().length > 0 || !!q.file : String(q.answer).trim().length > 0; }
function renderQuestionGrid() {
  const grid = $('#question-grid');
  grid.innerHTML = questions.map((q, index) => `<button type="button" class="question-number" data-question="${index}" aria-label="رفتن به سؤال ${index+1}"><span class="q-digit">${faNumber(index+1)}</span></button>`).join('');
  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-question]');
    if (!button) return;
    saveVisibleAnswer();
    currentQuestion = Number(button.dataset.question);
    renderQuestion();
  });
}
function renderQuestion() {
  const q = questions[currentQuestion];
  $('#question-number').textContent = `سؤال ${faNumber(currentQuestion+1)} از ${faNumber(questions.length)}`;
  $('#question-type').textContent = q.label;
  let content = `<p class="question-instruction">${q.instruction}</p><div class="question-prompt">${q.prompt}</div>`;
  if (q.type === 'mcq') {
    content += `<div class="answer-options">${q.options.map((option,i) => `<label class="option ${q.answer===String(i)?'selected':''}"><input type="radio" name="answer-option" value="${i}" ${q.answer===String(i)?'checked':''}><span>${option}</span><span class="option-label">(${faNumber(i+1)})</span></label>`).join('')}</div>`;
  } else if (q.type === 'tf') {
    content += `<div class="answer-options truefalse-options">${[['true','صحیح'],['false','غلط']].map(([value,label]) => `<label class="option ${q.answer===value?'selected':''}"><input type="radio" name="answer-option" value="${value}" ${q.answer===value?'checked':''}><span>${label}</span></label>`).join('')}</div>`;
  } else if (q.type === 'fill') {
    content += `<input class="fill-answer" id="fill-answer" type="text" value="${escapeHtml(q.answer)}" placeholder="پاسخ خود را اینجا تایپ کنید..." autocomplete="off">`;
  } else if (q.type === 'essay') {
    content += `<div class="essay-wrap"><div class="editor-toolbar" aria-label="ابزار ویرایش"><button type="button" data-command="bold"><b>B</b></button><button type="button" data-command="italic"><i>I</i></button><button type="button" data-command="underline"><u>U</u></button><button type="button" data-command="strikeThrough"><s>S</s></button><span class="tool-sep"></span><button type="button" data-command="superscript">x²</button><button type="button" data-command="subscript">x₂</button><span class="tool-sep"></span><button type="button" data-command="justifyRight"><i class="bi bi-text-right"></i></button><button type="button" data-command="justifyCenter"><i class="bi bi-text-center"></i></button><button type="button" data-command="undo"><i class="bi bi-arrow-counterclockwise"></i></button><button type="button" data-command="redo"><i class="bi bi-arrow-clockwise"></i></button></div><div id="essay-editor" class="essay-editor" contenteditable="true" data-placeholder="پاسخ تشریحی خود را اینجا بنویسید...">${q.answer}</div></div><div class="question-hint">می‌توانید پاسخ خود را تایپ کنید یا تصویر دست‌نویس آن را بارگذاری کنید.</div>`;
  }
  $('#question-content').innerHTML = content;
  $$('#question-content input[type="radio"]').forEach(input => input.addEventListener('change', () => { q.answer = input.value; updateQuestionState(); }));
  const fill = $('#fill-answer'); if (fill) fill.addEventListener('input', () => { q.answer = fill.value; updateQuestionState(); });
  $$('#editor-toolbar button').forEach(()=>{});
  $$('.editor-toolbar button').forEach(button => button.addEventListener('click', () => { $('#essay-editor')?.focus(); document.execCommand(button.dataset.command, false, null); saveVisibleAnswer(); }));
  updateFileDisplay();
  $('#bookmark-btn').classList.toggle('is-marked', !!q.marked);
  $('#bookmark-btn').innerHTML = q.marked ? '<i class="bi bi-bookmark-check-fill"></i><span>حذف علامت بازبینی</span>' : '<i class="bi bi-bookmark"></i><span>علامت‌گذاری برای بازبینی</span>';
  $('#prev-btn').disabled = currentQuestion === 0;
  $('#next-btn').disabled = currentQuestion === questions.length-1;
  updateQuestionState();
}
function escapeHtml(text) { return String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function saveVisibleAnswer() {
  const q = questions[currentQuestion];
  const fill = $('#fill-answer'); if (fill) q.answer = fill.value;
  const editor = $('#essay-editor'); if (editor) q.answer = editor.innerHTML;
}
function updateQuestionState() {
  const buttons = $$('.question-number');
  buttons.forEach((button,index) => {
    const q = questions[index];
    button.classList.toggle('current', index === currentQuestion);
    button.classList.toggle('answered', isAnswered(q));
    button.classList.toggle('marked', !!q.marked);
    const digit = button.querySelector('.q-digit');
    if (digit) digit.textContent = faNumber(index+1);
  });
  $$('#question-content .option').forEach(label => {
    const input = label.querySelector('input');
    label.classList.toggle('selected', !!input && input.checked);
  });
  updateProgress();
}
function updateProgress() {
  const answered = questions.filter(isAnswered).length;
  const unanswered = questions.length - answered;
  $('#progress-count').textContent = `${faNumber(answered)} از ${faNumber(questions.length)}`;
  $('#answered-count').textContent = faNumber(answered);
  $('#unanswered-count').textContent = faNumber(unanswered);
  $('#progress-bar').style.width = `${answered/questions.length*100}%`;
}
function updateFileDisplay() {
  const file = questions[currentQuestion].file;
  $('#file-info').classList.toggle('d-none', !file);
  $('#upload-trigger').classList.toggle('d-none', !!file);
  if (file) $('#file-name').textContent = file.name;
  else $('#file-name').textContent = '';
}
$('#upload-trigger').addEventListener('click', () => $('#answer-file').click());
$('#answer-file').addEventListener('change', event => {
  const file = event.target.files[0]; if (!file) return;
  const allowed = ['image/png','image/jpeg','application/pdf'];
  if (!allowed.includes(file.type)) { alert('فقط فایل PNG، JPG یا PDF قابل بارگذاری است.'); event.target.value=''; return; }
  if (file.size > 8*1024*1024) { alert('حجم فایل باید کمتر از ۸ مگابایت باشد.'); event.target.value=''; return; }
  questions[currentQuestion].file = file;
  updateQuestionState(); updateFileDisplay();
});
$('#remove-file').addEventListener('click', () => { questions[currentQuestion].file = null; $('#answer-file').value=''; updateFileDisplay(); updateQuestionState(); });
$('#bookmark-btn').addEventListener('click', () => { questions[currentQuestion].marked = !questions[currentQuestion].marked; renderQuestion(); });
$('#prev-btn').addEventListener('click', () => { if (currentQuestion>0) { saveVisibleAnswer(); currentQuestion--; renderQuestion(); window.scrollTo({top:0,behavior:'smooth'}); } });
$('#next-btn').addEventListener('click', () => { if (currentQuestion<questions.length-1) { saveVisibleAnswer(); currentQuestion++; renderQuestion(); window.scrollTo({top:0,behavior:'smooth'}); } });

function formatTime(seconds) { const m = Math.floor(seconds/60), s = seconds%60; return `${faNumber(String(m).padStart(2,'0'))}:${faNumber(String(s).padStart(2,'0'))}`; }
function readableTime(seconds) { const m=Math.floor(seconds/60), s=seconds%60; return `${faNumber(m)} دقیقه و ${faNumber(s)} ثانیه`; }
function startTimer() {
  clearInterval(timerInterval);
  const update = () => {
    $('#timer').textContent = formatTime(remainingSeconds);
    $('#modal-time').textContent = readableTime(remainingSeconds);
    if (remainingSeconds <= 0) { clearInterval(timerInterval); finishExam(); return; }
    remainingSeconds--;
  };
  update(); timerInterval = setInterval(update,1000);
}
function openFinishModal() {
  saveVisibleAnswer();
  const answered = questions.filter(isAnswered).length;
  $('#modal-answered').textContent = faNumber(answered);
  $('#modal-unanswered').textContent = faNumber(questions.length-answered);
  $('#modal-time').textContent = readableTime(remainingSeconds);
  finishModal.classList.remove('d-none');
}
$('#finish-open').addEventListener('click', openFinishModal);
$('#cancel-finish').addEventListener('click', () => finishModal.classList.add('d-none'));
$('#confirm-finish').addEventListener('click', finishExam);
function finishExam() {
  if (examFinished) return;
  saveVisibleAnswer(); examFinished = true; clearInterval(timerInterval); finishModal.classList.add('d-none');
  const answered = questions.filter(isAnswered).length;
  const marked = questions.filter(q=>q.marked).length;
  $('#result-name').textContent = `${currentUser.name} عزیز، پاسخ‌های آزمون شما ثبت شد.`;
  $('#result-answered').textContent = faNumber(answered);
  $('#result-unanswered').textContent = faNumber(questions.length-answered);
  $('#result-marked').textContent = faNumber(marked);
  examStage.classList.add('d-none'); resultStage.classList.remove('d-none');
  window.scrollTo({top:0,behavior:'smooth'});
}
$('#finish-modal').addEventListener('click', event => { if (event.target.classList.contains('modal-backdrop-custom')) finishModal.classList.add('d-none'); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !finishModal.classList.contains('d-none')) finishModal.classList.add('d-none'); });
