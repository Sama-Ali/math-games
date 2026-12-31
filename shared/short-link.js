/*
  رابط قصير بدون خادم: الرابط يحمل الفرق بين أسئلة المعلم والأسئلة الأصلية فقط.
  الأسئلة الأصلية (link-base.js في مجلد كل لعبة) تُستخدم قاموسًا للضغط، فما لم يتغيّر لا يكاد يأخذ مكانًا.
  مهم: لا تغيّروا link-base.js بعد النشر، حتى لو تغيّرت الأسئلة الأصلية، وإلا تتوقف الروابط القديمة.
*/
(function () {
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const MIN = 4;                                             // أقصر تطابق يستحق الإشارة إليه
  const width = n => 32 - Math.clz32(n);                     // عدد البتات اللازمة للعدد
  const check = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h & 0xfff; };

  function encode(text) {
    const base = window.LINK_BASE, all = base + text, seen = new Map();
    let out = '', acc = 0, n = 0;
    const put = (v, w) => { while (w--) { acc = acc * 2 + ((v >>> w) & 1); if (++n === 6) { out += ABC[acc]; acc = n = 0; } } };
    const num = v => { const w = width(v); put(0, w - 1); put(v, w); };   // عدد ≥ ١ بطول متغيّر
    const note = i => { const k = all.substr(i, MIN); if (k.length === MIN) (seen.get(k) || seen.set(k, []).get(k)).push(i); };
    for (let i = 0; i < base.length; i++) note(i);
    put(check(text), 12); num(text.length + 1);
    let i = base.length;
    while (i < all.length) {
      let len = 0, from = 0;
      for (const p of seen.get(all.substr(i, MIN)) || []) {
        let l = MIN; while (i + l < all.length && all[p + l] === all[i + l]) l++;
        if (l > len) { len = l; from = p; }
      }
      const step = len || 1, c = all.charCodeAt(i);
      if (len) { put(1, 1); put(from, width(i)); num(len - MIN + 1); }
      else if (c < 128) { put(0, 2); put(c, 7); }
      else if (c >= 0x600 && c < 0x680) { put(1, 2); put(c - 0x600, 7); }
      else { /* رمز آخر، مثل الرموز التعبيرية */ put(0, 2); put(0, 7); put(c, 16); }
      for (let k = 0; k < step; k++) note(i + k);
      i += step;
    }
    if (n) put(0, 6 - n);
    return out;
  }

  function decode(str) {
    let at = 0;
    const get = w => { let v = 0; while (w--) { const d = ABC.indexOf(str[at / 6 | 0] || '!'); if (d < 0) throw Error('short'); v = v * 2 + ((d >> (5 - at % 6)) & 1); at++; } return v; };
    const num = () => { let z = 0; while (!get(1)) z++; let v = 1; while (z--) v = v * 2 + get(1); return v; };
    const sum = get(12), base = window.LINK_BASE, end = base.length + num() - 1;
    let all = base;
    while (all.length < end) {
      if (get(1)) {
        const from = get(width(all.length)), len = num() + MIN - 1;
        if (from >= all.length || all.length + len > end) throw Error('bad');
        for (let k = 0; k < len; k++) all += all[from + k];
      } else if (get(1)) all += String.fromCharCode(0x600 + get(7));
      else { const c = get(7); all += String.fromCharCode(c || get(16)); }
    }
    const text = all.slice(base.length);
    if (check(text) !== sum) throw Error('sum');
    return text;
  }

  window.ShortLink = {
    encode, decode,
    broken: () => setTimeout(() => alert('الرابط ناقص أو غير صحيح، لذلك ظهرت الأسئلة الأصلية. انسخوا الرابط كاملًا وافتحوه من جديد.'), 300),
  };
})();
