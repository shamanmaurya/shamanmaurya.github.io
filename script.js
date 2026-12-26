document.documentElement.classList.add('js');
const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('on')));
document.querySelectorAll('.card').forEach(c=>o.observe(c));
const t=document.querySelector('.type');
if(t){const w=['> learning cloud computing','> exploring Linux','> building with Python','> studying networks'];let i=0,n=0,d=1;
(function k(){n+=d;t.textContent=w[i].slice(0,n)+'_';let s=d>0?70:35;if(n==w[i].length){d=-1;s=1400}else if(n==0){d=1;i=(i+1)%w.length}setTimeout(k,s)})()}