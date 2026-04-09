/* ===== i18n TRANSLATIONS ===== */
const TRANSLATIONS = {
  id: {
    help: 'Bantuan',
    s1_eyebrow: 'Langkah 1', s1_title: 'Apa tujuan kesehatanmu? 🎯', s1_sub: 'Pilih satu yang paling sesuai dengan kamu sekarang.',
    goal_lose_label: 'Turunkan Berat', goal_lose_desc: 'Lemak berkurang, badan ideal',
    goal_gain_label: 'Tambah Massa', goal_gain_desc: 'Bangun otot dan tubuh kuat',
    goal_healthy_label: 'Hidup Sehat', goal_healthy_desc: 'Pola makan lebih baik',
    goal_energy_label: 'Lebih Berenergi', goal_energy_desc: 'Aktif sepanjang hari',
    s2_eyebrow: 'Langkah 2', s2_title: 'Ada pantangan makanan? 🚫', s2_sub: 'Pilih semua yang berlaku. Boleh lebih dari satu.',
    diet_meat: '🥩 Tidak makan daging', diet_dairy: '🥛 Tidak minum susu', diet_gluten: '🌾 Bebas gluten',
    diet_egg: '🥚 Tidak makan telur', diet_pork: '🐷 Tidak makan babi', diet_seafood: '🍤 Alergi seafood',
    diet_nut: '🥜 Alergi kacang', diet_none: '✅ Tidak ada pantangan',
    local_food_title: 'BitePal mendukung makanan lokal',
    local_food_desc: 'Nasi, rendang, gado-gado, soto, dan ratusan makanan Indonesia lainnya sudah tersedia di database kami.',
    s3_eyebrow: 'Langkah 3', s3_title: 'Berapa target beratmu? 🏆', s3_sub: 'Geser untuk mengatur. Bisa diubah kapan saja nanti.',
    unit_kg: 'kilogram', s3_activity: 'Seberapa aktif kamu sehari-hari?',
    act_sedentary_label: 'Tidak banyak gerak', act_sedentary_desc: 'Kerja di meja, jarang olahraga',
    act_moderate_label: 'Cukup aktif', act_moderate_desc: 'Olahraga 1–3x seminggu',
    act_active_label: 'Sangat aktif', act_active_desc: 'Olahraga hampir setiap hari',
    s4_eyebrow: 'Langkah 4', s4_title: 'Pilih paket yang cocok 💳', s4_sub: 'Tidak ada biaya tersembunyi. Bisa batal kapan saja.',
    billing_monthly: 'Bulanan', billing_yearly: 'Tahunan', billing_save: 'Hemat 40%',
    plan_free_name: 'Gratis', plan_free_price: 'Rp 0', plan_free_period: '/ selamanya',
    plan_popular: '⭐ PALING POPULER', billing_per_month: '/ bulan',
    plan_pro_per_monthly: 'Bayar bulanan – batal kapan saja',
    plan_pro_per_yearly: 'Ditagih tahunan (Rp 348.000) – hemat 40%',
    free_f1: 'Lacak hingga 5 makanan/hari', free_f2: 'Database 500+ makanan Indonesia', free_f3: 'Laporan mingguan dasar',
    pro_f1: 'Lacak makanan tanpa batas', pro_f2: 'Database 5.000+ makanan & minuman',
    pro_f3: 'Rekomendasi menu personal', pro_f4: 'Laporan nutrisi lengkap', pro_f5: 'Akses prioritas ke fitur baru',
    trial_note_bold: '7 hari gratis, tidak perlu kartu kredit.',
    trial_note_sub: 'Setelah trial berakhir, kami akan mengirimkan email pengingat sebelum tagihan pertama.',
    s5_eyebrow: 'Hampir selesai!', s5_title: 'Rencana untukmu sudah siap 🎉', s5_sub: 'Inilah yang kami siapkan berdasarkan jawaban kamu.',
    sum_header: 'Paket Personalmu', sum_header_sub: 'Disesuaikan dengan tujuan & gaya hidupmu',
    sum_goal: 'Tujuan', sum_goal_val: 'Turunkan Berat', sum_weight: 'Target berat',
    sum_cal: 'Kalori harian', sum_diet: 'Pantangan', sum_diet_val: 'Tidak ada',
    sum_plan: 'Paket', sum_plan_val: 'Pro – 7 hari gratis',
    email_title: 'Kami akan kirim ringkasan ke emailmu',
    email_desc: 'Cek inbox untuk konfirmasi dan panduan memulai. Jika ada pertanyaan, balas email tersebut — tim kami siap membantu dalam 24 jam.',
    btn_next: 'Lanjut', btn_back: 'Kembali',
    btn_finish: '✅ Selesai! Memuat dashboard…', welcome_msg: 'Selamat datang di BitePal! 🎉 (Demo prototype selesai)',
    modal_title: 'Ada yang bisa kami bantu? 👋', modal_sub: 'Tim kami siap membantu kamu. Pilih cara yang paling nyaman.',
    email_reply: 'Balasan dalam 24 jam', wa_detail: 'Chat langsung · Senin–Jumat, 09.00–18.00 WIB',
    faq_detail: 'Pertanyaan yang sering ditanyakan', modal_close: 'Tutup',
    step_label: ['Langkah 1 dari 5','Langkah 2 dari 5','Langkah 3 dari 5','Langkah 4 dari 5','Selesai!'],
    btn_labels: ['Lanjut →','Lanjut →','Lanjut →','Lihat Rangkumanku →','Mulai Sekarang 🚀'],
  },
  en: {
    help: 'Help',
    s1_eyebrow: 'Step 1', s1_title: 'What is your health goal? 🎯', s1_sub: 'Pick the one that best describes you right now.',
    goal_lose_label: 'Lose Weight', goal_lose_desc: 'Reduce fat, reach ideal body',
    goal_gain_label: 'Build Muscle', goal_gain_desc: 'Gain strength and mass',
    goal_healthy_label: 'Eat Healthy', goal_healthy_desc: 'Better eating habits',
    goal_energy_label: 'More Energy', goal_energy_desc: 'Stay active all day',
    s2_eyebrow: 'Step 2', s2_title: 'Any dietary restrictions? 🚫', s2_sub: 'Select all that apply. You can choose more than one.',
    diet_meat: '🥩 No meat', diet_dairy: '🥛 No dairy', diet_gluten: '🌾 Gluten-free',
    diet_egg: '🥚 No eggs', diet_pork: '🐷 No pork', diet_seafood: '🍤 Seafood allergy',
    diet_nut: '🥜 Nut allergy', diet_none: '✅ No restrictions',
    local_food_title: 'BitePal supports Indonesian food',
    local_food_desc: 'Nasi, rendang, gado-gado, soto, and hundreds of other Indonesian dishes are in our database.',
    s3_eyebrow: 'Step 3', s3_title: 'What is your target weight? 🏆', s3_sub: 'Drag the slider to set it. You can change it anytime.',
    unit_kg: 'kilograms', s3_activity: 'How active are you daily?',
    act_sedentary_label: 'Sedentary', act_sedentary_desc: 'Desk job, rarely exercise',
    act_moderate_label: 'Moderately active', act_moderate_desc: 'Exercise 1–3x per week',
    act_active_label: 'Very active', act_active_desc: 'Exercise almost every day',
    s4_eyebrow: 'Step 4', s4_title: 'Choose your plan 💳', s4_sub: 'No hidden fees. Cancel anytime.',
    billing_monthly: 'Monthly', billing_yearly: 'Yearly', billing_save: 'Save 40%',
    plan_free_name: 'Free', plan_free_price: 'Rp 0', plan_free_period: '/ forever',
    plan_popular: '⭐ MOST POPULAR', billing_per_month: '/ month',
    plan_pro_per_monthly: 'Billed monthly – cancel anytime',
    plan_pro_per_yearly: 'Billed yearly (Rp 348,000) – save 40%',
    free_f1: 'Track up to 5 foods/day', free_f2: '500+ Indonesian food database', free_f3: 'Basic weekly report',
    pro_f1: 'Unlimited food tracking', pro_f2: '5,000+ food & drink database',
    pro_f3: 'Personalised menu recommendations', pro_f4: 'Full nutrition reports', pro_f5: 'Priority access to new features',
    trial_note_bold: '7-day free trial, no credit card needed.',
    trial_note_sub: "After the trial ends, we'll send a reminder email before your first charge.",
    s5_eyebrow: 'Almost done!', s5_title: 'Your plan is ready 🎉', s5_sub: "Here's what we prepared based on your answers.",
    sum_header: 'Your Personal Plan', sum_header_sub: 'Tailored to your goals & lifestyle',
    sum_goal: 'Goal', sum_goal_val: 'Lose Weight', sum_weight: 'Target weight',
    sum_cal: 'Daily calories', sum_diet: 'Restrictions', sum_diet_val: 'None',
    sum_plan: 'Plan', sum_plan_val: 'Pro – 7-day free trial',
    email_title: "We'll send a summary to your email",
    email_desc: 'Check your inbox for confirmation and a getting-started guide. Reply to that email with any questions — our team responds within 24 hours.',
    btn_next: 'Continue', btn_back: 'Back',
    btn_finish: '✅ Done! Loading dashboard…', welcome_msg: 'Welcome to BitePal! 🎉 (Demo prototype complete)',
    modal_title: 'How can we help? 👋', modal_sub: "Our team is ready to assist. Pick whatever's easiest for you.",
    email_reply: 'Reply within 24 hours', wa_detail: 'Live chat · Mon–Fri, 09:00–18:00 WIB',
    faq_detail: 'Frequently asked questions', modal_close: 'Close',
    step_label: ['Step 1 of 5','Step 2 of 5','Step 3 of 5','Step 4 of 5','Done!'],
    btn_labels: ['Continue →','Continue →','Continue →','See My Summary →','Get Started 🚀'],
  }
};

