(() => {
  const pageNames = ['index.html','academic-consultation.html','smart-consultation.html','wallet.html','automatic-exam.html','take-exam.html','exam-result.html','simulated-exams.html'];
  const body = document.body;
  function navigateTo(file) {
    if (!pageNames.includes(file)) return;
    document.querySelectorAll('.spa-page').forEach(page => { page.hidden = page.dataset.pageId !== file; });
    body.classList.remove('exam-page','consult-page','wallet-page','simulated-page');
    if (file !== 'index.html') body.classList.add('exam-page');
    if (file === 'academic-consultation.html' || file === 'smart-consultation.html') body.classList.add('consult-page');
    if (file === 'wallet.html') body.classList.add('wallet-page');
    if (file === 'simulated-exams.html') { body.classList.remove('exam-page'); body.classList.add('simulated-page'); }
    document.querySelectorAll('.side-nav .nav-item[data-page]').forEach(link => {
      const pages = (link.dataset.page || '').split(',').map(x => x.trim());
      link.classList.toggle('active', pages.includes(file));
      if (pages.includes(file)) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
    });
    document.getElementById('sidebar')?.classList.remove('open');
    window.currentSpaPage = file;
    window.scrollTo({top:0,behavior:'instant'});
    if (file === 'index.html' && typeof window.initDashboard === 'function') window.initDashboard();
  }
  window.navigateTo = navigateTo;
  document.addEventListener('click', event => {
    const route = event.target.closest('[data-route]');
    if (route) { event.preventDefault(); navigateTo(route.dataset.route); }
    const fileLink = event.target.closest('a[href$=".html"]');
    if (fileLink) { const name = fileLink.getAttribute('href').split('/').pop(); if(pageNames.includes(name)){event.preventDefault();navigateTo(name);} }
  });
  document.getElementById('openMenu')?.addEventListener('click',()=>document.getElementById('sidebar')?.classList.add('open'));
  document.getElementById('closeMenu')?.addEventListener('click',()=>document.getElementById('sidebar')?.classList.remove('open'));
  document.getElementById('chatButton')?.addEventListener('click',()=>document.getElementById('chatPanel')?.classList.toggle('open'));
  document.getElementById('closeChat')?.addEventListener('click',()=>document.getElementById('chatPanel')?.classList.remove('open'));
  document.addEventListener('click', event => {
    const help = document.getElementById('helpDialog');
    if(event.target.closest('[data-open-help]') && help){help.hidden=false;body.classList.add('dialog-open');}
    if(event.target.closest('[data-close-help]') || event.target===help){if(help)help.hidden=true;body.classList.remove('dialog-open');}
    if(window.innerWidth<=640 && document.getElementById('sidebar')?.classList.contains('open') && !event.target.closest('#sidebar') && !event.target.closest('#openMenu')) document.getElementById('sidebar').classList.remove('open');
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const h=document.getElementById('helpDialog');if(h)h.hidden=true;body.classList.remove('dialog-open');document.getElementById('sidebar')?.classList.remove('open');}});
  navigateTo('index.html');
})();
window.initDashboard = window.initDashboard || (() => { if(window.dashboardInitialized)return; window.dashboardInitialized=true;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const toast = (message) => {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
};

// Mobile navigation
$('#openMenu')?.addEventListener('click', () => $('#sidebar')?.classList.add('open'));
$('#closeMenu')?.addEventListener('click', () => $('#sidebar')?.classList.remove('open'));
$$('.nav-item').forEach(link => link.addEventListener('click', () => {
  $$('.nav-item').forEach(item => item.classList.remove('active'));
  link.classList.add('active'); $('#sidebar').classList.remove('open');
}));

// Profile dropdown and notifications
$('#profileToggle')?.addEventListener('click', (event) => {
  if (event.target.closest('.profile-menu a')) return;
  const menu = $('#profileMenu'); menu.classList.toggle('open');
  $('.profile-name').setAttribute('aria-expanded', menu.classList.contains('open'));
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('#profileToggle')) $('#profileMenu').classList.remove('open');
});
$('#notificationButton')?.addEventListener('click', () => toast('در حال حاضر اعلان خوانده‌نشده‌ای ندارید.'));

// Select a wallet amount
let selectedAmount = 100000;
$$('.amount-options button').forEach(button => button.addEventListener('click', () => {
  $$('.amount-options button').forEach(item => item.classList.remove('selected'));
  button.classList.add('selected'); selectedAmount = Number(button.dataset.amount);
}));

const faNumber = number => new Intl.NumberFormat('fa-IR').format(number);
$('#payButton')?.addEventListener('click', () => {
  const gateway = $('#gatewaySelect').value;
  toast(`درخواست پرداخت ${faNumber(selectedAmount)} تومان با ${gateway} آماده است. اتصال درگاه نیازمند اطلاعات پذیرنده است.`);
});
$('#smartStart')?.addEventListener('click', () => window.navigateTo('automatic-exam.html'));

// Chat widget
$('#chatButton')?.addEventListener('click', () => $('#chatPanel').classList.toggle('open'));
$('#closeChat')?.addEventListener('click', () => $('#chatPanel').classList.remove('open'));
function sendMessage() {
  const input = $('#chatMessage'); const value = input.value.trim();
  if (!value) { toast('ابتدا پیام خود را بنویسید.'); return; }
  $('#chatReply').textContent = `پیام شما ثبت شد: «${value}» — برای پاسخ آنلاین باید سامانه پشتیبانی متصل شود.`;
  input.value = '';
}
$('#sendChat')?.addEventListener('click', sendMessage);
$('#chatMessage')?.addEventListener('keydown', event => { if (event.key === 'Enter') sendMessage(); });

// Keep in-page quick links usable while making placeholder destinations clear.
$$('.quick-card').forEach(card => card.addEventListener('click', event => {
  const target = card.getAttribute('href');
  // Real page links (for example automatic-exam.html) should navigate normally.
  if (target && target.startsWith('#') && !document.querySelector(target)) {
    event.preventDefault();
    toast('این بخش هنوز به سامانه متصل نشده است.');
  }
}));

});
if (window.currentSpaPage === 'index.html') window.initDashboard();
(() => {
const $=s=>document.querySelector(s);
const toast=message=>{const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(window._toast);window._toast=setTimeout(()=>el.classList.remove('show'),2600)};
$('#openMenu')?.addEventListener('click',()=>$('#sidebar')?.classList.add('open'));
$('#closeMenu')?.addEventListener('click',()=>$('#sidebar')?.classList.remove('open'));
$('#notificationButton')?.addEventListener('click',()=>toast('در حال حاضر اعلان جدیدی ندارید.'));
$('#chatButton')?.addEventListener('click',()=>$('#chatPanel')?.classList.toggle('open'));
$('#closeChat')?.addEventListener('click',()=>$('#chatPanel')?.classList.remove('open'));
function chatSend(){const input=$('#chatMessage');if(!input)return;const value=input.value.trim();if(!value){toast('ابتدا پیام خود را بنویسید.');return;}$('#chatReply').textContent=`پیام شما ثبت شد: «${value}»؛ برای پاسخ آنلاین باید سامانه پشتیبانی متصل شود.`;input.value='';}
$('#sendChat')?.addEventListener('click',chatSend);
$('#chatMessage')?.addEventListener('keydown',e=>{if(e.key==='Enter')chatSend();});
$('#printAcademic')?.addEventListener('click',()=>window.print());
$('#printSmart')?.addEventListener('click',()=>window.print());
['fieldChoice','levelChoice','interestChoice','skillChoice','goalChoice'].forEach(id=>$('#'+id)?.addEventListener('change',()=>{
 const goal=$('#goalChoice').value;
 const interest=$('#interestChoice').value;
 const suggestion=goal.includes('مهندسی')||interest.includes('فناوری')?'مهندسی و فناوری':goal.includes('پزشکی')||interest.includes('زیست')?'علوم پزشکی و زیستی':goal.includes('هنر')||interest.includes('هنر')?'هنر و طراحی':goal;
 $('#academicRecommendation').textContent=suggestion;
 $('#reportLevel').textContent=$('#levelChoice').value;
}));
document.querySelectorAll('[data-study]').forEach(btn=>btn.addEventListener('click',()=>{
 const topic=btn.dataset.study;
 sessionStorage.setItem('studyTopic',topic);
 toast(`مسیر مطالعه «${topic}» انتخاب شد. برای شروع محتوای درس باید به سامانه آموزشی متصل شود.`);
}));

})();
(() => {
const $ = s => document.querySelector(s);
const toast = message => { const el=$('#toast'); if(!el)return; el.textContent=message;el.classList.add('show');clearTimeout(window._toast);window._toast=setTimeout(()=>el.classList.remove('show'),2500); };
$('#openMenu')?.addEventListener('click',()=>$('#sidebar')?.classList.add('open'));
$('#closeMenu')?.addEventListener('click',()=>$('#sidebar')?.classList.remove('open'));
$('#notificationButton')?.addEventListener('click',()=>toast('در حال حاضر اعلان جدیدی ندارید.'));
$('#chatButton')?.addEventListener('click',()=>$('#chatPanel')?.classList.toggle('open'));
$('#closeChat')?.addEventListener('click',()=>$('#chatPanel')?.classList.remove('open'));

$('#createExam')?.addEventListener('click',()=>{
 const config={grade:$('#grade').value,subject:$('#subject').value,topic:$('#topic').value,difficulty:$('#difficulty').value,duration:$('#duration').value};
 sessionStorage.setItem('examConfig',JSON.stringify(config));
 window.navigateTo('take-exam.html');
});

// Demo question set: replaceable with questions delivered by the backend.
const questions=[
 {q:'کدام گزینه به معنی «دانش» است؟',a:['مهارت','آگاهی','تجربه','اعتماد'],correct:1},
 {q:'عدد بعد از ۷ کدام است؟',a:['۶','۸','۷','۹'],correct:1},
 {q:'حاصل ۵ + ۳ × ۲ کدام است؟',a:['۱۶','۱۱','۱۳','۱۰'],correct:1},
 {q:'کدام یک عدد زوج است؟',a:['۷','۹','۱۲','۱۵'],correct:2},
 {q:'محیط مربع با ضلع ۴ چند است؟',a:['۸','۱۲','۱۶','۲۰'],correct:2},
 ...Array.from({length:15},(_,i)=>({q:`سؤال تمرینی شماره ${i+6}: حاصل ${i+2} + ${i+3} کدام است؟`,a:[String(i+4),String(i+5),String(i+6),String(i+7)],correct:2}))
];
let current=0, answers={}, marked=new Set(), seconds=1200, timerId=null;
const fa=n=>new Intl.NumberFormat('fa-IR').format(n);
function renderExam(){
 const q=questions[current];$('#questionPrompt').textContent=q.q;
 $('#questionCount').textContent=`سؤال ${fa(current+1)} از ${fa(questions.length)}`;
 $('#progressFill').style.width=((current+1)/questions.length*100)+'%';
 $('#examOptions').innerHTML=q.a.map((a,i)=>`<button class="exam-option ${answers[current]===i?'selected':''}" data-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${a}<i class="radio-dot"></i></button>`).join('');
 document.querySelectorAll('[data-answer]').forEach(btn=>btn.addEventListener('click',()=>{answers[current]=Number(btn.dataset.answer);renderExam();}));
 $('#questionNumbers').innerHTML=questions.map((_,i)=>`<button class="${i===current?'current ':''}${answers[i]!==undefined?'answered':''}" data-go="${i}">${fa(i+1)}</button>`).join('');
 document.querySelectorAll('[data-go]').forEach(btn=>btn.addEventListener('click',()=>{current=Number(btn.dataset.go);renderExam();}));
 $('#bookmarkQuestion').textContent=marked.has(current)?'★ علامت‌گذاری شد':'♧ علامت‌گذاری';
}
function finishExam(){
 const payload={answers,marked:[...marked],questions,elapsed:1200-seconds};
 sessionStorage.setItem('examResult',JSON.stringify(payload));window.navigateTo('exam-result.html');
}
if($('#examOptions')){
 renderExam();
 const updateTimer=()=>{if(seconds<=0){clearInterval(timerId);finishExam();return;}seconds--;$('#timer').textContent=`${fa(Math.floor(seconds/60)).padStart(2,'۰')}:${fa(seconds%60).padStart(2,'۰')}`;};
 timerId=setInterval(updateTimer,1000);
 $('#previousQuestion').addEventListener('click',()=>{if(current>0){current--;renderExam();}});
 $('#nextQuestion').addEventListener('click',()=>{if(current<questions.length-1){current++;renderExam();}else if(confirm('آزمون را ثبت و تمام می‌کنی؟'))finishExam();});
 $('#bookmarkQuestion').addEventListener('click',()=>{marked.has(current)?marked.delete(current):marked.add(current);renderExam();});
}
const demoReview=[
 {q:'حاصل عبارت ۲−۳×۲ چقدر است؟',a:['۴','۳','۲','۵'],chosen:1,correct:2},
 {q:'عدد بعد از ۷ کدام است؟',a:['۶','۸','۷','۹'],chosen:1,correct:1},
 {q:'حاصل ۵ + ۳ × ۲ کدام است؟',a:['۱۶','۱۱','۱۳','۱۰'],chosen:0,correct:1},
 {q:'کدام یک عدد زوج است؟',a:['۷','۹','۱۲','۱۵'],chosen:2,correct:2}
];
function renderReview(filter='all'){
 const stored=JSON.parse(sessionStorage.getItem('examResult')||'null');
 const data=stored?stored.questions.map((q,i)=>({...q,chosen:stored.answers[i],marked:(stored.marked||[]).includes(i)})):demoReview.map((q,i)=>({...q,marked:i===0}));
 const list=data.filter(q=>filter==='all'||(filter==='correct'&&q.chosen===q.correct)||(filter==='wrong'&&q.chosen!==undefined&&q.chosen!==q.correct)||(filter==='marked'&&q.marked));
 $('#reviewList').innerHTML=list.length?list.map((q)=>{const ok=q.chosen===q.correct;return `<article class="review-question"><div class="review-status"><span class="pill ${ok?'ok':'bad'}">${ok?'✓ پاسخ صحیح':'✕ پاسخ نادرست'}</span><span class="pill answer">پاسخ شما: ${q.chosen===undefined?'بدون پاسخ':String.fromCharCode(65+q.chosen)}</span></div><div class="review-body"><h3>${q.q}</h3><div class="review-options">${q.a.map((a,i)=>`<div class="review-option ${i===q.correct?'correct':''} ${q.chosen===i&&!ok?'chosen-wrong':''}">${String.fromCharCode(65+i)} . ${a}${i===q.correct?' ✓':''}</div>`).join('')}</div></div></article>`}).join(''):'<p style="text-align:center;padding:25px;color:#718096">موردی در این فیلتر وجود ندارد.</p>';
}
if($('#reviewList')){
 renderReview();
 document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderReview(btn.dataset.filter);}));
}

})();
(() => {
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const toast = (message) => {
  const el = $('#toast'); if (!el) return;
  el.textContent = message; el.classList.add('show');
  clearTimeout(window.simToastTimer); window.simToastTimer = setTimeout(() => el.classList.remove('show'), 2600);
};
$('#openMenu')?.addEventListener('click', () => $('#sidebar')?.classList.add('open'));
$('#closeMenu')?.addEventListener('click', () => $('#sidebar')?.classList.remove('open'));
$$('.nav-item').forEach(a => a.addEventListener('click', () => $('#sidebar')?.classList.remove('open')));
$('#notificationButton')?.addEventListener('click', () => toast('در حال حاضر اعلان خوانده‌نشده‌ای ندارید.'));
$('#profileToggle')?.addEventListener('click', e => {
  if (e.target.closest('.profile-menu a')) return;
  const menu = $('#profileMenu'); menu?.classList.toggle('open');
  $('.profile-name')?.setAttribute('aria-expanded', String(menu?.classList.contains('open')));
});
document.addEventListener('click', e => { if (!e.target.closest('#profileToggle')) $('#profileMenu')?.classList.remove('open'); });
$('#chatButton')?.addEventListener('click', () => $('#chatPanel')?.classList.toggle('open'));
$('#closeChat')?.addEventListener('click', () => $('#chatPanel')?.classList.remove('open'));
function sendChat() {
  const input = $('#chatMessage'); const value = input?.value.trim();
  if (!value) return toast('ابتدا پیام خود را بنویسید.');
  $('#chatReply').textContent = `پیام شما ثبت شد: «${value}»؛ برای پاسخ آنلاین باید سامانه پشتیبانی متصل شود.`; input.value = '';
}
$('#sendChat')?.addEventListener('click', sendChat);
$('#chatMessage')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });

