const $ = id => document.getElementById(id);

/* ---------- رابط دوزبانه‌ی فارسی / انگلیسی ---------- */
const ENGLISH = {
  'مدل تشخیص احساسات':'Emotion recognition model','منو':'Menu','انتخاب مدل':'Choose a model','مدل تشخیص حال از روی چهره':'Facial emotion detection model',
  'مدل تشخیص حال از صدا':'Voice emotion detection model','مدل تشخیص حال از روی چهره با وبکم':'Webcam facial emotion detection',
  'بازگشت به صفحه اصلی':'Back to home','سامانه هوشمند تحلیل احساسات':'Intelligent Emotion Analysis System',
  'به مدل تشخیص احساسات':'Welcome to the','خوش آمدید':'emotion recognition model',
  'برای شروع، از منوی سمت راست یکی از مدل‌ها را انتخاب کنید.':'To get started, choose a model from the menu.',
  'تصویر خود را انتخاب کنید':'Choose an image','فرمت‌های JPG، PNG و WEBP':'JPG, PNG and WEBP formats',
  'برای انتخاب عکس کلیک کنید':'Click to choose an image','یا تصویر را اینجا رها کنید':'Or drop your image here',
  'آپلود عکس':'Upload image','تصویر برای تحلیل به سرور محلی مدل ارسال می‌شود.':'Your image is sent to the local model server for analysis.',
  'آماده‌ی تحلیل':'Ready to analyze','منتظر تصویر شما هستیم':'Waiting for your image','پس از انتخاب عکس، تحلیل احساسات در این بخش نمایش داده می‌شود.':'Emotion analysis will appear here after you select an image.',
  'در حال تشخیص حال از روی عکس':'Detecting emotion from image','در حال تشخیص حال از روی صدا':'Detecting emotion from audio',
  'در حال آماده‌سازی تصویر برای مدل...':'Preparing image for the model...','در حال آماده‌سازی صدا برای مدل...':'Preparing audio for the model...',
  'تحلیل انجام نشد':'Analysis failed','تشخیص حال از روی چهره با وبکم':'Webcam facial emotion detection',
  'تصویر وبکم اینجا نمایش داده می‌شود':'Webcam preview will appear here','تشخیص حال':'Detect emotion',
  'حال لحظه‌ای شما':'Your current emotion','نتیجه‌ی تحلیل':'Analysis result','گزارش احساسات':'Emotion report',
  'تحلیل کامل شد':'Analysis complete','تصویر ارسال‌شده':'Submitted image','صدای ارسال‌شده':'Submitted audio',
  'احساس غالب':'Dominant emotion','بیشترین امتیاز مدل':'Highest model score','احتمال سایر احساسات':'Other emotion probabilities',
  'این خروجی تخمین مدل است و لزوماً بیانگر احساس واقعی فرد نیست.':'This is a model estimate and may not reflect the person’s actual feelings.',
  'تحلیل عکس دیگری':'Analyze another image','تحلیل صدای دیگری':'Analyze another audio file',
  'سامانه هوشمند تحلیل چهره':'Intelligent facial emotion analysis','سامانه هوشمند تحلیل صدا':'Intelligent voice emotion analysis',
  'یک عکس از چهره بارگذاری کنید تا مدل، احساسات قابل تشخیص را برآورد کند.':'Upload a face photo so the model can estimate detectable emotions.',
  'صدای مورد نظر را انتخاب کنید':'Choose an audio file','فقط فرمت wav':'WAV format only',
  'صدا برای تحلیل به سرور محلی مدل ارسال می‌شود.':'Your audio is sent to the local model server for analysis.',
  'منتظر صدای شما هستیم':'Waiting for your audio','یک فایل صوتی بارگذاری کنید تا مدل، احساسات قابل تشخیص را برآورد کند.':'Upload an audio file so the model can estimate detectable emotions.',
  'دکمه‌ی «تشخیص حال» را بزنید تا وبکم روشن شود و حال شما به‌صورت زنده تشخیص داده شود.':'Press “Detect emotion” to turn on the webcam and detect emotion live.',
  'در حال تشخیص حال از روی عکس':'Detecting emotion from image','در حال ارسال تصویر...':'Sending image...','مدل در حال تحلیل چهره است...':'The model is analyzing the face...',
  'در حال ارسال صدا...':'Sending audio...','مدل در حال تحلیل صدا است...':'The model is analyzing the audio...',
  'لطفاً یک فایل تصویری معتبر انتخاب کنید.':'Please choose a valid image file.','لطفاً فقط یک فایل صوتی با فرمت wav انتخاب کنید.':'Please choose a WAV audio file.',
  'بستن منو':'Close menu','باز کردن منو':'Open menu','اتمام تشخیص':'Stop detection','در حال تشخیص...':'Detecting...',
  'چهره‌ای دیده نشد':'No face detected','ارتباط با سرور برقرار نشد':'Could not connect to the server',
  'دسترسی به وبکم ممکن نشد. اجازه‌ی دوربین را در مرورگر بدهید و مطمئن شوید وبکم توسط برنامه‌ی دیگری استفاده نمی‌شود.':'Could not access the webcam. Allow camera access in your browser and make sure another app is not using it.',
  'ارتباط با مدل برقرار نشد.':'Could not connect to the model.','تحلیل با موفقیت به پایان رسید.':'Analysis completed successfully.',
  'خطایی هنگام تحلیل رخ داد. مطمئن شوید سرور پایتون اجرا شده است.':'An error occurred during analysis. Make sure the Python server is running.',
  'مدل پاسخی برنگرداند.':'The model returned no result.','در حال دریافت نتیجه از مدل...':'Receiving the model result...',
  'عصبانی':'Angry','خوشحال':'Happy','خنثی':'Neutral','غمگین':'Sad','متعجب':'Surprised','ترسیده':'Fearful'
};
const EN_NAMES = {angry:'Angry',happy:'Happy',neutral:'Neutral',sad:'Sad',surprise:'Surprised',fear:'Fearful'};
let currentLanguage = 'fa';
function tr(value) { return currentLanguage === 'en' ? (ENGLISH[value] || value) : value; }
function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (!node.__faOriginal) node.__faOriginal = node.nodeValue;
    const original=node.__faOriginal; const trimmed=original.trim();
    if (!trimmed) return;
    const translated=tr(trimmed);
    node.nodeValue=original.replace(trimmed, translated);
  });
  document.querySelectorAll('[aria-label]').forEach(el => {
    if (!el.dataset.faAria) el.dataset.faAria=el.getAttribute('aria-label');
    el.setAttribute('aria-label', tr(el.dataset.faAria));
  });
  document.querySelectorAll('[alt]').forEach(el => {
    if (!el.dataset.faAlt) el.dataset.faAlt=el.getAttribute('alt');
    el.setAttribute('alt', tr(el.dataset.faAlt));
  });
  const button=document.getElementById('languageToggle');
  if (button) { button.textContent=currentLanguage==='fa'?'EN':'FA'; button.setAttribute('aria-label', currentLanguage==='fa'?'Switch language to English':'تغییر زبان به فارسی'); }
  document.querySelectorAll('[data-i18n]').forEach(el => { if (el.dataset.faOriginalText) el.textContent=tr(el.dataset.faOriginalText); });
  const pageTitle='Cinemood | تشخیص احساسات'; document.title=currentLanguage==='en'?'Cinemood | Emotion Recognition':pageTitle;
  document.documentElement.lang=currentLanguage;
  document.documentElement.dir=currentLanguage==='fa'?'rtl':'ltr';
  document.body.dir=currentLanguage==='fa'?'rtl':'ltr';
  document.documentElement.dataset.language=currentLanguage;
}
function setLanguage(language) {
  currentLanguage=language==='en'?'en':'fa';
  translatePage();
  try { localStorage.setItem('cinemood-language',currentLanguage); } catch(e) {}
}

