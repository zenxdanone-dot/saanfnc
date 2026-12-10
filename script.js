// saadfnc-skin — منطق عرض المودات
let mods = [];
let curCat = "الكل";

async function loadMods() {
  const res = await fetch("mods.json");
  mods = await res.json();
  render();
}

function render() {
  const grid = document.getElementById('grid');
  const search = document.getElementById('search').value.toLowerCase();
  grid.innerHTML = "";

  const tpl = document.getElementById('modTpl').innerHTML;

  mods.filter(m => {
    const matchCat = curCat === "الكل" || m.cat === curCat;
    const matchSearch = m.name.toLowerCase().includes(search) || m.desc.toLowerCase().includes(search);
    return matchCat && matchSearch;
  }).forEach(m => {
    let html = tpl
      .replace(/{{id}}/g, m.id)
      .replace(/{{cat}}/g, m.cat)
      .replace(/{{name}}/g, m.name)
      .replace(/{{desc}}/g, m.desc)
      .replace(/{{size}}/g, m.size)
      .replace(/{{ver}}/g, m.ver)
      .replace(/{{img}}/g, m.img);

    const div = document.createElement('div');
    div.innerHTML = html.trim();
    const card = div.firstElementChild;

    card.querySelector('.pick').onclick = () => {
      localStorage.setItem('currentMod', JSON.stringify(m));
      location.href = 'mod.html';
    };

    grid.appendChild(card);
  });
}

document.getElementById('search').addEventListener('input', render);

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    curCat = btn.dataset.cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

loadMods();