const filterIds = ['simGrade', 'simTrack', 'simSubject', 'simTerm'];
function filterExams() {
  const values = filterIds.map(id => $('#' + id).value);
  let visible = 0;
  $$('#simExamRows tr').forEach(row => {
    const keys = ['grade', 'track', 'subject', 'term'];
    const match = keys.every((key, i) => values[i] === 'all' || row.dataset[key] === values[i]);
    row.hidden = !match; if (match) visible++;
  });
  $('#simEmpty').hidden = visible > 0;
  $('.sim-table thead').hidden = visible === 0;
}
filterIds.forEach(id => $('#' + id)?.addEventListener('change', filterExams));

const examContent = {
  questions: {
    title: 'آزمون شبه‌نهایی جامع ریاضی نهم', subtitle: 'برگه سؤالات | زمان پیشنهادی: ۹۰ دقیقه',
    body: '<ol><li>حاصل عبارت جبری زیر را ساده کنید: ۳x + ۲x − ۴</li><li>معادله ۲x + ۵ = ۱۷ را حل کنید.</li><li>اگر مساحت مربعی ۶۴ سانتی‌متر مربع باشد، طول ضلع آن را بیابید.</li><li>نسبت دو عدد ۳ به ۵ و مجموع آن‌ها ۴۰ است. دو عدد را پیدا کنید.</li><li>میانگین داده‌های ۴، ۶، ۸، ۱۰ و ۱۲ را محاسبه کنید.</li></ol><p class="sim-print-note">پاسخ هر سؤال را در فضای مشخص‌شده در برگه خود بنویسید.</p>'
  },
  answers: {
    title: 'پاسخ‌نامه تشریحی آزمون شبه‌نهایی ریاضی نهم', subtitle: 'پاسخ‌های نمونه برای تمرین و مرور',
    body: '<ol><li>جمله‌های هم‌نوع را جمع می‌کنیم: ۳x + ۲x − ۴ = <strong>۵x − ۴</strong>.</li><li>با کم‌کردن ۵ از دو طرف، ۲x = ۱۲ و در نتیجه <strong>x = ۶</strong>.</li><li>مساحت مربع برابر ضلع به توان دو است؛ بنابراین ضلع برابر ریشهٔ ۶۴ یعنی <strong>۸ سانتی‌متر</strong> است.</li><li>مجموع قسمت‌ها ۸ است؛ هر قسمت ۵ است. دو عدد <strong>۱۵ و ۲۵</strong> هستند.</li><li>مجموع داده‌ها ۴۰ و تعدادشان ۵ است؛ میانگین برابر <strong>۸</strong> است.</li></ol><p class="sim-print-note">این پاسخ‌نامه محتوای نمونه دارد و هنوز از بانک رسمی سؤالات دریافت نمی‌شود.</p>'
  }
};
$$('[data-print]').forEach(button => button.addEventListener('click', () => {
  const type = button.dataset.print; const content = examContent[type];
  $('#simPrintSheet').innerHTML = `<div class="sim-print-brand">آزمون‌ساز آنلاین</div><h1>${content.title}</h1><p class="sim-print-subtitle">${content.subtitle}</p><hr>${content.body}<div class="sim-print-footer">نام و نام خانوادگی: ....................................　　کلاس: ................　　تاریخ: ................</div>`;
  document.body.classList.add('sim-printing');
  window.print();
}));
window.addEventListener('afterprint', () => document.body.classList.remove('sim-printing'));

})();
(() => {
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const toast = (message) => {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
};
const fa = (n) => new Intl.NumberFormat("fa-IR").format(n);
const en = (s) => String(s).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
let selectedAmount = 50000;

$("#openMenu")?.addEventListener("click", () => $("#sidebar")?.classList.add("open"));
$("#closeMenu")?.addEventListener("click", () => $("#sidebar")?.classList.remove("open"));
$$(".nav-item").forEach(a => a.addEventListener("click", () => $("#sidebar")?.classList.remove("open")));
$("#profileToggle")?.addEventListener("click", (e) => {
  if (e.target.closest(".profile-menu a")) return;
  const menu = $("#profileMenu");
  menu.classList.toggle("open");
  $(".profile-name")?.setAttribute("aria-expanded", String(menu.classList.contains("open")));
});
document.addEventListener("click", e => {
  if (!e.target.closest("#profileToggle")) $("#profileMenu")?.classList.remove("open");
});
$("#notificationButton")?.addEventListener("click", () => toast("در حال حاضر اعلان خوانده‌نشده‌ای ندارید."));

$$(".amount-choice").forEach(btn => btn.addEventListener("click", () => {
  $$(".amount-choice").forEach(x => x.classList.remove("selected"));
  btn.classList.add("selected");
  selectedAmount = Number(btn.dataset.amount);
  $("#customAmount").value = "";
}));
$("#customAmount").addEventListener("input", () => {
  $$(".amount-choice").forEach(x => x.classList.remove("selected"));
  selectedAmount = Number(en($("#customAmount").value).replace(/[^\d]/g, "")) || 0;
});
$$('input[name="gateway"]').forEach(radio => radio.addEventListener("change", () => {
  $$(".gateway-card").forEach(card => card.classList.toggle("selected", card.contains(radio) && radio.checked));
}));
$("#walletPayButton").addEventListener("click", () => {
  if (!Number.isFinite(selectedAmount) || selectedAmount < 1000) {
    toast("لطفاً مبلغی معتبر و حداقل ۱,۰۰۰ تومان وارد کنید.");
    $("#customAmount").focus();
    return;
  }
  const gateway = $('input[name="gateway"]:checked')?.value || "درگاه پرداخت";
  toast(`درخواست ${fa(selectedAmount)} تومان از طریق ${gateway} آماده است؛ اتصال واقعی درگاه هنوز انجام نشده است.`);
});
$("#chatButton")?.addEventListener("click", () => $("#chatPanel")?.classList.toggle("open"));
$("#closeChat")?.addEventListener("click", () => $("#chatPanel")?.classList.remove("open"));
function sendMessage() {
  const input = $("#chatMessage");
  const value = input.value.trim();
  if (!value) return toast("ابتدا پیام خود را بنویسید.");
  $("#chatReply").textContent = `پیام شما ثبت شد: «${value}» — برای پاسخ آنلاین باید سامانه پشتیبانی متصل شود.`;
  input.value = "";
}
$("#sendChat")?.addEventListener("click", sendMessage);
$("#chatMessage")?.addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(); });

})();
