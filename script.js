// Lightweight interactions for Jonathan's portfolio
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
// Init theme from localStorage
if(localStorage.getItem('theme') === 'light') body.classList.add('light');
function updateToggle(){ themeToggle.textContent = body.classList.contains('light') ? '🌞' : '🌙' }
updateToggle();
themeToggle.addEventListener('click', ()=>{
  body.classList.toggle('light');
  localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  updateToggle();
});
// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth'});
    }
  })
});
// Contact form -> open mailto
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')||'Friend';
    const email = data.get('email')||'';
    const message = encodeURIComponent(data.get('message')||'');
    const subject = encodeURIComponent('Portfolio message from '+name);
    const mailto = `mailto:jonathan@example.com?subject=${subject}&body=${message}%0D%0A%0D%0AFrom:%20${encodeURIComponent(name)}%20<${encodeURIComponent(email)}>`;
    window.location.href = mailto;
  })
}
// Reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('visible');
  })
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