/* ===== LANGUAGE DETECTION & SWITCHING ===== */
let currentLang = 'id';
let userManuallyChoseLang = false;

function detectLanguage() {
  const saved = localStorage.getItem('bitepal_lang');
  if (saved) { userManuallyChoseLang = true; return saved; }
  const browserLang = (navigator.language || navigator.userLanguage || 'id').toLowerCase();
  if (browserLang.startsWith('id') || browserLang.startsWith('ms')) return 'id';
  if (browserLang.startsWith('en')) return 'en';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Jakarta') || tz.includes('Makassar') || tz.includes('Jayapura')) return 'id';
  } catch(e) {}
  return 'en';
}

function applyLang(lang) {
  currentLang = lang;
  const t = TRANSLATIONS[lang];
  document.documentElement.lang = lang;

  // Apply all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Update progress label
  document.getElementById('stepLabel').textContent = t.step_label[currentStep - 1];

  // Update next button
  document.getElementById('nextBtn').textContent = t.btn_labels[currentStep - 1];

  // Update lang toggle UI
  document.getElementById('btnID').classList.toggle('active', lang === 'id');
  document.getElementById('btnEN').classList.toggle('active', lang === 'en');

  // Show/hide AUTO badge
  document.getElementById('autoBadge').style.display = userManuallyChoseLang ? 'none' : 'block';

  // Refresh pricing if on step 4
  refreshPricing();
}

