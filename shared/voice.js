/*
  صيغة الخطاب: طالبات أو طلاب.
  النصوص مكتوبة في الألعاب بصيغة المؤنث، وهذا الملف يحوّلها إلى المذكر عند اختيار «طلاب».
  لإضافة كلمة جديدة: أضيفوها إلى WORDS (المؤنث: المذكر).
  الأسئلة التي يكتبها المعلم بنفسه لا تتغيّر، وتتغيّر الأسئلة الأصلية فقط.
*/
(function () {
  const KEY = 'mathGames.voice';

  const WORDS = {
    // عبارات كاملة (تُطابَق قبل الكلمات المفردة)
    'خمس طالبات': 'خمسة طلاب',
    'تفضله ٣ طالبات': 'يفضله ٣ طلاب',
    'لتختار الطالبة': 'ليختار الطالب',
    'تختار الطالبة': 'يختار الطالب',
    'تقدّرها الطالبة': 'يقدّرها الطالب',
    'الطالبة تملأ': 'الطالب يملأ',
    'بإنجازكنّ يا صغيراتي': 'بإنجازكم يا صغاري',
    // الطالبات
    'الطالبات': 'الطلاب', 'طالبات': 'طلاب', 'للطالبات': 'للطلاب', 'الطالبة': 'الطالب', 'المعلمة': 'المعلم',
    'اللاتي': 'الذين', 'يفضّلن': 'يفضّلون', 'يفضلن': 'يفضلون', 'صوّتت': 'صوّت', 'علّقت': 'علّق', 'صديقاتي': 'أصدقائي',
    // التشجيع
    'رائعة': 'رائع', 'ممتازة': 'ممتاز', 'بطلة': 'بطل', 'فخورة': 'فخور',
    // الأوامر والأفعال
    'ابدئي': 'ابدأ', 'اقرئي': 'اقرأ', 'اضغطي': 'اضغط', 'العبي': 'العب', 'حاولي': 'حاول', 'اختاري': 'اختر',
    'اجمعي': 'اجمع', 'أوجدي': 'أوجد', 'أكملي': 'أكمل', 'املئي': 'املأ', 'قدّري': 'قدّر', 'قارني': 'قارن',
    'رتّبي': 'رتّب', 'صفي': 'صف', 'أجيبي': 'أجب', 'تُجيبي': 'تُجيب', 'تستطيعين': 'تستطيع', 'تدرّبي': 'تدرّب',
    'لتحصلي': 'لتحصل', 'لتجمعي': 'لتجمع', 'تصلي': 'تصل', 'انطلقي': 'انطلق', 'اركبي': 'اركب', 'أبحري': 'أبحر',
    'افتحي': 'افتح', 'تحركي': 'تحرك', 'المسي': 'المس', 'أرشديني': 'أرشدني',
    // صفحات التعديل
    'جرّبي': 'جرّب', 'اكتبي': 'اكتب', 'استخدمي': 'استخدم', 'احفظيها': 'احفظها', 'افصلي': 'افصل', 'انسخي': 'انسخ',
    'الصقي': 'الصق', 'اتركيه': 'اتركه', 'اتركي': 'اترك', 'أضيفي': 'أضف',
  };

  const AR = '\u0621-\u065F\u0670';
  const keys = Object.keys(WORDS).sort((a, b) => b.length - a.length).join('|');
  // كلمة من القائمة، أو أي كلمة تنتهي بـ كِ / تِ مثل أسئلتكِ وأجبتِ
  const RE = new RegExp(`(^|[^${AR}])([وف]?)(${keys}|[${AR}]+[كت]\u0650)(?![${AR}])`, 'g');
  const toBoys = s => String(s).replace(RE, (_, before, prefix, w) => before + prefix + (WORDS[w] || w.slice(0, -1)));

  // الرابط (v=b أو v=g) يخص هذه الزيارة فقط، والاختيار من الصفحة الرئيسية يُحفظ على الجهاز
  const read = (store, k) => { try { return window[store].getItem(k); } catch (e) { return null; } };
  const write = (store, k, v) => { try { v === null ? window[store].removeItem(k) : window[store].setItem(k, v); } catch (e) {} };
  const link = (location.hash.match(/[#&]v=([bg])/) || [])[1];
  if (link) write('sessionStorage', KEY, link);
  let mode = link || read('sessionStorage', KEY) || read('localStorage', KEY) || 'g';

  const t = s => (mode === 'b' ? toBoys(s) : s);

  // نسخة من بيانات (نص أو قائمة أو كائن) بعد تطبيق f على كل نص فيها
  const map = (o, f) => typeof o === 'string' ? f(o)
    : Array.isArray(o) ? o.map(x => map(x, f))
    : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, map(v, f)])) : o;

  // الأسئلة المحفوظة: ما بقي منها مطابقًا للأسئلة الأصلية يتبع الصيغة المختارة
  function sync(list, originals) {
    if (!list) return list;
    const m = new Map();
    map(originals, s => { m.set(s, t(s)); m.set(toBoys(s), t(s)); return s; });
    return map(list, s => (m.has(s) ? m.get(s) : s));
  }

  // عكس sync: يعيد ما طابق الأسئلة الأصلية إلى نصه الأصلي، ليبقى رابط المشاركة قصيرًا
  function canon(list, originals) {
    const m = new Map();
    map(originals, s => (m.set(toBoys(s), s), s));
    return map(list, s => (m.has(s) ? m.get(s) : s));
  }

  // نصوص الصفحة الثابتة. النص الأصلي محفوظ حتى يمكن التبديل ذهابًا وإيابًا
  const original = new Map();
  function page() {
    document.documentElement.classList.toggle('boys', mode === 'b');
    const put = (node, name, get, set) => {
      const id = original.get(node) || original.set(node, {}).get(node);
      if (!(name in id)) id[name] = get();
      const v = t(id[name]);
      if (v !== get()) set(v);
    };
    put(document, 'title', () => document.title, v => (document.title = v));
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n = walk.currentNode;
      if (/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) || !n.data.trim()) continue;
      put(n, 'text', () => n.data, v => (n.data = v));
    }
    document.body.querySelectorAll('[title],[aria-label],[placeholder]').forEach(el =>
      ['title', 'aria-label', 'placeholder'].forEach(a => {
        if (el.hasAttribute(a)) put(el, a, () => el.getAttribute(a), v => el.setAttribute(a, v));
      }));
  }

  window.Voice = {
    t, map, sync, canon, page, toBoys, RE,
    get mode() { return mode; },
    set(m) { mode = m; write('localStorage', KEY, m); write('sessionStorage', KEY, null); page(); },
    questions: list => map(list, t),
    linkPart: () => 'v=' + mode,
  };
  if (document.body) page();
})();
