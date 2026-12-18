// Kasra & Elham Scrapbook — Version 4.0
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const fa = n => Math.floor(n).toLocaleString('fa-IR');
  const KEYS = {
    memories: 'kasra-elham-memories-v4',
    bucket: 'kasra-elham-bucket-v4',
    future: 'kasra-elham-future-v4',
    theme: 'kasra-elham-theme-v4'
  };
  const read = (key, fallback) => { try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  const escapeText = value => String(value ?? '');

  // Book cover
  $('openBook')?.addEventListener('click', () => {
    $('cover')?.classList.add('hide'); startMusic();
    setTimeout(() => $('cover')?.remove(), 900);
  });

  // Relationship timer — original date retained from v3
  const startDate = new Date('2026-09-25T03:47:00+03:30');
  function updateTimer() {
    const diff = Date.now() - startDate.getTime();
    if (diff < 0) return;
    const totalSeconds = Math.floor(diff / 1000);
    const values = {
      days: fa(Math.floor(diff / 86400000)),
      hours: fa(Math.floor(diff / 3600000) % 24).padStart(2, '۰'),
      minutes: fa(Math.floor(diff / 60000) % 60).padStart(2, '۰'),
      seconds: fa(totalSeconds % 60).padStart(2, '۰'),
      allDays: fa(Math.floor(diff / 86400000)),
      allMinutes: fa(Math.floor(diff / 60000)),
      allSeconds: fa(totalSeconds)
    };
    Object.entries(values).forEach(([id, value]) => { if ($(id)) $(id).textContent = value; });
  }
  updateTimer(); setInterval(updateTimer, 1000);

  // Theme
  const savedTheme = localStorage.getItem(KEYS.theme);
  if (savedTheme === 'dark') document.body.classList.add('dark-mode');
  $('themeToggle')?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem(KEYS.theme, theme);
    $('themeToggle').textContent = theme === 'dark' ? '☀' : '☾';
  });
  if (document.body.classList.contains('dark-mode') && $('themeToggle')) $('themeToggle').textContent = '☀';

  // Daily note
  const dailyNotes = ["شیرکاکائوی اون روز مسمومم کرد، ولی هنوزم حاضرم دوباره دیت بیام. ♡", "بهنام هنوز بابت اون خوراکی‌ها به ما بدهکاره. 😂", "ساعت ۳ صبح بود و من داشتم جرئت جمع می‌کردم؛ بهترین جرئتی بود که تا حالا جمع کردم.", "هر بار «بانو» می‌گم، یاد جوابت می‌افتم: ای وایی چی بگم، باشه دیگه. 😂", "دستبند ست رو که می‌بینم، یاد اون جای گاز روی دستم می‌افتم.", "شروع داستان ما با شیرکاکائو و مسمومیت بود؛ ادامه‌اش حتماً بهتره. ♥"];
  let lastNote = Math.max(0, Math.floor((Date.now() - startDate.getTime()) / 864e5)) % dailyNotes.length; $("dailyNoteText").textContent = dailyNotes[lastNote];
  $('newDailyNote')?.addEventListener('click', () => {
    let next = Math.floor(Math.random() * dailyNotes.length);
    if (dailyNotes.length > 1 && next === lastNote) next = (next + 1) % dailyNotes.length;
    lastNote = next;
    $('dailyNoteText').textContent = dailyNotes[next];
  });

  // Main letter and surprise
  const envelope = $('letterEnvelope');
  $('letterButton')?.addEventListener('click', () => {
    envelope?.classList.toggle('open');
    $('letterButton').textContent = envelope?.classList.contains('open') ? 'نامه باز شد ♥' : 'نامه رو باز کن ♡';
  });
  $('surpriseButton')?.addEventListener('click', () => {
    $('surpriseMessage')?.classList.remove('hidden');
    $('surpriseButton').textContent = '💝';
  });

  // Lightbox supports original and newly added photos
  const lightbox = $('lightbox');
  function openLightbox(img, caption) {
    $('lightboxImage').src = img;
    $('lightboxCaption').textContent = caption || '';
    lightbox?.classList.remove('hidden');
  }
  document.addEventListener('click', e => {
    const img = e.target.closest('.scrap-photo img, .added-memory img, .memory-photo img, .hero-polaroid img');
    if (img) openLightbox(img.src, img.dataset.caption || img.alt || 'یه خاطره از دفتر ما');
  });
  function closeLightbox() { lightbox?.classList.add('hidden'); }
  $('closeLightbox')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  // Background music (button appears only if music.mp3 exists)
  const music = $('music'), musicToggle = $('musicToggle');
  let playing = false;
  if (music) {
    music.volume = 0.35;
    music.addEventListener('loadedmetadata', () => { if (musicToggle) musicToggle.hidden = false; });
  }
  function startMusic() {
    if (!music || !musicToggle || musicToggle.hidden) return;
    music.play().then(() => { playing = true; musicToggle.textContent = 'Ⅱ'; }).catch(() => {});
  }
  musicToggle?.addEventListener('click', () => {
    if (!playing) startMusic();
    else { music.pause(); playing = false; musicToggle.textContent = '♫'; }
  });

  // Timeline
  const timelineDetail = $('timelineDetail');
  function showTimeline(item) {
    $('timelineDetailTitle').textContent = item.dataset.title || '';
    $('timelineDetailDate').textContent = item.dataset.date || '';
    $('timelineDetailCopy').textContent = item.dataset.copy || '';
    $('timelineDetailIcon').textContent = item.dataset.icon || '♡';
    timelineDetail?.classList.remove('hidden');
    timelineDetail?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  document.querySelectorAll('.timeline-item').forEach(item => item.addEventListener('click', () => showTimeline(item)));
  $('closeTimeline')?.addEventListener('click', () => timelineDetail?.classList.add('hidden'));

  // Keepsakes and situational letters
  const keepsakeReveal = $('keepsakeReveal');
  document.querySelectorAll('.keepsake-item').forEach(item => item.addEventListener('click', () => {
    $('keepsakeTitle').textContent = item.dataset.title || '';
    $('keepsakeMessage').textContent = item.dataset.message || '';
    keepsakeReveal?.classList.remove('hidden');
  }));
  const letterReveal = $('letterReveal');
  document.querySelectorAll('.letter-pocket').forEach(item => item.addEventListener('click', () => {
    $('letterRevealTitle').textContent = item.dataset.title || '';
    $('letterRevealMessage').textContent = item.dataset.message || '';
    letterReveal?.classList.remove('hidden');
    letterReveal?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
  $('closeLetterReveal')?.addEventListener('click', () => letterReveal?.classList.add('hidden'));

  // Bucket list persistence
  const bucketChecks = [...document.querySelectorAll('#bucketList input[type="checkbox"]')];
  const oldBucket = read('kasra-elham-bucket-v3', []);
  const savedBucket = read(KEYS.bucket, oldBucket);
  bucketChecks.forEach((c, i) => c.checked = !!savedBucket[i]);
  bucketChecks.forEach(c => c.addEventListener('change', () => write(KEYS.bucket, bucketChecks.map(x => x.checked))));

  // Memories: migrate v3, CRUD, compress images before local storage
  const loadMemories = () => {
    const items = read(KEYS.memories, read('kasra-elham-memories-v3', []));
    let changed = false;
    const normalized = (Array.isArray(items) ? items : []).map((item, i) => {
      if (item.id) return item;
      changed = true;
      return { ...item, id: `legacy-${item.createdAt || 'memory'}-${i}` };
    });
    if (changed) write(KEYS.memories, normalized);
    return normalized;
  };
  const saveMemories = items => write(KEYS.memories, items);
  const host = $('addedMemories');
  function makeAction(label, className, handler) {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = className; btn.textContent = label;
    btn.addEventListener('click', handler);
    return btn;
  }
  function renderTimelineMemories(memories) {
    const list = $('timelineList');
    if (!list) return;
    list.querySelectorAll('[data-generated="memory"]').forEach(node => node.remove());
    memories.forEach(memory => {
      const item = document.createElement('button');
      item.type = 'button'; item.className = 'timeline-item generated-timeline';
      item.dataset.generated = 'memory';
      item.dataset.title = memory.title; item.dataset.date = memory.date || 'خاطره‌ی تازه';
      item.dataset.copy = memory.story; item.dataset.icon = '♡';
      const dot = document.createElement('span'); dot.className = 'timeline-dot'; dot.textContent = '♡';
      const date = document.createElement('span'); date.className = 'timeline-date'; date.textContent = memory.date || 'تازه';
      const title = document.createElement('strong'); title.textContent = memory.title;
      const small = document.createElement('small'); small.textContent = 'خاطره‌ای که خودمون اضافه کردیم';
      item.append(dot, date, title, small);
      item.addEventListener('click', () => showTimeline(item));
      list.append(item);
    });
  }
  function renderMemories() {
    if (!host) return;
    host.replaceChildren();
    const memories = loadMemories();
    memories.forEach(memory => {
      const card = document.createElement('article'); card.className = 'added-memory';
      if (memory.image) {
        const img = document.createElement('img'); img.src = memory.image; img.alt = 'عکس خاطره'; img.dataset.caption = memory.title; card.append(img);
      }
      const title = document.createElement('h3'); title.textContent = memory.title;
      const date = document.createElement('small'); date.textContent = memory.date || 'یه خاطره تازه';
      const story = document.createElement('p'); story.textContent = memory.story;
      const actions = document.createElement('div'); actions.className = 'memory-actions';
      actions.append(
        makeAction('ویرایش', 'mini-action', () => {
          const newTitle = prompt('عنوان جدید خاطره:', memory.title);
          if (newTitle === null) return;
          const newStory = prompt('متن خاطره:', memory.story);
          if (newStory === null) return;
          const newDate = prompt('تاریخ یا توضیح کوتاه:', memory.date || '');
          if (newDate === null) return;
          const all = loadMemories(); const index = all.findIndex(x => x.id === memory.id);
          if (index < 0) return;
          all[index] = { ...all[index], title: newTitle.trim() || memory.title, story: newStory.trim() || memory.story, date: newDate.trim() };
          if (saveMemories(all)) renderMemories();
        }),
        makeAction('حذف', 'mini-action danger-action', () => {
          if (!confirm('این خاطره از دفتر حذف بشه؟')) return;
          saveMemories(loadMemories().filter(x => x.id !== memory.id)); renderMemories();
        })
      );
      card.append(title, date, story, actions); host.append(card);
    });
    renderTimelineMemories(memories);
  }
  renderMemories();

  function resizeImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const max = 1000, scale = Math.min(1, max / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  $('memoryForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const title = $('memoryTitle').value.trim(), date = $('memoryDate').value.trim(), story = $('memoryStory').value.trim(), file = $('memoryImage').files[0];
    if (!title || !story) return;
    const status = $('formStatus'); status.textContent = 'دارم خاطره رو آماده می‌کنم...';
    let image = '';
    if (file) {
      if (!file.type.startsWith('image/')) { status.textContent = 'لطفاً یک فایل تصویری انتخاب کن.'; return; }
      try { image = await resizeImage(file); } catch { status.textContent = 'خواندن عکس ممکن نشد.'; return; }
    }
    const memories = loadMemories();
    memories.unshift({ id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())), title, date, story, image, createdAt: new Date().toISOString() });
    if (!saveMemories(memories)) { status.textContent = 'فضای ذخیره مرورگر پر شده؛ عکس کوچک‌تری انتخاب کن یا چند عکس قدیمی رو حذف کن.'; return; }
    e.target.reset(); status.textContent = 'خاطره‌ات به دفتر و خط زمانی اضافه شد ♥'; renderMemories();
  });

  // Future message: one scheduled note, migrated from v3
  const futureKey = KEYS.future;
  function checkFuture() {
    const box = $('futureStatus'); if (!box) return;
    const item = read(futureKey, read('kasra-elham-future-v3', null));
    if (!item) { box.textContent = ''; return; }
    const target = new Date(item.date + 'T00:00:00');
    if (Date.now() >= target.getTime()) box.textContent = 'پیام آینده‌ات رسیده: ' + item.message;
    else box.textContent = 'پیامت تا ' + target.toLocaleDateString('fa-IR') + ' مخفی می‌مونه ♡';
  }
  $('saveFuture')?.addEventListener('click', () => {
    const message = $('futureMessage').value.trim(), date = $('futureDate').value;
    if (!message || !date) { $('futureStatus').textContent = 'متن پیام و تاریخ رو وارد کن.'; return; }
    if (new Date(date + 'T00:00:00').getTime() <= Date.now()) { $('futureStatus').textContent = 'یه تاریخ در آینده انتخاب کن.'; return; }
    if (write(futureKey, { message, date })) { $('futureMessage').value = ''; $('futureDate').value = ''; checkFuture(); }
    else $('futureStatus').textContent = 'ذخیره پیام انجام نشد.';
  });
  checkFuture();

  // Couple quiz: facts taken from the existing scrapbook content
  const questions = [{"q": "اسم پسرخاله‌ی الهام که وسط اولین دیت سر رسید چی بود؟", "options": ["بهنام", "بهزاد", "بهروز"], "answer": 0, "explain": "بهنام! همونی که همه‌ی خوراکی‌ها رو خورد. 😂"},{"q": "کسری توی اولین دیت چی خورد؟", "options": ["شیرکاکائو", "قهوه", "بستنی"], "answer": 0, "explain": "شیرکاکائو، که فرداش حسابی تلافی کرد."},{"q": "نتیجه‌ی اون شیرکاکائو برای کسری چی شد؟", "options": ["مسموم شد", "سرما خورد", "هیچی نشد"], "answer": 0, "explain": "فرداش مسموم شد!"},{"q": "جواب الهام به سؤال مهم ۳ صبح چی بود؟", "options": ["ای وایی چی بگم، باشه دیگه", "نه", "باید فکر کنم"], "answer": 0, "explain": "جواب ماندگار شب ۳ مهر. 😂"}];
  questions.push({ q: 'کدوم لقب رو الهام به کسری داده؟', options: ['آقا گرگه', 'اسب راپونزل', 'صفار'], answer: 0, explain: 'آقا گرگه، لقبیه که الهام به کسری داده. 😂' });
  questions.forEach(q => { const c = q.options[q.answer]; q.options.sort(() => Math.random() - 0.5); q.answer = q.options.indexOf(c); });
  let quizIndex = 0, selectedAnswer = null, quizChecked = false;
  function renderQuiz() {
    const q = questions[quizIndex]; if (!q) return;
    $('quizProgress').textContent = `سؤال ${fa(quizIndex + 1)} از ${fa(questions.length)}`;
    $('quizQuestion').textContent = q.q; $('quizOptions').replaceChildren();
    $('quizFeedback').textContent = ''; $('quizCheck').disabled = false; $('quizNext').disabled = true;
    selectedAnswer = null; quizChecked = false;
    q.options.forEach((option, i) => {
      const label = document.createElement('label'); label.className = 'quiz-option';
      const input = document.createElement('input'); input.type = 'radio'; input.name = 'quiz-answer'; input.value = i;
      input.addEventListener('change', () => { selectedAnswer = i; });
      const span = document.createElement('span'); span.textContent = option;
      label.append(input, span); $('quizOptions').append(label);
    });
    $('quizNext').textContent = quizIndex === questions.length - 1 ? 'از اول بازی کنیم ↻' : 'سؤال بعدی ←';
  }
  $('quizCheck')?.addEventListener('click', () => {
    if (selectedAnswer === null) { $('quizFeedback').textContent = 'اول یکی از جواب‌ها رو انتخاب کن.'; return; }
    const q = questions[quizIndex]; quizChecked = true;
    $('quizFeedback').textContent = (selectedAnswer === q.answer ? 'آفرین! جواب درست بود. ♥ ' : 'این یکی رو دوباره مرور کنیم! ') + q.explain;
    $('quizCheck').disabled = true; $('quizNext').disabled = false;
  });
  $('quizNext')?.addEventListener('click', () => { quizIndex = (quizIndex + 1) % questions.length; renderQuiz(); });
  renderQuiz();

  // Manual backup/import lets the two browsers exchange the same local data
  $('exportData')?.addEventListener('click', () => {
    const backup = {
      app: 'Kasra & Elham Scrapbook', version: 4, exportedAt: new Date().toISOString(),
      memories: loadMemories(), bucket: read(KEYS.bucket, bucketChecks.map(c => c.checked)),
      future: read(KEYS.future, null), theme: localStorage.getItem(KEYS.theme) || 'light'
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'kasra-elham-backup.json'; a.click(); URL.revokeObjectURL(url);
    $('dataStatus').textContent = 'فایل پشتیبان آماده شد؛ اون رو برای همدیگه بفرستید. ♥';
  });
  $('importData')?.addEventListener('change', async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || data.app !== 'Kasra & Elham Scrapbook' || !Array.isArray(data.memories)) throw new Error('invalid');
      if (!confirm(`تعداد ${data.memories.length} خاطره از فایل وارد بشه؟ خاطرات فعلی با اطلاعات فایل ادغام می‌شن.`)) { e.target.value = ''; return; }
      const existing = loadMemories(), ids = new Set(existing.map(x => x.id));
      const imported = data.memories.filter(x => x && x.title && x.story).map(x => ({ ...x, id: x.id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())) }));
      const merged = [...existing, ...imported.filter(x => !ids.has(x.id))];
      if (!saveMemories(merged)) throw new Error('storage');
      if (Array.isArray(data.bucket)) write(KEYS.bucket, data.bucket);
      if (data.future) write(KEYS.future, data.future);
      $('bucketList') && bucketChecks.forEach((c, i) => c.checked = !!(data.bucket || [])[i]);
      renderMemories(); checkFuture();
      $('dataStatus').textContent = `${fa(imported.length)} خاطره از فایل بررسی شد؛ موارد تکراری دوباره اضافه نشدن. ♥`;
    } catch { $('dataStatus').textContent = 'فایل پشتیبان معتبر نیست یا فضای ذخیره‌سازی کافی نیست.'; }
    e.target.value = '';
  });

  document.querySelectorAll('.locked-letter').forEach(b => b.addEventListener('click', () => {
    const open = new Date(b.dataset.date + 'T00:00:00+03:30'), st = $('lockedStatus');
    st.textContent = Date.now() < open.getTime() ? 'این نامه تا ' + open.toLocaleDateString('fa-IR') + ' قفله ♡' : b.dataset.title + ': ' + b.dataset.message;
  }));
  $('replyShare')?.addEventListener('click', async () => {
    const text = $('replyText').value.trim(), st = $('replyStatus');
    if (!text) { st.textContent = 'اول یه چیزی بنویس ♡'; return; }
    try { if (navigator.share) { await navigator.share({ text }); return; } await navigator.clipboard.writeText(text); st.textContent = 'کپی شد؛ توی پیام‌رسان برای کسری بفرستش ♥'; }
    catch { st.textContent = 'متن رو کپی کن و برای کسری بفرست ♥'; }
  });
  // Tiny easter egg
  let flowerClicks = 0;
  $('easterTrigger')?.addEventListener('click', () => {
    flowerClicks++;
    if (flowerClicks >= 5) { $('easterMessage')?.classList.remove('hidden'); flowerClicks = 0; }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeLightbox(); timelineDetail?.classList.add('hidden'); letterReveal?.classList.add('hidden'); keepsakeReveal?.classList.add('hidden'); }
  });
})();
