// Menú móvil
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
hamburger?.addEventListener('click', () => {
  const open = menu.style.display === 'flex';
  menu.style.display = open ? 'none' : 'flex';
});

// Demo “riesgo por ocupación” (simulada)
const jobInput = document.getElementById('jobInput');
const jobBtn = document.getElementById('jobBtn');
const jobResult = document.getElementById('jobResult');
const jobMeter = document.getElementById('jobMeter');

function roughRiskPercent(job){
  if(!job) return 0;
  const j = job.toLowerCase();
  // Reglas super simples a modo educativo
  if(j.includes('program') || j.includes('data') || j.includes('ia') || j.includes('ml')) return 22;
  if(j.includes('docente') || j.includes('profesor')) return 35;
  if(j.includes('administr') || j.includes('cajer') || j.includes('operario')) return 62;
  if(j.includes('conductor') || j.includes('chofer')) return 55;
  if(j.includes('medic') || j.includes('enfermer')) return 28;
  if(j.includes('abog') || j.includes('conta')) return 48;
  return 40;
}

jobBtn?.addEventListener('click', () => {
  const val = jobInput.value.trim();
  const pct = roughRiskPercent(val);
  jobMeter.style.width = `${pct}%`;
  let label = 'Bajo';
  if(pct >= 60) label = 'Alto';
  else if(pct >= 40) label = 'Medio';
  jobResult.textContent = `Riesgo estimado (simulado): ${label} — ${pct}%`;
});

// Modal compra (simulado)
const modal = document.getElementById('modal');
const buyBtn = document.getElementById('buyBtn');
const modalClose = document.getElementById('modalClose');
const contactBtn = document.getElementById('contactBtn');

function openModal(){ modal?.setAttribute('aria-hidden', 'false'); }
function closeModal(){ modal?.setAttribute('aria-hidden', 'true'); }

buyBtn?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
contactBtn?.addEventListener('click', (e)=>{ e.preventDefault(); openModal(); });

// Checkout simulado
const checkoutForm = document.getElementById('checkoutForm');
checkoutForm?.addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('¡Gracias! Recibirás la guía y las plantillas en tu correo (simulación).');
  closeModal();
});

// Newsletter simulado
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg = document.getElementById('newsletterMsg');
newsletterForm?.addEventListener('submit', (e)=>{
  e.preventDefault();
  newsletterMsg.textContent = '¡Listo! Te avisamos cuando haya actualizaciones.';
});
