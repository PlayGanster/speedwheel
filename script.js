const f = document.getElementById('form');
if (f) f.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(f);
  try { await fetch(f.action, { method:'POST', body:data, headers:{ Accept:'application/json' } }); } catch(_) {}
  f.querySelector('button').disabled = true;
  document.getElementById('ok').hidden = false;
});
