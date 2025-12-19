const STORAGE_KEY = 'expense_tracker_v1';
let expenses = [];

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses)); }
function load() { const raw = localStorage.getItem(STORAGE_KEY); expenses = raw ? JSON.parse(raw) : []; }
function formatCurrency(n){ return Number(n).toLocaleString(undefined,{style:'currency',currency:'USD'}); }
function escapeHtml(s){ return String(s).replace(/[&<>"]/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])); }

function render(){
  load();
  const tbody = document.querySelector('#expenses-table tbody');
  tbody.innerHTML = '';
  let total = 0;
  expenses.sort((a,b)=> new Date(b.date) - new Date(a.date)).forEach((e, i)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${e.date}</td><td>${escapeHtml(e.desc)}</td><td>${escapeHtml(e.category)}</td><td>${formatCurrency(e.amount)}</td><td><button class="del" data-i="${i}">Delete</button></td>`;
    tbody.appendChild(tr);
    total += Number(e.amount);
  });
  document.getElementById('total').textContent = formatCurrency(total);
  document.querySelectorAll('.del').forEach(b=>b.addEventListener('click', ()=>{ const i = Number(b.dataset.i); expenses.splice(i,1); save(); render(); }));
}

document.getElementById('expense-form').addEventListener('submit', e=>{
  e.preventDefault();
  const desc = document.getElementById('desc').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const date = document.getElementById('date').value;
  const category = document.getElementById('category').value;
  if(!desc || !date || isNaN(amount)) return;
  expenses.push({desc, amount: amount, date, category});
  save();
  e.target.reset();
  render();
});

if(!localStorage.getItem(STORAGE_KEY)){
  expenses = [
    {desc:'Coffee', amount:3.5, date:new Date().toISOString().slice(0,10), category:'Food'},
    {desc:'Bus fare', amount:2.5, date:new Date().toISOString().slice(0,10), category:'Transport'}
  ];
  save();
}

render();
