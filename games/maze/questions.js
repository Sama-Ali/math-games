/* أسئلة لعبة المتاهة — مشتركة بين اللعبة وصفحة التعديل */
(function () {
  const KEY = 'mathGames.mazeGameQuestions';

  // الأسئلة الأصلية من ملف العرض (الخيارات مرتبة من اليمين إلى اليسار كما في الشرائح)
  // fig (اختياري): رسم توضيحي يُرسم من البيانات، انظري figures.js
  const TALLY = { type: 'tally', title: 'النشاط المفضل', data: 'نزهة برية: ٦\nزيارة حديقة الحيوانات: ٥\nزيارة المتحف: ٣' };
  const DEFAULT_QUESTIONS = [
    { text: 'القيمة المنزلية للرقم ٣ في العدد ٣٥ هي:', expr: '', options: ['٥', '٥٠', '٣٠'], answer: 2 },
    { text: 'ما العدد المناسب لإكمال النمط التالي؟', expr: '٥ ، ١٠ ، ١٥ ، ٢٠ ، ؟', options: ['٢٥', '٢٢', '١٩'], answer: 0 },
    { text: 'ما العدد المناسب لملء الفراغ؟', expr: '١ + ٦ = ٦ + ؟', options: ['٠', '١', '٢'], answer: 1 },
    { text: 'كم عدد الطالبات اللاتي يفضلن زيارة حديقة الحيوانات؟', expr: '', fig: TALLY, options: ['٩', '٧', '٥'], answer: 2 },
    { text: 'ما المكان الذي تفضله ٣ طالبات في جدول الإشارات؟', expr: '', fig: TALLY, options: ['نزهة برية', 'حديقة الحيوانات', 'المتحف'], answer: 2 },
    { text: 'ما التقدير المناسب لناتج الجمع؟', expr: '', fig: { type: 'column', title: '', data: '٤٣ + ٣٨' }, options: ['٨٠', '٧٠', '٦٠'], answer: 0 },
    { text: 'ما التقدير المناسب لناتج الطرح؟', expr: '', fig: { type: 'column', title: '', data: '٢٩ − ٢٣' }, options: ['٣٠', '٢٠', '١٠'], answer: 2 },
    { text: 'كيف أتحقق من صحة ناتج الطرح التالي؟', expr: '٥٦ − ١٢ = ٤٤', options: ['٤٤ + ١٢ = ٥٦', '٤٤ + ٥٦ = ١٠٠', '٥٦ − ٣٤ = ٢٢'], answer: 0 },
    { text: 'ما العدد المناسب لملء الفراغ؟', expr: '٠ + ٥ = ٥ + ؟', options: ['٧', '٠', '٢'], answer: 1 },
    { text: 'كم عدد الطالبات اللاتي يفضلن عصير الليمون؟', expr: '', fig: { type: 'bars', title: 'الشراب المفضل', data: 'الحليب: ٨\nالماء: ٧\nعصير الليمون: ٣\nعصير البرتقال: ٦' }, options: ['٩', '٥', '٣'], answer: 2 },
    { text: 'ما الخاصية التي تظهر في المثال التالي؟', expr: '٥ + ١ = ١ + ٥', options: ['الإبدال', 'جمع الصفر', 'الفهم'], answer: 0 },
    { text: 'ما إمكانية اختيار مكعب رمادي من الكيس؟', expr: '', fig: { type: 'bag', title: '', data: 'رمادي: ٨' }, options: ['مستحيل', 'أكيد', 'أقل إمكانية'], answer: 1 },
    { text: 'صوّتت ٩ طالبات لمادة الرياضيات. ما المفتاح المناسب لتمثيل ذلك؟', expr: '', fig: { type: 'picto', title: 'المادة المفضلة', data: '✏️ الرياضيات: ٣\n📘 القراءة: ١\n👟 البدنية: ٤\nالمفتاح: ؟' }, options: ['١', '٢', '٣'], answer: 2 },
  ];

  // أرقام عربية + رموز صحيحة
  const toArabic = s => String(s ?? '')
    .replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
    .replace(/(^|[\s٠-٩])-(?=[\s٠-٩]|$)/g, '$1−')
    .replace(/\*/g, '×')
    .replace(/\?/g, '؟');

  const FIG_TYPES = ['tally', 'bars', 'picto', 'column', 'bag'];
  function normFig(f) {
    if (!f || !FIG_TYPES.includes(f.type)) return null;
    return { type: f.type, title: toArabic(f.title), data: toArabic(f.data) };
  }

  const clone = o => JSON.parse(JSON.stringify(o));

  function normalize(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return list.map(q => {
      const options = (Array.isArray(q?.options) ? q.options : []).slice(0, 4).map(toArabic);
      while (options.length < 2) options.push('');
      const answer = Math.min(Math.max(0, (q?.answer | 0)), options.length - 1);
      return { text: toArabic(q?.text), expr: toArabic(q?.expr || ''), fig: normFig(q?.fig), options, answer };
    });
  }

  // رابط قابل للمشاركة: الأسئلة مضمّنة في الرابط نفسه
  function encode(list) { return ShortLink.encode(JSON.stringify(Voice.canon(list, normalize(clone(DEFAULT_QUESTIONS))))); }
  function decode(str) {
    try { return Voice.sync(normalize(JSON.parse(ShortLink.decode(str))), normalize(clone(DEFAULT_QUESTIONS))); } catch (e) { return null; }
  }

  function loadSaved() {
    try { return Voice.sync(normalize(JSON.parse(localStorage.getItem(KEY))), normalize(clone(DEFAULT_QUESTIONS))); } catch (e) { return null; }
  }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function reset() { localStorage.removeItem(KEY); }

  // اللعبة: الرابط أولاً، ثم المحفوظ على هذا الجهاز، ثم الأسئلة الأصلية
  function loadForGame() {
    const m = location.hash.match(/[#&]q=([^&]+)/);
    if (m) { const fromLink = decode(m[1]); if (fromLink) return fromLink; ShortLink.broken(); }
    return loadSaved() || Voice.questions(normalize(clone(DEFAULT_QUESTIONS)));
  }

  // «سؤال» مع العدد بحسب قواعد العدد والمعدود
  function countWord(n) {
    if (n === 1) return 'سؤال واحد';
    if (n === 2) return 'سؤالين';
    if (n >= 3 && n <= 10) return toArabic(n) + ' أسئلة';
    return toArabic(n) + ' سؤالًا';
  }

  window.MazeQuestions = {
    DEFAULT_QUESTIONS, normalize, toArabic, encode, decode, loadSaved, save, reset, loadForGame, countWord,
    defaults: () => Voice.questions(normalize(clone(DEFAULT_QUESTIONS))),
  };
})();