function setLang(lang, manual) {
  if (manual) { userManuallyChoseLang = true; localStorage.setItem('bitepal_lang', lang); }
  applyLang(lang);
}

function refreshPricing() {
  const activeBtn = document.querySelector('.pricing-toggle button.active');
  if (!activeBtn) return;
  const t = TRANSLATIONS[currentLang];
  const isYearly = activeBtn.dataset.billing === 'yearly';
  const priceEl = document.getElementById('proPrice');
  const perEl = document.getElementById('proPer');
  if (priceEl && perEl) {
    if (isYearly) {
      priceEl.innerHTML = 'Rp 29.000 <span>' + t.billing_per_month + '</span>';
      perEl.textContent = t.plan_pro_per_yearly;
    } else {
      priceEl.innerHTML = 'Rp 49.000 <span>' + t.billing_per_month + '</span>';
      perEl.textContent = t.plan_pro_per_monthly;
    }
  }
}

/* ===== STEP LOGIC ===== */
let currentStep = 1;
const totalSteps = 5;

function updateProgress() {
  const t = TRANSLATIONS[currentLang];
  const pct = Math.round((currentStep / totalSteps) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('stepLabel').textContent = t.step_label[currentStep - 1];
  document.getElementById('stepPct').textContent = pct + '%';
  document.getElementById('nextBtn').textContent = t.btn_labels[currentStep - 1];
  document.getElementById('backBtn').style.display = currentStep > 1 ? 'flex' : 'none';
}

function nextStep() {
  const t = TRANSLATIONS[currentLang];
  if (currentStep === 5) {
    document.getElementById('nextBtn').textContent = t.btn_finish;
    setTimeout(() => { alert(t.welcome_msg); }, 800);
    return;
  }
  document.getElementById('summaryWeight').textContent = document.getElementById('weightSlider').value + ' kg';
  document.getElementById('step' + currentStep).classList.remove('active');
  currentStep++;
  document.getElementById('step' + currentStep).classList.add('active');
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep() {
  document.getElementById('step' + currentStep).classList.remove('active');
  currentStep--;
  document.getElementById('step' + currentStep).classList.add('active');
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function select(el, group) {
  const container = el.closest('.options-grid') || el.closest('.steps-container');
  if (!container) return;
  container.querySelectorAll('[onclick*="select(this,\'' + group + '\')"]')
    .forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
}

function toggleTag(el) {
  if (el.getAttribute('data-i18n') === 'diet_none') {
    const all = document.querySelectorAll('#tagWrap .tag');
    const isSelecting = !el.classList.contains('selected');
    all.forEach(t => t.classList.remove('selected'));
    if (isSelecting) el.classList.add('selected');
  } else {
    document.querySelector('#tagWrap .tag[data-i18n="diet_none"]').classList.remove('selected');
    el.classList.toggle('selected');
  }
}

function setPricing(type, btn) {
  document.querySelectorAll('.pricing-toggle button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  refreshPricing();
}

function openHelp() { document.getElementById('helpModal').classList.add('open'); }
function closeHelp(e) {
  if (!e || e.target === document.getElementById('helpModal')) {
    document.getElementById('helpModal').classList.remove('open');
  }
}

/* ===== DARK MODE ===== */
function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  document.getElementById('themeIcon').textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('bitepal_theme', dark ? 'dark' : 'light');
}

function toggleTheme() {
  applyTheme(!document.documentElement.classList.contains('dark'));
}

function detectTheme() {
  const saved = localStorage.getItem('bitepal_theme');
  if (saved) return saved === 'dark';
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', function () {
  applyTheme(detectTheme());
  currentLang = detectLanguage();
  applyLang(currentLang);
  updateProgress();
});