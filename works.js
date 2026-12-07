(()=>{'use strict';
const section=document.querySelector('.works-home');if(!section)return;
const viewport=section.querySelector('.works-viewport'),track=section.querySelector('.works-track');
const lang=document.documentElement.lang;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const labels={ru:['Открыть работу','Закрыть'],en:['View work','Close'],ka:['ნამუშევრის ნახვა','დახურვა']}[lang]||['View work','Close'];
let photos=[],cycle=0,frame=0,last=0,position=0,visible=false,dragging=false,lightbox=null;
function openPhoto(photo,button){if(!lightbox){lightbox=document.createElement('dialog');lightbox.className='works-lightbox';lightbox.innerHTML='<img alt=""><button type="button"></button>';lightbox.querySelector('button').setAttribute('aria-label',labels[1]);lightbox.querySelector('button').onclick=()=>lightbox.close();lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});document.body.append(lightbox)}const img=lightbox.querySelector('img');img.src=photo.src;img.alt=photo.alt||'';if(!lightbox.open){lightbox.showModal();if(button.matches(":focus-visible")===false)lightbox.querySelector("button").blur();lightbox.addEventListener('close',()=>button.focus({preventScroll:true}),{once:true})}}
function tile(photo,clone){const b=document.createElement('button');b.type='button';b.className='works-tile';b.setAttribute('aria-label',photo.alt||labels[0]);if(clone)b.tabIndex=-1;const img=document.createElement('img');img.src=photo.src;img.alt=photo.alt||'';img.width=600;img.height=600;img.draggable=false;img.loading='lazy';img.decoding='async';b.append(img);b.addEventListener('click',()=>openPhoto(photo,b));return b}
function measure(){if(!photos.length)return;const first=track.children[0],next=track.children[photos.length];cycle=next?next.offsetLeft-first.offsetLeft:0;if(cycle){position=cycle;viewport.scrollLeft=position}}
function tick(now){frame=0;if(!visible||document.hidden||reduced.matches)return;const delta=last?Math.min(40,now-last):0;last=now;if(cycle&&!dragging&&!(lightbox&&lightbox.open)){position-=delta*.025;normalize();viewport.scrollLeft=position}frame=requestAnimationFrame(tick)}
function start(){if(!frame&&visible&&!document.hidden&&!reduced.matches){last=0;frame=requestAnimationFrame(tick)}}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0}
let pointer=null, suppressClick=false;
function normalize(){if(!cycle)return;while(position<cycle)position+=cycle;while(position>=2*cycle)position-=cycle}
function finish(e){if(!pointer||pointer.id!==e.pointerId)return;const moved=pointer.moved;pointer=null;dragging=false;viewport.classList.remove('is-dragging');if(viewport.hasPointerCapture(e.pointerId))viewport.releasePointerCapture(e.pointerId);suppressClick=moved||e.type==='pointercancel';last=0;start()}
viewport.addEventListener('pointerdown',e=>{if(pointer||!e.isPrimary||e.button!==0)return;suppressClick=false;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};dragging=true;viewport.classList.add('is-dragging')});
window.addEventListener('pointermove',e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x;if(!pointer.moved&&Math.abs(dx)<5)return;if(!pointer.moved){pointer.moved=true;viewport.setPointerCapture(e.pointerId)}position-=dx;normalize();viewport.scrollLeft=position;pointer.x=e.clientX;if(e.cancelable)e.preventDefault()},{passive:false});
window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',finish);
viewport.addEventListener('lostpointercapture',finish);
viewport.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();suppressClick=false}},true);
viewport.addEventListener('dragstart',e=>e.preventDefault());viewport.addEventListener('contextmenu',e=>e.preventDefault());
viewport.addEventListener('wheel',e=>{if(!e.deltaX||!cycle)return;e.preventDefault();position+=e.deltaX;normalize();viewport.scrollLeft=position},{passive:false});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches)stop();else start()});
fetch('/assets/works/manifest.json?v=3').then(r=>{if(!r.ok)throw Error('portfolio unavailable');return r.json()}).then(data=>{if(!Array.isArray(data))return;photos=data.filter(p=>p&&typeof p.src==='string'&&/^\/assets\/works\/[a-zA-Z0-9._-]+\.(webp|jpg|jpeg|png)$/i.test(p.src)).map(p=>({src:p.src,alt:typeof p.alt==='object'?p.alt[lang]||p.alt.ru||'':typeof p.alt==='string'?p.alt:''}));if(!photos.length)return;section.hidden=false;const copies=photos.length>1?Math.max(3,Math.ceil(12/photos.length)+2):1;for(let n=0;n<copies;n++)photos.forEach(p=>track.append(tile(p,n>0)));if(copies>1){measure();if(window.ResizeObserver)new ResizeObserver(measure).observe(viewport);else window.addEventListener('resize',measure);if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)start();else stop()},{threshold:0.01}).observe(section);else{visible=true;start()}}}).catch(()=>{});
})();
