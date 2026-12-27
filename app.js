/* ATHAR team application form — استمارة التقديم للانضمام إلى فريق ATHAR */
(function () {
  'use strict';

  var SB_URL = 'https://jedjixrybyxhanaqokre.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs';
  var STORE = 'athar_team_form_v2';
  var TS_KEY = '0x4AAAAAAHBRsqe3C5XaihML';
  var tsToken = null;
  var tsWidget = null;
  var TOTAL_STEPS = 5;

  /* ---------------- content ---------------- */

  var DEPARTMENTS = [
    { id: 'hr', ar: 'تيم الموارد البشرية', en: 'HR' },
    { id: 'marketing', ar: 'تيم التسويق والعلاقات العامة', en: 'Marketing & PR' },
    { id: 'editing', ar: 'تيم المونتاج', en: 'Video Editing' },
    { id: 'design', ar: 'تيم التصميم', en: 'Graphic Design' },
    { id: 'research', ar: 'تيم البحث والتدقيق', en: 'Research & Verification' },
    { id: 'content', ar: 'تيم كتابة المحتوى', en: 'Content Writing' }
  ];

  var SHARED = [
    { id: 'sh1', q: 'إيه اللي خلاك تختار ATHAR دونًا عن غيرها؟', type: 'long' },
    { id: 'sh2', q: 'ما الذي يميزك ويجعلنا نختارك ضمن فريق ATHAR؟', type: 'long' },
    { id: 'sh3', q: 'كيف تتعامل مع المشكلات أثناء العمل ضمن فريق؟', type: 'long' },
    { id: 'sh4', q: 'كيف تتعامل مع قائد الفريق إذا اختلفت معه في وجهة النظر أو طريقة تنفيذ إحدى المهام؟', type: 'long' },
    { id: 'sh5', q: 'من وجهة نظرك، ما الذي يجعل الفريق ناجحًا؟ وكيف يمكنك المساهمة في ذلك؟', type: 'long' }
  ];

  var EXPERIENCE = [
    'نعم، لدي خبرة جيدة.',
    'لدي خبرة بسيطة.',
    'ما زلت مبتدئًا وأتعلم.',
    'ليس لدي خبرة سابقة.'
  ];

  var FIELD = {
    hr: [
      { id: 'hr1', q: 'هل لديك خبرة سابقة في التعامل مع الأفراد أو تنظيم الفرق؟ اذكر طبيعة هذه الخبرة إن وجدت.', type: 'long' },
      { id: 'hr2', q: 'إذا كان أحد أعضاء الفريق لا يلتزم بالمهام أو يتأخر في تسليمها، كيف ستتعامل معه؟', type: 'long' },
      { id: 'hr3', q: 'ما خطتك لضمان تنفيذ المهام وتحقيق الأهداف المطلوبة من أعضاء الفريق؟', type: 'long' }
    ],
    marketing: [
      { id: 'mk1', q: 'هل لديك خبرة سابقة في التسويق أو إدارة صفحات التواصل الاجتماعي؟ اذكر أمثلة إن وجدت.', type: 'long' },
      { id: 'mk2', q: 'ما المهارات والأدوات التسويقية التي تمتلكها، وكيف يمكنك توظيفها لصالح ATHAR؟', type: 'long' },
      { id: 'mk3', q: 'تخيل أنك مسؤول عن زيادة جمهور ATHAR وانتشارها؛ ما خطتك التسويقية؟ اذكر أفكارًا عملية يمكنك البدء في تنفيذها.', type: 'long' }
    ],
    editing: [
      { id: 'ed1', q: 'هل لديك خبرة سابقة في المونتاج؟', type: 'single', options: EXPERIENCE },
      {
        id: 'ed2', q: 'ما البرامج والأدوات التي تستخدمها في المونتاج؟', type: 'multi',
        options: ['CapCut.', 'Adobe Premiere Pro.', 'Adobe After Effects.', 'DaVinci Resolve.', 'Final Cut Pro.', 'VN Video Editor.', 'أدوات أخرى.', 'لا أستخدم أي أدوات حاليًا.']
      },
      {
        id: 'ed3', q: 'ما أنواع الفيديوهات التي تستطيع تنفيذها؟', type: 'multi',
        options: ['الفيديوهات التعريفية.', 'الفيديوهات التعليمية.', 'الفيديوهات الإعلانية.', 'الفيديوهات القصيرة (Reels).', 'الفيديوهات الوثائقية.', 'فيديوهات الموشن جرافيك.', 'المونتاج القصصي.', 'أنواع أخرى.']
      },
      { id: 'ed4', q: 'سؤال تطبيقي: تخيّل أن طُلب منك تنفيذ فيديو قصير للإعلان عن فتح باب التطوع في ATHAR، ما الخطوات الأولى التي ستتبعها بدايةً من استلام الفكرة وحتى إخراج الفيديو النهائي؟', type: 'long', hint: 'اكتب الخطوات بترتيب بسيط من أول استلام الفكرة لحد الفيديو النهائي.' },
      { id: 'ed5', q: 'هل لديك نماذج من أعمالك السابقة؟', type: 'portfolio', options: ['نعم، وسأرفق رابطًا لأعمالي.', 'ليس لدي أعمال سابقة.'] }
    ],
    design: [
      { id: 'ds1', q: 'هل لديك خبرة سابقة في التصميم؟', type: 'single', options: EXPERIENCE },
      {
        id: 'ds2', q: 'ما الأدوات والبرامج التي تستخدمها في التصميم؟', type: 'multi',
        options: ['Canva.', 'Adobe Photoshop.', 'Adobe Illustrator.', 'Adobe InDesign.', 'Figma.', 'Adobe Express.', 'أدوات تصميم أخرى.', 'لا أستخدم أي أدوات حاليًا.']
      },
      {
        id: 'ds3', q: 'ما أنواع التصميمات التي تستطيع تنفيذها؟', type: 'multi',
        options: ['تصميم المنشورات (Posts).', 'تصميم القصص (Stories).', 'تصميم الإعلانات والحملات.', 'تصميم الهوية البصرية.', 'تصميم الإنفوجرافيك.', 'تصميم العروض التقديمية.', 'تصميم أغلفة الفيديوهات.', 'أنواع أخرى.']
      },
      { id: 'ds4', q: 'سؤال تطبيقي: تخيّل أن طُلب منك تصميم منشور إعلاني للإعلان عن فتح باب التطوع في ATHAR، ما الخطوات الأولى التي ستتبعها بدايةً من استلام الطلب وحتى الوصول إلى التصميم النهائي؟', type: 'long', hint: 'اكتب الخطوات بترتيب بسيط من أول استلام الطلب لحد التصميم النهائي.' },
      { id: 'ds5', q: 'هل لديك نماذج من أعمالك السابقة؟', type: 'portfolio', options: ['نعم، وسأرفق رابطًا لأعمالي.', 'ليس لدي أعمال سابقة.'] }
    ],
    research: [
      { id: 'rs1', q: 'هل لديك خبرة سابقة في البحث عن المعلومات أو مراجعة المحتوى؟ اذكر أمثلة إن وجدت.', type: 'long' },
      { id: 'rs2', q: 'إذا وجدت فرصة تعليمية على الإنترنت، كيف تتحقق من صحة المعلومات ومصداقية الجهة المنظمة قبل نشرها؟', type: 'long' },
      { id: 'rs3', q: 'إذا وجدت أن معلومات إحدى الفرص ناقصة أو أن مصادرها غير موثوقة، فما الخطوات التي ستتبعها قبل اتخاذ قرار نشرها أو استبعادها؟', type: 'long' }
    ],
    content: [
      { id: 'ct1', q: 'هل لديك خبرة سابقة في كتابة المحتوى؟ وما أنواع المحتوى التي تستطيع كتابتها؟', type: 'long' },
      { id: 'ct2', q: 'ما الذي تراعيه عند كتابة محتوى تعليمي أو تعريفي بمنصة ATHAR حتى يكون واضحًا وجذابًا للقارئ؟', type: 'long' },
      {
        id: 'ct3', q: 'اختبار عملي: اكتب منشورًا تعريفيًا عن ATHAR، يوضح للطلاب والشباب أهمية المنصة وما تقدمها لهم.',
        type: 'long', sentences: [5, 15],
        hint: 'الشروط: ألا يقل المنشور عن 5 جمل ولا يزيد عن 15 جملة.'
      }
    ]
  };

  /* ---------------- state ---------------- */

  var state = {
    step: 1,
    name: '', phone: '', email: '', age: '', department: '',
    shared: {}, field: {}
  };

  function dept() {
    for (var i = 0; i < DEPARTMENTS.length; i++) if (DEPARTMENTS[i].id === state.department) return DEPARTMENTS[i];
    return null;
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({
        name: state.name, phone: state.phone, email: state.email, age: state.age,
        department: state.department, shared: state.shared, field: state.field
      }));
    } catch (e) {}
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return false;
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return false;
      if (!(d.name || d.phone || d.email || d.age || d.department)) return false;
      state.name = d.name || ''; state.phone = d.phone || ''; state.email = d.email || '';
      state.age = d.age || ''; state.department = d.department || '';
      var k;
      var sh = d.shared || {}, fl = d.field || {};
      for (k in sh) if (Object.prototype.hasOwnProperty.call(sh, k)) state.shared[k] = sh[k];
      for (k in fl) if (Object.prototype.hasOwnProperty.call(fl, k)) state.field[k] = fl[k];
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- helpers ---------------- */

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function trim(v) { return String(v == null ? '' : v).replace(/^\s+|\s+$/g, ''); }
  function digits(v) { return String(v || '').replace(/[^0-9]/g, ''); }
  function sentences(v) {
    return String(v || '').split(/[.!?؟…]+|\n+/).map(function (s) { return trim(s); })
      .filter(function (s) { return s.length > 2; }).length;
  }
  function errFor(key, msg) {
    var n = $('[data-err="' + key + '"]');
    if (n) n.textContent = msg || '';
    var inp = document.getElementById(key);
    if (inp) { if (msg) inp.classList.add('bad'); else inp.classList.remove('bad'); }
  }

  /* ---------------- turnstile ---------------- */

  function loadTS() {
    return new Promise(function (res) {
      if (window.turnstile) return res();
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&hl=ar';
      s.async = true; s.defer = true;
      s.onload = function () { res(); };
      s.onerror = function () { res(); };
      document.head.appendChild(s);
      setTimeout(res, 8000);
    });
  }

  function renderTS() {
    loadTS().then(function () {
      if (!window.turnstile) {
        errFor('ts', 'تعذر تحميل التحقق الأمني. حدّث الصفحة وجرب تاني.');
        return;
      }
      if (tsWidget !== null) return;
      try {
        tsWidget = window.turnstile.render('#tsWidget', {
          sitekey: TS_KEY,
          language: 'ar',
          theme: 'light',
          callback: function (t) { tsToken = t; errFor('ts', ''); },
          'expired-callback': function () { tsToken = null; },
          'error-callback': function () {
            errFor('ts', 'تعذر إتمام التحقق الأمني. حدّث الصفحة وجرب تاني.');
            return true;
          }
        });
      } catch (e) {
        errFor('ts', 'تعذر تحميل التحقق الأمني. حدّث الصفحة وجرب تاني.');
      }
    });
  }

  function resetTS() {
    tsToken = null;
    if (window.turnstile && tsWidget !== null) {
      try { window.turnstile.reset(tsWidget); } catch (e) {}
    }
  }

  /* ---------------- render: departments ---------------- */

  var deptsBox = $('#depts');
  DEPARTMENTS.forEach(function (d) {
    var b = el('button', 'dept');
    b.type = 'button';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.dataset.dept = d.id;
    var rd = el('span', 'rd');
    var txt = el('span');
    txt.appendChild(document.createTextNode(d.ar));
    var sm = el('small', null, d.en);
    txt.appendChild(sm);
    b.appendChild(rd); b.appendChild(txt);
    b.addEventListener('click', function () {
      state.department = d.id;
      $$('.dept', deptsBox).forEach(function (x) {
        var on = x.dataset.dept === d.id;
        x.classList.toggle('on', on);
        x.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      errFor('department', '');
      renderFieldQuestions();
      save();
    });
    deptsBox.appendChild(b);
  });

  /* ---------------- question builder ---------------- */

  function buildQuestion(q, store, prefix) {
    var wrap = el('div', 'q');
    var lab = el('label', 'qt');
    lab.setAttribute('for', prefix + q.id);
    lab.appendChild(document.createTextNode(q.q + ' '));
    if (!q.optional) { lab.appendChild(el('b', null, '*')); }
    wrap.appendChild(lab);

    if (q.hint) wrap.appendChild(el('div', 'qh', q.hint));

    var err = el('small', 'err');
    err.setAttribute('data-err', prefix + q.id);

    /* ---- single choice ---- */
    if (q.type === 'single') {
      var chipsS = el('div', 'chips');
      q.options.forEach(function (op) {
        var c = el('button', 'chip', op);
        c.type = 'button';
        if (store[q.id] === op) c.classList.add('on');
        c.addEventListener('click', function () {
          store[q.id] = op;
          $$('.chip', chipsS).forEach(function (x) { x.classList.remove('on'); });
          c.classList.add('on');
          errFor(prefix + q.id, '');
          save();
        });
        chipsS.appendChild(c);
      });
      wrap.appendChild(chipsS);
      wrap.appendChild(err);
      return wrap;
    }

    /* ---- multi choice ---- */
    if (q.type === 'multi') {
      var chips = el('div', 'chips');
      var cur = store[q.id];
      if (!cur || typeof cur !== 'object' || !cur.sel) { cur = { sel: [], other: '' }; store[q.id] = cur; }
      var otherWrap = el('div', 'other-wrap');
      var otherInp = document.createElement('input');
      otherInp.type = 'text';
      otherInp.placeholder = 'اكتب الإضافة بتاعتك';
      otherInp.maxLength = 120;
      otherInp.value = cur.other || '';
      otherInp.addEventListener('input', function () { cur.other = otherInp.value; errFor(prefix + q.id, ''); save(); });
      otherWrap.appendChild(otherInp);

      q.options.forEach(function (op) {
        var c = el('button', 'chip', op);
        c.type = 'button';
        if (cur.sel.indexOf(op) >= 0) c.classList.add('on');
        c.addEventListener('click', function () {
          var i = cur.sel.indexOf(op);
          if (i >= 0) cur.sel.splice(i, 1); else cur.sel.push(op);
          c.classList.toggle('on');
          if (/أخرى|أنواع أخرى|أدوات أخرى|أدوات تصميم أخرى/.test(op)) toggleOther();
          errFor(prefix + q.id, '');
          save();
        });
        chips.appendChild(c);
      });
      wrap.appendChild(chips);
      wrap.appendChild(otherWrap);
      function toggleOther() {
        var any = cur.sel.some(function (s) { return /أخرى/.test(s); });
        otherWrap.style.display = any ? 'block' : 'none';
      }
      toggleOther();
      wrap.appendChild(err);
      return wrap;
    }

    /* ---- portfolio (yes/no + optional link) ---- */
    if (q.type === 'portfolio') {
      var chipsP = el('div', 'chips');
      var curP = store[q.id];
      if (!curP || typeof curP !== 'object' || typeof curP.choice !== 'string') { curP = { choice: '', url: '' }; store[q.id] = curP; }
      var urlWrap = el('div', 'other-wrap');
      var urlInp = document.createElement('input');
      urlInp.type = 'url';
      urlInp.dir = 'ltr';
      urlInp.placeholder = 'https://...';
      urlInp.maxLength = 300;
      urlInp.value = curP.url || '';
      urlInp.addEventListener('input', function () { curP.url = urlInp.value; errFor(prefix + q.id + '_url', ''); save(); });
      var urlErr = el('small', 'err');
      urlErr.setAttribute('data-err', prefix + q.id + '_url');
      urlWrap.appendChild(urlInp);
      urlWrap.appendChild(urlErr);

      q.options.forEach(function (op) {
        var c = el('button', 'chip', op);
        c.type = 'button';
        if (curP.choice === op) c.classList.add('on');
        c.addEventListener('click', function () {
          curP.choice = op;
          $$('.chip', chipsP).forEach(function (x) { x.classList.remove('on'); });
          c.classList.add('on');
          urlWrap.style.display = /نعم/.test(op) ? 'block' : 'none';
          errFor(prefix + q.id, '');
          save();
        });
        chipsP.appendChild(c);
      });
      wrap.appendChild(chipsP);
      wrap.appendChild(urlWrap);
      urlWrap.style.display = /نعم/.test(curP.choice || '') ? 'block' : 'none';
      wrap.appendChild(err);
      return wrap;
    }

    /* ---- long answer ---- */
    var inp = document.createElement('textarea');
    inp.rows = q.sentences ? 8 : 4;
    inp.maxLength = 4000;
    inp.id = prefix + q.id;
    inp.placeholder = q.sentences ? 'اكتب المنشور هنا...' : 'اكتب إجابتك هنا...';
    inp.value = typeof store[q.id] === 'string' ? store[q.id] : '';
    wrap.appendChild(inp);

    var cnt = null;
    if (q.sentences) {
      cnt = el('div', 'counter');
      wrap.appendChild(cnt);
      var upd = function () {
        var n = sentences(inp.value);
        cnt.textContent = 'عدد الجمل: ' + n + ' (المطلوب من ' + q.sentences[0] + ' إلى ' + q.sentences[1] + ')';
        cnt.classList.toggle('warn', trim(inp.value) !== '' && (n < q.sentences[0] || n > q.sentences[1]));
      };
      inp.addEventListener('input', upd);
      upd();
    }
    inp.addEventListener('input', function () {
      store[q.id] = inp.value;
      errFor(prefix + q.id, '');
      save();
    });
    wrap.appendChild(err);
    return wrap;
  }

  var aboutBox = $('#aboutQs');
  SHARED.forEach(function (q) {
    aboutBox.appendChild(buildQuestion({ id: q.id, q: q.q, type: 'long' }, state.shared, 's_'));
  });

  var fieldBox = $('#fieldQs');
  var fieldHint = $('#deptHint');

  function renderFieldQuestions() {
    fieldBox.innerHTML = '';
    var d = dept();
    if (!d) {
      fieldBox.appendChild(el('div', 'rv-empty', 'اختر التيم أولًا من الخطوة التانية، وهتظهر هنا الأسئلة الخاصة بيه.'));
      fieldHint.textContent = 'الأسئلة دي خاصة بالتيم اللي اخترته.';
      return;
    }
    fieldHint.textContent = 'الأسئلة دي خاصة بـ ' + d.ar + ' (' + d.en + ').';
    (FIELD[d.id] || []).forEach(function (q) {
      fieldBox.appendChild(buildQuestion(q, state.field, 'f_'));
    });
  }

  /* ---------------- validation ---------------- */

  function validPhone(v) {
    var raw = trim(v);
    if (!raw) return false;
    var intl = raw.charAt(0) === '+';
    var d = digits(raw);
    if (!d) return false;
    if (!intl && d.slice(0, 2) === '00') { d = d.slice(2); intl = true; }
    if (d.length < 7 || d.length > 15) return false;
    if (/^([0-9])\1+$/.test(d)) return false;
    return true;
  }
  function validEmail(v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trim(v)); }
  function validUrl(v) { return /^(https?:\/\/)?[\w-]+(\.[\w-]+)+([\/?#][^\s]*)?$/i.test(trim(v)); }

  function validateStep(n) {
    var ok = true, firstBad = null;
    function fail(key, msg, node) {
      ok = false;
      errFor(key, msg);
      if (!firstBad) firstBad = node || document.getElementById(key) || $('[data-err="' + key + '"]');
    }

    if (n === 1) {
      state.name = trim($('#name').value);
      state.phone = trim($('#phone').value);
      state.email = trim($('#email').value);
      state.age = trim($('#age').value);

      if (state.name.length < 2) fail('name', 'اكتب الاسم بالكامل.');
      else if (state.name.length > 80) fail('name', 'الاسم طويل جدًا.');
      if (!state.phone) fail('phone', 'رقم الهاتف مطلوب.');
      else if (!validPhone(state.phone)) fail('phone', 'اكتب رقم هاتف صحيح، مثال: 01xxxxxxxxx أو +201xxxxxxxxx.');
      if (state.email && !validEmail(state.email)) fail('email', 'اكتب بريد إلكتروني صحيح أو اتركه فاضي.');
      var ageN = parseInt(state.age, 10);
      if (!state.age) fail('age', 'السن مطلوب.');
      else if (!(ageN >= 10 && ageN <= 100)) fail('age', 'اكتب سن صحيح بين 10 و 100.');
    }

    if (n === 2) {
      if (!state.department) fail('department', 'اختر التيم اللي تحب تنضم ليه.', deptsBox);
    }

    if (n === 3) {
      SHARED.forEach(function (q) {
        var v = trim(state.shared[q.id] || '');
        if (v.length < 10) fail('s_' + q.id, 'اكتب إجابة أوضح (10 حروف على الأقل).');
        else if (v.length > 4000) fail('s_' + q.id, 'الإجابة طويلة جدًا.');
      });
    }

    if (n === 4) {
      var d = dept();
      if (!d) { ok = false; firstBad = deptsBox; }
      else (FIELD[d.id] || []).forEach(function (q) {
        var key = 'f_' + q.id;
        var v = state.field[q.id];

        if (q.type === 'single') {
          if (!v) fail(key, 'اختر إجابة واحدة.');
          return;
        }
        if (q.type === 'multi') {
          if (!v || !v.sel || !v.sel.length) fail(key, 'اختر اختيار واحد على الأقل.');
          else if (v.sel.some(function (s) { return /أخرى/.test(s); }) && trim(v.other || '').length < 2) fail(key, 'اكتب الإضافة اللي اخترتها في «أخرى».');
          return;
        }
        if (q.type === 'portfolio') {
          if (!v || !v.choice) fail(key, 'اختر إجابة.');
          else if (/نعم/.test(v.choice)) {
            if (!trim(v.url || '')) fail(key + '_url', 'اكتب رابط الأعمال، أو اختر «ليس لدي أعمال سابقة».');
            else if (!validUrl(v.url)) fail(key + '_url', 'اكتب رابط صحيح يبدأ بـ https://');
          }
          return;
        }
        var s = trim(v || '');
        if (s.length < 10) { fail(key, 'اكتب إجابة أوضح (10 حروف على الأقل).'); return; }
        if (q.sentences) {
          var c = sentences(s);
          if (c < q.sentences[0]) fail(key, 'المنشور لازم يكون ' + q.sentences[0] + ' جمل على الأقل (كتبت ' + c + ').');
          else if (c > q.sentences[1]) fail(key, 'المنشور لازم يكون ' + q.sentences[1] + ' جملة كحد أقصى (كتبت ' + c + ').');
        }
      });
    }

    if (!ok && firstBad) {
      try { firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    }
    return ok;
  }

  /* ---------------- navigation ---------------- */

  function go(n, skipValidation) {
    if (!skipValidation && n > state.step) {
      for (var s = state.step; s < n; s++) if (!validateStep(s)) return;
    }
    state.step = n;
    $$('.pane').forEach(function (p) { p.classList.toggle('is-on', p.dataset.pane === String(n)); });
    $$('.step').forEach(function (li) {
      var i = Number(li.dataset.step);
      li.classList.toggle('is-on', i === n);
      li.classList.toggle('is-done', i < n);
    });
    $('#barFill').style.width = (n / TOTAL_STEPS * 100) + '%';
    if (n === TOTAL_STEPS) { renderReview(); renderTS(); }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  $$('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.dataset.next)); });
  });
  $$('[data-prev]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.dataset.prev), true); });
  });

  /* ---------------- review ---------------- */

  function row(k, v) {
    var r = el('div', 'rv-row');
    r.appendChild(el('span', 'k', k));
    r.appendChild(el('span', 'v', v && trim(v) ? v : '—'));
    return r;
  }
  function block(title, rows, editTo) {
    var b = el('div', 'rv-block');
    var h = el('div', 'rv-head');
    h.appendChild(el('h3', null, title));
    var e = el('button', 'rv-edit', 'تعديل');
    e.type = 'button';
    e.addEventListener('click', function () { go(editTo, true); });
    h.appendChild(e);
    b.appendChild(h);
    var body = el('div', 'rv-body');
    rows.forEach(function (r) { body.appendChild(r); });
    b.appendChild(body);
    return b;
  }
  function multiText(v) {
    if (!v) return '';
    var sel = (v.sel || []).slice();
    if (v.sel && v.sel.some(function (s) { return /أخرى/.test(s); }) && trim(v.other || '')) sel.push('(' + trim(v.other) + ')');
    return sel.join('، ');
  }
  function fieldText(q) {
    var v = state.field[q.id];
    if (q.type === 'multi') return multiText(v);
    if (q.type === 'single') return v || '';
    if (q.type === 'portfolio') {
      if (!v || !v.choice) return '';
      return v.choice + (trim(v.url || '') ? '\n' + trim(v.url) : '');
    }
    return trim(v || '');
  }

  function renderReview() {
    var box = $('#review');
    box.innerHTML = '';
    var d = dept();

    box.appendChild(block('المعلومات الشخصية', [
      row('الاسم بالكامل', state.name),
      row('رقم الهاتف', state.phone),
      row('البريد الإلكتروني', state.email || 'لم يُذكر'),
      row('السن', state.age)
    ], 1));

    box.appendChild(block('التيم', [row('التيم المختار', d ? d.ar + ' (' + d.en + ')' : '')], 2));

    box.appendChild(block('الأسئلة المشتركة', SHARED.map(function (q) {
      return row(q.q, state.shared[q.id]);
    }), 3));

    if (d) {
      box.appendChild(block('أسئلة ' + d.ar, (FIELD[d.id] || []).map(function (q) {
        return row(q.q, fieldText(q));
      }), 4));
    }
  }

  /* ---------------- summaries for the dashboard ---------------- */

  function buildSummaries() {
    var d = dept();
    var skills = 'التيم المطلوب: ' + (d ? d.ar + ' (' + d.en + ')' : '—');
    var sharedLines = SHARED.map(function (q) {
      return '— ' + q.q + '\n' + trim(state.shared[q.id] || '');
    });
    var fieldLines = (d ? (FIELD[d.id] || []) : []).map(function (q) {
      var v = fieldText(q);
      return '— ' + q.q + '\n' + (v || 'لم يُذكر');
    });
    return { skills: skills, shared: sharedLines.join('\n\n'), field: fieldLines.join('\n\n') };
  }

  /* ---------------- submit ---------------- */

  var sendNote = $('#sendNote');
  function note(msg) { sendNote.textContent = msg || ''; }

  $('#f').addEventListener('submit', function (ev) {
    ev.preventDefault();
    note('');
    if ($('#hp').value) return;

    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) {
      return;
    }
    if (!$('#agree').checked) {
      errFor('agree', 'لازم توافق على استخدام البيانات قبل الإرسال.');
      try { $('#agree').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      return;
    }
    errFor('agree', '');
    if (!tsToken) {
      errFor('ts', 'لازم تأكد إنك مش روبوت قبل الإرسال.');
      try { $('#tsBox').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      return;
    }

    var s = buildSummaries();
    var d = dept();
    var payload = {
      p: {
        name: state.name,
        phone: state.phone,
        email: state.email || '',
        age: parseInt(state.age, 10),
        location: '',
        department: d ? d.ar + ' (' + d.en + ')' : '',
        department_id: d ? d.id : '',
        skills_summary: s.skills,
        about_summary: s.shared,
        field_summary: s.field,
        answers: { shared: state.shared, field: state.field }
      }
    };

    var btn = $('#sendBtn');
    btn.disabled = true;
    var old = btn.textContent;
    btn.textContent = 'بيتم الإرسال...';

    fetch(SB_URL + '/rest/v1/rpc/submit_team_application', {
      method: 'POST',
      headers: {
        'apikey': SB_KEY,
        'Authorization': 'Bearer ' + SB_KEY,
        'Content-Type': 'application/json',
        'x-turnstile-token': tsToken
      },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.text().then(function (t) {
        if (r.ok) return { ok: true };
        var m = '';
        try { m = (JSON.parse(t).message || ''); } catch (e) { m = t || ''; }
        return { ok: false, msg: m };
      });
    }).then(function (res) {
      if (res.ok) {
        try { localStorage.removeItem(STORE); } catch (e) {}
        $('#formCard').hidden = true;
        var done = $('#doneCard');
        done.hidden = false;
        $('#doneSub').textContent = state.name + ' — ' + (d ? d.ar : '');
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
        return;
      }
      btn.disabled = false;
      btn.textContent = old;
      var m = res.msg || '';
      if (m.indexOf('invalid phone') >= 0) note('رقم الهاتف غير صحيح، راجعه وجرب تاني.');
      else if (m.indexOf('invalid email') >= 0) note('البريد الإلكتروني غير صحيح.');
      else if (m.indexOf('too many submissions') >= 0) note('قدّمت طلبات كتير في وقت قصير، جرب تاني بعد شوية.');
      else if (m.indexOf('duplicate submission') >= 0) note('نفس الطلب اتبعت قبل كدا، استنى شوية وجرب تاني.');
      else if (m.indexOf('captcha_failed') >= 0) { note('التحقق الأمني لم يكتمل، جرّبه تاني.'); resetTS(); }
      else if (m.indexOf('invalid department') >= 0) note('اختر التيم من جديد وجرب.');
      else if (m.indexOf('missing') >= 0) note('في بيانات ناقصة، راجع الخطوات السابقة.');
      else note('حصلت مشكلة وإحنا بنبعت الطلب، جرب تاني بعد شوية.');
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = old;
      note('مش قادرين نوصل للسيرفر، اتأكد من الإنترنت وجرب تاني.');
    });
  });

  /* ---------------- boot ---------------- */

  function fillInputs() {
    $('#name').value = state.name;
    $('#phone').value = state.phone;
    $('#email').value = state.email;
    $('#age').value = state.age;
    if (state.department) {
      $$('.dept', deptsBox).forEach(function (x) {
        var on = x.dataset.dept === state.department;
        x.classList.toggle('on', on);
        x.setAttribute('aria-checked', on ? 'true' : 'false');
      });
    }
    SHARED.forEach(function (q) {
      var n = document.getElementById('s_' + q.id);
      if (n) n.value = state.shared[q.id] || '';
    });
    renderFieldQuestions();
    $$('#fieldQs input, #fieldQs textarea').forEach(function (n) {
      if (n.type === 'checkbox' || n.type === 'button') return;
      var id = n.id.replace(/^f_/, '');
      var v = state.field[id];
      if (typeof v === 'string' && n.tagName === 'TEXTAREA') n.value = v;
      else if (v && typeof v === 'object' && typeof v.other === 'string' && !n.id) n.value = v.other;
    });
  }

  ['name', 'phone', 'email', 'age'].forEach(function (id) {
    var n = document.getElementById(id);
    n.addEventListener('input', function () {
      state[id] = n.value;
      errFor(id, '');
      save();
    });
    n.addEventListener('blur', function () {
      if (id === 'phone' && trim(n.value) && !validPhone(n.value)) errFor('phone', 'رقم الهاتف شكله غير صحيح.');
      if (id === 'email' && trim(n.value) && !validEmail(n.value)) errFor('email', 'البريد الإلكتروني شكله غير صحيح.');
    });
  });

  $('#agree').addEventListener('change', function () { errFor('agree', ''); });

  $('#resetBtn').addEventListener('click', function () {
    try { localStorage.removeItem(STORE); } catch (e) {}
    location.reload();
  });

  var restored = load();
  fillInputs();
  if (restored) $('#restore').hidden = false;
  go(1, true);
})();
