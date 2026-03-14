// DIGITAÇÃO NO TÍTULO
const title = "Geovanna Ferreira";
let i = 0;
function typeTitle(){
  if(i < title.length){
    document.getElementById("title").innerHTML += title[i];
    i++;
    setTimeout(typeTitle,80);
  }
}
typeTitle();

// SCROLL FADE-IN DAS SEÇÕES
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
},{threshold:0.2});
document.querySelectorAll('.card-section').forEach(sec=>observer.observe(sec));

// FUNDO ANIMADO DE PARTÍCULAS
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
let particles=[];
for(let i=0;i<150;i++){
  particles.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*2+0.5,
    dx:(Math.random()-0.5)*0.5,
    dy:(Math.random()-0.5)*0.5
  });
}
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    p.x+=p.dx; p.y+=p.dy;
    if(p.x>canvas.width)p.x=0; if(p.x<0)p.x=canvas.width;
    if(p.y>canvas.height)p.y=0; if(p.y<0)p.y=canvas.height;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle="hsl(270,70%,80%)";
    ctx.fill();
  });
  requestAnimationFrame(animate);
}
animate();
window.addEventListener('resize',()=>{canvas.width=window.innerWidth; canvas.height=window.innerHeight;});

// CURSOR GLOW ROXO
const cursor = document.createElement("div");
cursor.style.width="20px";
cursor.style.height="20px";
cursor.style.border="2px solid #8a2be2";
cursor.style.borderRadius="50%";
cursor.style.position="fixed";
cursor.style.pointerEvents="none";
cursor.style.transition="transform 0.1s, background 0.2s";
cursor.style.zIndex="10000";
document.body.appendChild(cursor);
document.addEventListener("mousemove", e=>{
  cursor.style.left=e.clientX-10+"px";
  cursor.style.top=e.clientY-10+"px";
});

// BARRAS DE HABILIDADES ANIMADAS
const skillObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const bars = entry.target.querySelectorAll('.bar div');
      bars.forEach(skill=>{
        const targetWidth=parseInt(skill.getAttribute('data-width'));
        let currentWidth=0;
        function fillBar(){
          if(currentWidth<targetWidth){
            currentWidth+=1;
            skill.style.width=currentWidth+"%";
            requestAnimationFrame(fillBar);
          }
        }
        fillBar();
      });
      skillObserver.unobserve(entry.target);
    }
  });
},{threshold:0.5});
document.querySelectorAll('.skills-section, #habilidades').forEach(section=>skillObserver.observe(section));

// PROJETOS ANIMADOS (MINIMALISTA)
const projectObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const projects = entry.target.querySelectorAll('.project');
      projects.forEach(proj => {
        proj.classList.add('visible'); // apenas fade + leve zoom
      });
      projectObserver.unobserve(entry.target);
    }
  });
},{threshold:0.2});
document.querySelectorAll('#projetos').forEach(section=>projectObserver.observe(section));