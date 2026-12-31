/* عدّاد زيارات Vercel، بدون أسماء أو ملفات تعريف. يعمل على الموقع المنشور فقط */
(function () {
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:') return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  // ما بعد # هو أسئلة المعلم، فلا يُرسل إلى العدّاد
  window.va('beforeSend', e => ({ ...e, url: e.url.split('#')[0] }));
  const s = document.createElement('script');
  s.defer = true; s.src = '/_vercel/insights/script.js';
  document.head.append(s);
})();