const input = $('imageInput');
const uploadButton = $('uploadButton');
const dropZone = $('dropZone');
const fileInfo = $('fileInfo');
const fileName = $('fileName');
const idleState = $('idleState');
const loadingState = $('loadingState');            // لودینگ پیکسلی (مخصوص چهره)
const voiceLoadingState = $('voiceLoadingState');  // لودینگ موجی (مخصوص صدا)
const errorState = $('errorState');
const errorText = $('errorText');
const results = $('results');
const pixelFill = $('pixelFill');
const progressValue = $('progressValue');
const loadingCaption = $('loadingCaption');
const previewImage = $('previewImage');
const previewAudio = $('previewAudio');
const modelMenu = $('modelMenu');
const modelTrigger = $('modelTrigger');
const menuToggle = $('menuToggle');
const sidebar = $('sidebar');
const sidebarBackdrop = $('sidebarBackdrop');

let selectedFile = null;
let previewUrl = null;
let runId = 0;               // برای نادیده گرفتن پاسخ تحلیل‌های قدیمی هنگام عوض شدن مدل
let currentMode = 'home';    // home | face | voice

const faNames = {angry:'عصبانی', happy:'خوشحال', neutral:'خنثی', sad:'غمگین', surprise:'متعجب', fear:'ترسیده'};
/* ---------- آیکن چهره‌ی متحرک: مطابق تصویر مرجع (دایره + چشم + دهان/ابرو) ---------- */
const DOT = (x, y) => `<path d="M${x} ${y}h.01" stroke-width="2.4"/>`;   // چشم نقطه‌ای
const FACES = {
  // شاد: لبخند
  happy:    DOT(9, 9) + DOT(15, 9) + '<path d="M8 14s1.5 2 4 2 4-2 4-2"/>',
  // خنثی: خط صاف
  neutral:  DOT(9, 9) + DOT(15, 9) + '<path d="M8 15h8"/>',
  // غمگین: لبخند برعکس
  sad:      DOT(9, 9) + DOT(15, 9) + '<path d="M16 16s-1.5-2-4-2-4 2-4 2"/>',
  // عصبانی: ابروهای اریب + چشم + اخم
  angry:    '<path d="M7.5 8 10 9"/><path d="M14 9l2.5-1"/>' + DOT(9, 11) + DOT(15, 11) + '<path d="M16 16s-1.5-2-4-2-4 2-4 2"/>',
  // متعجب: چشم‌های حلقه‌ای + دهان باز بیضی
  surprise: '<circle cx="9" cy="9" r="1.15"/><circle cx="15" cy="9" r="1.15"/><ellipse cx="12" cy="15.4" rx="1.7" ry="2.6"/>',
  fear:     DOT(9, 9) + DOT(15, 9) + '<path d="M8 15.5q1.3-1.8 2.7 0t2.7 0 2.6 0"/>',
  idle:     DOT(9, 9) + DOT(15, 9) + '<path d="M8 15h8"/>'
};
function faceIcon(label) {
  const key = FACES[label] ? label : 'idle';
  return `<svg class="face-icon mood-${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
    `<circle cx="12" cy="12" r="10"/>${FACES[key]}</svg>`;
}

// آیکن فقط وقتی حالت عوض شود دوباره ساخته می‌شود (تا در وبکم هر ثانیه انیمیشن تکرار نشود)
function setFace(el, label) {
  const key = label || 'idle';
  if (el.dataset.face === key) return;
  el.dataset.face = key;
  el.innerHTML = faceIcon(label);
}

/* ---------- تم رنگی صفحه بر اساس حالت (رنگ‌ها در style.css تعریف شده‌اند) ---------- */
const THEMED = ['angry', 'happy', 'neutral', 'sad', 'surprise'];
function setTheme(label) {
  const root = document.documentElement;
  if (THEMED.includes(label)) root.dataset.mood = label; else delete root.dataset.mood;
}

/* ---------- تنظیمات هر مدل ---------- */
const HOME_TEXTS = {
  eyebrow: 'سامانه هوشمند تحلیل احساسات',
  subtitle: 'برای شروع، از منوی سمت راست یکی از مدل‌ها را انتخاب کنید.',
  titlePre: 'به مدل تشخیص احساسات',
  titlePost: 'خوش آمدید'
};
const MODES = {
  home: { prepare: '', accept: '', texts: HOME_TEXTS },
  face: {
    endpoint: '/api/predict',
    accept: 'image/png,image/jpeg,image/webp',
    isValid: f => f.type.startsWith('image/'),
    invalidMsg: 'لطفاً یک فایل تصویری معتبر انتخاب کنید.',
    prepare: 'در حال آماده‌سازی تصویر برای مدل...',
    sending: 'در حال ارسال تصویر...',
    analyzing: 'مدل در حال تحلیل چهره است...',
    texts: {
      titlePre: 'مدل تشخیص احساسات',
      titlePost: '',
      eyebrow: 'سامانه هوشمند تحلیل چهره',
      subtitle: 'یک عکس از چهره بارگذاری کنید تا مدل، احساسات قابل تشخیص را برآورد کند.',
      panelTitle: 'تصویر خود را انتخاب کنید',
      panelHint: 'فرمت‌های JPG، PNG و WEBP',
      dropTitle: 'برای انتخاب عکس کلیک کنید',
      dropHint: 'یا تصویر را اینجا رها کنید',
      uploadBtn: 'آپلود عکس',
      privacy: 'تصویر برای تحلیل به سرور محلی مدل ارسال می‌شود.',
      idleTitle: 'منتظر تصویر شما هستیم',
      idleText: 'پس از انتخاب عکس، تحلیل احساسات در این بخش نمایش داده می‌شود.',
      loadingTitle: 'در حال تشخیص حال از روی عکس',
      sentLabel: 'تصویر ارسال‌شده',
      resetBtn: 'تحلیل عکس دیگری'
    }
  },
  webcam: {
    prepare: '',
    accept: '',
    texts: {
      titlePre: 'مدل تشخیص احساسات',
      titlePost: '',
      eyebrow: 'سامانه هوشمند تحلیل چهره با وبکم',
      subtitle: 'دکمه‌ی «تشخیص حال» را بزنید تا وبکم روشن شود و حال شما به‌صورت زنده تشخیص داده شود.'
    }
  },
  voice: {
    endpoint: '/api/predict-voice',
    accept: 'audio/wav,audio/x-wav,.wav',
    isValid: f => /\.wav$/i.test(f.name),
    invalidMsg: 'لطفاً فقط یک فایل صوتی با فرمت wav انتخاب کنید.',
    prepare: 'در حال آماده‌سازی صدا برای مدل...',
    sending: 'در حال ارسال صدا...',
    analyzing: 'مدل در حال تحلیل صدا است...',
    texts: {
      titlePre: 'مدل تشخیص احساسات',
      titlePost: '',
      eyebrow: 'سامانه هوشمند تحلیل صدا',
      subtitle: 'یک فایل صوتی بارگذاری کنید تا مدل، احساسات قابل تشخیص را برآورد کند.',
      panelTitle: 'صدای مورد نظر را انتخاب کنید',
      panelHint: 'فقط فرمت wav',
      dropTitle: 'برای انتخاب صدا کلیک کنید',
      dropHint: 'یا صدا را اینجا رها کنید',
      uploadBtn: 'آپلود صدا',
      privacy: 'صدا برای تحلیل به سرور محلی مدل ارسال می‌شود.',
      idleTitle: 'منتظر صدای شما هستیم',
      idleText: 'پس از انتخاب صدا، تحلیل احساسات در این بخش نمایش داده می‌شود.',
      loadingTitle: 'در حال تشخیص حال از روی صدا',
      sentLabel: 'صدای ارسال‌شده',
      resetBtn: 'تحلیل صدای دیگری'
    }
  }
};

/* ================= منوی همبرگری و ساید بار ================= */
function setDrawer(open) {
  document.body.classList.toggle('drawer-open', open);
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
  sidebar.setAttribute('aria-hidden', !open);
  if (!open) { modelMenu.classList.remove('open'); modelTrigger.setAttribute('aria-expanded', false); }
}
menuToggle.addEventListener('click', e => {
  e.stopPropagation();
  setDrawer(!document.body.classList.contains('drawer-open'));
});
sidebarBackdrop.addEventListener('click', () => setDrawer(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });

modelTrigger.addEventListener('click', e => {
  e.stopPropagation();
  const open = modelMenu.classList.toggle('open');
  modelTrigger.setAttribute('aria-expanded', open);
});
document.addEventListener('click', e => {
  if (!modelMenu.contains(e.target)) { modelMenu.classList.remove('open'); modelTrigger.setAttribute('aria-expanded', false); }
});
document.querySelectorAll('.flyout-item').forEach(btn => {
  btn.addEventListener('click', () => {
    setMode(btn.dataset.mode);
    setDrawer(false);
    btn.blur();
  });
});

$('homeButton').addEventListener('click', () => {
  setMode('home');
  setDrawer(false);
});

function resetState() {
  runId++;
  selectedFile = null; input.value = '';
  fileInfo.hidden = true; results.hidden = true; errorState.hidden = true; idleState.hidden = false;
  hideLoading();
  uploadButton.disabled = false;
  if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = null; }
  previewAudio.pause(); previewAudio.removeAttribute('src');
  waveShown = 0;
  setProgress(0, MODES[currentMode].prepare);
  setTheme(null);
  setFace($('moodIcon'), null);
}

function setMode(mode) {
  if (mode === currentMode || !MODES[mode]) return;
  stopWebcam();   // اگر وبکم روشن بود، با عوض شدن مدل خاموش شود
  const shell = document.querySelector('.page-shell');
  shell.classList.add('switching');
  currentMode = mode;
  document.body.dataset.mode = mode;
  const cfg = MODES[mode];
  document.querySelectorAll('.flyout-item').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const t = cfg.texts[el.dataset.i18n];
    if (t !== undefined) { el.dataset.faOriginalText=t; el.textContent=tr(t); }
  });
  if (cfg.accept) input.setAttribute('accept', cfg.accept);
  resetState();
  window.scrollTo({top:0});
  requestAnimationFrame(() => requestAnimationFrame(() => {
    shell.classList.remove('switching');
    shell.style.animation = 'none'; void shell.offsetWidth; shell.style.animation = '';
  }));
}

/* ================= انتخاب فایل ================= */
input.addEventListener('change', () => chooseFile(input.files[0]));
function chooseFile(file) {
  if (!file) return;
  if (!MODES[currentMode].isValid(file)) { input.value = ''; showError(MODES[currentMode].invalidMsg); return; }
  selectedFile = file;
  fileName.textContent = file.name;
  fileInfo.hidden = false;
  results.hidden = true;
  errorState.hidden = true;
  idleState.hidden = false;
  hideLoading();
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
}
dropZone.addEventListener('dragover', e => {e.preventDefault(); dropZone.classList.add('dragging');});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragging'));
dropZone.addEventListener('drop', e => {
  e.preventDefault(); dropZone.classList.remove('dragging');
  const file = e.dataTransfer.files[0];
  if (file) { chooseFile(file); }
});
uploadButton.addEventListener('click', analyze);

/* ================= لودینگ‌ها ================= */
function setProgress(n, caption) {
  // لودینگ پیکسلی (چهره)
  pixelFill.style.width = `${n}%`;
  progressValue.textContent = `${n}%`;
  document.querySelector('.pixel-loader').setAttribute('aria-valuenow', n);
  loadingCaption.textContent = tr(caption);
  // لودینگ موجی (صدا)
  waveTarget = n;
  $('waveValue').textContent = `${n}%`;
  $('waveCaption').textContent = caption;
  document.querySelector('.wave-loader').setAttribute('aria-valuenow', n);
}
function showLoading() {
  const voice = currentMode === 'voice';
  loadingState.hidden = voice;
  voiceLoadingState.hidden = !voice;
  if (voice) startWave();
}
function hideLoading() {
  loadingState.hidden = true;
  voiceLoadingState.hidden = true;
  stopWave();
}
function showError(message) {
  idleState.hidden = true; hideLoading(); errorState.hidden = false;
  errorText.textContent = tr(message);
}

/* ---------- لودینگ موجی: انگار صدا در حال ضبط شدن است ---------- */
const waveCanvas = $('waveCanvas');
const wctx = waveCanvas.getContext('2d');
let waveTarget = 0, waveShown = 0, waveRaf = null, waveT = 0, waveLast = 0, waveW = 0, waveH = 0;
// گرادیان لودینگ: از بنفش-آبی (چپ) تا فیروزه‌ای (راست) دقیقاً مثل نوار نمونه
const C_LEFT = [110, 107, 255], C_RIGHT = [40, 220, 231];
const colorAt = u => C_LEFT.map((v, i) => Math.round(v + (C_RIGHT[i] - v) * Math.max(0, Math.min(1, u))));
const rgb = (u, a) => { const c = colorAt(u); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };

function sizeWave() {
  const r = waveCanvas.getBoundingClientRect();
  if (!r.width) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  waveW = r.width; waveH = r.height;
  waveCanvas.width = Math.round(r.width * dpr);
  waveCanvas.height = Math.round(r.height * dpr);
  wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function startWave() {
  if (waveRaf) return;
  sizeWave();
  waveLast = performance.now();
  const loop = now => {
    waveT += (now - waveLast) / 1000; waveLast = now;
    drawWave();
    waveRaf = requestAnimationFrame(loop);
  };
  waveRaf = requestAnimationFrame(loop);
}
function stopWave() { if (waveRaf) cancelAnimationFrame(waveRaf); waveRaf = null; }
window.addEventListener('resize', () => { if (waveRaf) sizeWave(); });

function drawWave() {
  const W = waveW, H = waveH;
  if (!W) return;
  const ctx = wctx, t = waveT, cy = H / 2;
  ctx.clearRect(0, 0, W, H);

  // پر شدن نرم از چپ به راست تا مقدار واقعی پیشرفت
  waveShown += (waveTarget - waveShown) * 0.08;
  if (Math.abs(waveTarget - waveShown) < 0.05) waveShown = waveTarget;
  const EDGE = 22;
  const front = (waveShown / 100) * (W + 2 * EDGE) - EDGE;   // موقعیت لبه‌ی بخش پررنگ

  // نبض دامنه (مثل بلند و آرام شدن صدا هنگام ضبط)
  const pulse = 0.55 + 0.25 * Math.sin(t * 2.1) + 0.12 * Math.sin(t * 4.7 + 1) + 0.08 * Math.sin(t * 8.3 + 2);
  const c1 = 0.24 + 0.08 * Math.sin(t * 0.7);
  const c2 = 0.78 + 0.07 * Math.sin(t * 0.55 + 2);
  const NC = 13, STEP = 4;

  // خط مرکزی
  const g = ctx.createLinearGradient(0, 0, W, 0);
  for (let k = 0; k <= 20; k++) {
    const u = k / 20, a0 = Math.max(0, Math.min(1, (front + EDGE - u * W) / (2 * EDGE)));
    g.addColorStop(u, rgb(u, 0.2 + 0.75 * a0));
  }
  ctx.strokeStyle = g; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();

  // منحنی‌های نقطه‌چین (نسخه‌های مقیاس‌شده‌ی یک موج، با کمی پیچش فاز)
  const cols = [];
  for (let x = 0; x <= W; x += STEP) cols.push(rgb(x / W, 1));
  for (let i = 0; i < NC; i++) {
    const s = -0.32 + 1.32 * i / (NC - 1);
    const ph = i * 0.09;
    for (let x = 0; x <= W; x += STEP) {
      const u = x / W;
      const taper = Math.pow(Math.sin(Math.PI * u), 0.8);
      const b1 = Math.exp(-Math.pow((u - c1) / 0.17, 2));
      const b2 = Math.exp(-Math.pow((u - c2) / 0.15, 2));
      const shape = taper * pulse * (
        0.9 * b1 * Math.sin(u * 6 + t * 1.8 + ph) +
        0.9 * b2 * Math.sin(u * 7.5 - t * 1.5 - ph) +
        0.35 * Math.sin(u * 14 + t * 2.4 + ph * 3)
      );
      const y = cy - s * shape * H * 0.36;
      const a = Math.max(0, Math.min(1, (front + EDGE - x) / (2 * EDGE)));   // 1 = پررنگ
      ctx.fillStyle = cols[Math.round(x / STEP)];
      ctx.globalAlpha = 0.17 + 0.83 * a;
      const r = 0.9 + 0.55 * a;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // خط پیشرو (مثل نشانگر ضبط) و درخشش ملایم پشت آن
  if (front > 0 && front < W) {
    const uf = front / W;
    const glow = ctx.createLinearGradient(front - 34, 0, front, 0);
    glow.addColorStop(0, rgb(uf, 0));
    glow.addColorStop(1, rgb(uf, 0.18));
    ctx.fillStyle = glow; ctx.fillRect(front - 34, 0, 34, H);
    ctx.fillStyle = rgb(uf, 0.6); ctx.fillRect(front, 6, 1, H - 12);
  }
}

/* ================= تحلیل ================= */
async function analyze() {
  if (!selectedFile) { input.click(); return; }
  const cfg = MODES[currentMode];
  const myRun = ++runId;
  uploadButton.disabled = true;
  results.hidden = true; errorState.hidden = true; idleState.hidden = true;
  waveShown = 0;
  setProgress(0, cfg.prepare);
  showLoading();
  let progress = 0;
  const progressTimer = setInterval(() => {
    // تا زمان پاسخ مدل، نوار با سرعت آرام تا 92٪ پر می‌شود.
    if (progress < 92) {
      progress += progress < 45 ? 2 : progress < 75 ? 1 : 0.35;
      progress = Math.min(progress, 92);
      setProgress(Math.floor(progress), progress < 35 ? cfg.sending : progress < 70 ? cfg.analyzing : 'در حال دریافت نتیجه از مدل...');
    }
  }, 130);
  try {
    const body = new FormData();
    body.append(currentMode === 'voice' ? 'audio' : 'image', selectedFile);
    const response = await fetch(cfg.endpoint, {method:'POST', body});
    const data = await response.json().catch(() => ({}));
    if (myRun !== runId) return;               // کاربر وسط کار مدل را عوض کرده
    if (!response.ok) throw new Error(data.error || 'ارتباط با مدل برقرار نشد.');
    clearInterval(progressTimer);
    setProgress(100, 'تحلیل با موفقیت به پایان رسید.');
    await new Promise(resolve => setTimeout(resolve, 700));
    if (myRun !== runId) return;
    renderResults(data);
  } catch (err) {
    clearInterval(progressTimer);
    if (myRun !== runId) return;
    showError(err.message || 'خطایی هنگام تحلیل رخ داد. مطمئن شوید سرور پایتون اجرا شده است.');
  } finally {
    clearInterval(progressTimer);
    if (myRun === runId) uploadButton.disabled = false;
  }
}

function renderResults(data) {
  hideLoading();
  results.hidden = false;
  const isVoice = currentMode === 'voice';
  previewImage.hidden = isVoice;
  previewAudio.hidden = !isVoice;
  if (isVoice) { previewAudio.src = previewUrl; } else { previewImage.src = previewUrl; }
  const sorted = data.emotions || [];
  if (!sorted.length) { showError('مدل پاسخی برنگرداند.'); return; }
  const main = sorted[0];
  $('mainMood').textContent = currentLanguage==='en' ? (EN_NAMES[main.label] || main.label) : (main.label_fa || faNames[main.label] || main.label);
  $('mainPercent').textContent = `${Number(main.probability).toFixed(2)}٪`;
  setFace($('moodIcon'), main.label);
  setTheme(main.label);
  const faceMessage = $('faceMessage');
  faceMessage.hidden = !data.message;
  faceMessage.textContent = data.message || '';
  const list = $('emotionList');
  list.replaceChildren();
  sorted.forEach(item => {
    const row = document.createElement('div'); row.className = 'emotion-row';
    const name = document.createElement('span'); name.className = 'emotion-name'; name.textContent = currentLanguage==='en' ? (EN_NAMES[item.label] || item.label) : (item.label_fa || faNames[item.label] || item.label);
    const track = document.createElement('div'); track.className = 'emotion-track';
    const bar = document.createElement('div'); bar.className = 'emotion-bar'; bar.style.width = '0%'; track.appendChild(bar);
    const percent = document.createElement('span'); percent.className = 'emotion-percent'; percent.textContent = `${Number(item.probability).toFixed(2)}%`;
    row.append(name, track, percent); list.appendChild(row);
    requestAnimationFrame(() => { bar.style.width = `${Math.max(0, Math.min(100, item.probability))}%`; });
  });
  results.scrollIntoView({behavior:'smooth', block:'start'});
}

$('resetButton').addEventListener('click', () => {
  resetState();
  window.scrollTo({top:0, behavior:'smooth'});
});


/* ================= وبکم ================= */
const webcamVideo = $('webcamVideo');
const webcamFrame = $('webcamFrame');
const webcamPlaceholder = $('webcamPlaceholder');
const webcamButton = $('webcamButton');
const webcamButtonText = $('webcamButtonText');
const webcamIcon = $('webcamIcon');
const webcamMood = $('webcamMood');
const webcamPercent = $('webcamPercent');
const webcamError = $('webcamError');

let webcamStream = null;   // جریان تصویر وبکم (وقتی null است یعنی وبکم خاموش است)
let webcamTimer = null;    // تایمری که هر ثانیه یک عکس می‌فرستد
let webcamBusy = false;    // یعنی منتظر جواب مدل هستیم؛ عکس جدید نفرست
const captureCanvas = document.createElement('canvas');   // بوم نامرئی برای گرفتن عکس از ویدیو

webcamButton.addEventListener('click', () => {
  if (webcamStream) stopWebcam(); else startWebcam();
});

async function startWebcam() {
  webcamError.hidden = true;
  webcamButton.disabled = true;   // تا وقتی وبکم در حال روشن شدن است، دوباره کلیک نشود
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
  } catch (err) {
    webcamError.textContent = tr('دسترسی به وبکم ممکن نشد. اجازه‌ی دوربین را در مرورگر بدهید و مطمئن شوید وبکم توسط برنامه‌ی دیگری استفاده نمی‌شود.');
    webcamError.hidden = false;
    webcamButton.disabled = false;
    return;
  }
  // اگر کاربر وسط روشن شدن وبکم مدل را عوض کرده بود، وبکم را دوباره ببند
  if (currentMode !== 'webcam') {
    stream.getTracks().forEach(t => t.stop());
    webcamButton.disabled = false;
    return;
  }
  webcamStream = stream;
  webcamVideo.srcObject = stream;
  webcamFrame.classList.add('live');
  webcamPlaceholder.hidden = true;
  webcamButtonText.textContent = tr('اتمام تشخیص');
  webcamButton.classList.add('stop');
  webcamMood.textContent = tr('در حال تشخیص...');
  webcamPercent.textContent = '';
  setFace(webcamIcon, null);
  setTheme(null);
  webcamButton.disabled = false;
  webcamTimer = setInterval(sendWebcamFrame, 1000);   // هر ۱ ثانیه یک عکس
}

function stopWebcam() {
  clearInterval(webcamTimer);
  webcamTimer = null;
  if (webcamStream) {
    webcamStream.getTracks().forEach(t => t.stop());   // این خط وبکم را واقعاً خاموش می‌کند
    webcamStream = null;
  }
  webcamVideo.srcObject = null;
  webcamFrame.classList.remove('live');
  webcamPlaceholder.hidden = false;
  webcamButtonText.textContent = tr('تشخیص حال');
  webcamButton.classList.remove('stop');
  webcamMood.textContent = '—';      // کادر حال لحظه‌ای همیشه دیده می‌شود، فقط خالی می‌شود
  webcamPercent.textContent = '';
  setFace(webcamIcon, null);
  setTheme(null);
}

async function sendWebcamFrame() {
  if (webcamBusy || !webcamStream || !webcamVideo.videoWidth) return;
  webcamBusy = true;
  try {
    // گرفتن یک عکس از ویدیو
    captureCanvas.width = webcamVideo.videoWidth;
    captureCanvas.height = webcamVideo.videoHeight;
    captureCanvas.getContext('2d').drawImage(webcamVideo, 0, 0);
    const blob = await new Promise(resolve => captureCanvas.toBlob(resolve, 'image/jpeg', 0.8));

    // ارسال عکس به همان مسیری که حالت «عکس» استفاده می‌کند
    const body = new FormData();
    body.append('image', blob, 'frame.jpg');
    const response = await fetch('/api/predict', { method: 'POST', body });
    const data = await response.json().catch(() => ({}));
    if (!webcamStream) return;   // کاربر در این فاصله دکمه‌ی اتمام را زده

    if (!response.ok) {
      webcamMood.textContent = tr('چهره‌ای دیده نشد');
      webcamPercent.textContent = '';
      webcamIcon.textContent = '?'; webcamIcon.dataset.face = '?';
      setTheme(null);
    } else {
      const main = data.emotions[0];
      webcamMood.textContent = currentLanguage==='en' ? (EN_NAMES[main.label] || main.label) : (main.label_fa || faNames[main.label] || main.label);
      webcamPercent.textContent = `${Number(main.probability).toFixed(1)}٪`;
      setFace(webcamIcon, main.label);
      setTheme(main.label);
    }
  } catch (err) {
    if (webcamStream) { webcamMood.textContent = tr('ارتباط با سرور برقرار نشد'); webcamPercent.textContent = ''; }
  } finally {
    webcamBusy = false;
  }
}

/* آیکن اولیه‌ی کادرها */
setFace($('moodIcon'), null);
setFace(webcamIcon, null);


/* دکمه‌ی تغییر زبان کنار منوی همبرگری */
const languageToggle = $('languageToggle');
if (languageToggle) {
  let saved='fa'; try { saved=localStorage.getItem('cinemood-language') || 'fa'; } catch(e) {}
  setLanguage(saved);
  languageToggle.addEventListener('click', () => setLanguage(currentLanguage==='fa'?'en':'fa'));
}
