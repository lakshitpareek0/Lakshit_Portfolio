const rooms = {
  design: { label: 'Design', title: 'Echo poster', description: 'A sample poster exploring contrast between a single word and a repeating circular pattern.', style: 'poster', action: 'Change ink' },
  development: { label: 'Development', title: 'Grid playground', description: 'Try three column counts and see how the same canvas divides into different layouts.', style: 'grid', action: 'Change columns' },
  visual: { label: 'Visual lab', title: 'Colour field', description: 'An interactive colour study. Cycle through three palettes and watch how the same composition changes.', style: 'palette', action: 'Change palette' }
};
const palettes = [
  ['#f1a184','#612b28','#f0dfae','Clay'],
  ['#c8d8ae','#344e3c','#efd289','Garden'],
  ['#b7d0ed','#344469','#e7bac1','Dusk']
];
const el = id => document.getElementById(id);
const detail = el('detail');
let room, position;
function renderStudy(){
  const [a,b,c,name] = palettes[position];
  const art = el('art');
  art.className = room.style;
  for(const [key,value] of Object.entries({a,b,c,cols:position+2})) art.style.setProperty('--'+key,value);
  el('word').textContent = room.style === 'poster' ? 'Echo' : '';
  el('state').textContent = room.style === 'grid' ? (position+2)+' columns' : name;
}
document.querySelectorAll('[data-room]').forEach(button => button.addEventListener('click',()=>{
  room = rooms[button.dataset.room];
  position = 0;
  el('kind').textContent = room.label+' / Sample study';
  el('title').textContent = room.title;
  el('desc').textContent = room.description;
  el('change').textContent = room.action;
  renderStudy();
  detail.showModal();
}));
el('change').addEventListener('click',()=>{position=(position+1)%palettes.length;renderStudy();});
detail.querySelector('.close').addEventListener('click',()=>detail.close());
