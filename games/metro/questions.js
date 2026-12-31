/* أسئلة لعبة مترو الرياض — مشتركة بين اللعبة وصفحة التعديل */
(function () {
  const KEY = 'mathGames.riyadhMetroQuestions';

  // الأسئلة الأصلية من ملف العرض
  // type: 'text' | 'board' (جدول عشرات وآحاد) | 'vert' (طرح عمودي)
  const DEFAULT_QUESTIONS = [
    { type: 'text',  text: 'ناتج الطرح :', expr: '٩٠ − ٢٠ =', options: ['٧٠', '٨٠', '٩٠'], answer: 0 },
    { type: 'text',  text: 'ناتج الطرح :', expr: '١٧ − ٢ =',  options: ['١٩', '١٥', '١٧'], answer: 1 },
    { type: 'text',  text: 'في ساحة حديقة الحيوانات ١٣ أسدًا ، دخلت ٩ أسود منها إلى أقفاصها ، كم أسدًا بقي في الساحة؟', expr: '', options: ['٢', '٤', '٧'], answer: 1 },
    { type: 'board', text: 'ناتج الطرح:', board: { top: ['٢', '٣'], bottom: ['', '٥'] }, options: ['١٨', '٢٠', '١٩'], answer: 0 },
    { type: 'board', text: 'ناتج الطرح:', board: { top: ['٤', '١'], bottom: ['١', '٦'] }, options: ['٢٣', '٢٥', '٢٤'], answer: 1 },
    { type: 'vert',  text: 'التقدير المناسب لناتج الطرح:', vert: ['٢٩', '٢٣'], options: ['١٠', '٣٠', '٢٠'], answer: 0 },
  ];

  // أرقام عربية + إشارة طرح صحيحة
  const toArabic = s => String(s ?? '')
    .replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
    .replace(/(^|[\s٠-٩])-(?=[\s٠-٩]|$)/g, '$1−')
    .replace(/\?/g, '؟');

  const clone = o => JSON.parse(JSON.stringify(o));

  function normalize(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return list.map(q => {
      const type = ['text', 'board', 'vert'].includes(q.type) ? q.type : 'text';
      const options = (Array.isArray(q.options) ? q.options : []).slice(0, 3).map(toArabic);
      while (options.length < 3) options.push('');
      const answer = Math.min(Math.max(0, q.answer | 0), options.length - 1);
      return {
        type,
        text: toArabic(q.text),
        expr: toArabic(q.expr || ''),
        board: {
          top: [toArabic(q.board?.top?.[0] ?? ''), toArabic(q.board?.top?.[1] ?? '')],
          bottom: [toArabic(q.board?.bottom?.[0] ?? ''), toArabic(q.board?.bottom?.[1] ?? '')],
        },
        vert: [toArabic(q.vert?.[0] ?? ''), toArabic(q.vert?.[1] ?? '')],
        options,
        answer,
      };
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

  window.MetroQuestions = {
    DEFAULT_QUESTIONS, normalize, toArabic, encode, decode, loadSaved, save, reset, loadForGame,
    defaults: () => Voice.questions(normalize(clone(DEFAULT_QUESTIONS))),
  };
})();
