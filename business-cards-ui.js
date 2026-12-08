/* D-023 business-card configuration. Shared across RU, EN and KA. */
function kadrBusinessCartLine(p,q,trash){
 const t=kadrBusinessText,cost=kadrBusinessTotal(p,q),valid=q>=10;
 return '<div class="cartline compact-line bc-cartline"><div class="line-name"><strong>'+p.name+'</strong><small>'+p.desc+'</small></div><button type="button" class="remove-line" aria-label="'+t.remove+'" onclick="remove(\''+p.id+'\')">'+trash+'</button><div class="line-prices"><small>'+t.run+'</small><strong id="cost-'+p.id+'">'+(cost===null?(valid?t.quote:t.min):money(cost))+'</strong></div><div class="qty-controls bc-qty"><button type="button" aria-label="'+t.decrease+'" '+(q<=10?'disabled':'')+' onclick="set(\''+p.id+'\',Math.max(10,cart[\''+p.id+'\']-1))">−</button><input aria-label="'+t.qty+'" type="number" inputmode="numeric" min="10" step="1" value="'+q+'" oninput="this.setCustomValidity(\'\')" onchange="kadrBusinessEdit(this,\''+p.id+'\')"><button type="button" aria-label="'+t.increase+'" '+(q===Number.MAX_SAFE_INTEGER?'disabled':'')+' onclick="set(\''+p.id+'\',Math.max(10,cart[\''+p.id+'\']+1))">+</button></div></div>';
}
function kadrBusinessEdit(input,id){const q=Number(input.value);if(!Number.isSafeInteger(q)||q<10){input.value=cart[id];input.setCustomValidity(kadrBusinessText.invalid);input.reportValidity();input.setCustomValidity('');return}set(id,q)}
document.addEventListener('DOMContentLoaded',()=>{
 const card=document.querySelector('[data-business-card]'),dialog=document.querySelector('.bc-dialog');if(!card||!dialog)return;
 const open=card.querySelector('[data-bc-open]'),close=dialog.querySelector('.bc-close'),qty=dialog.querySelector('[data-bc-qty]'),output=dialog.querySelector('[data-bc-total]'),action=dialog.querySelector('[data-bc-add]'),state=dialog.querySelector('[data-bc-state]'),summary=dialog.querySelector('[data-bc-summary]'),t=kadrBusinessText;
 qty.addEventListener('pointerdown',()=>qty.classList.add('bc-pointer-focus'));qty.addEventListener('keydown',e=>{if(e.key==='Tab')qty.classList.remove('bc-pointer-focus')});qty.addEventListener('blur',()=>qty.classList.remove('bc-pointer-focus'));
 const radios=name=>Array.from(dialog.querySelectorAll('input[name="'+name+'"]'));
 const value=name=>radios(name).find(n=>n.checked)?.value;
 function select(name,v){radios(name).forEach(n=>n.checked=n.value===String(v))}
 function variant(){return products.find(p=>p.businessCard&&p.material===value('bc-material')&&p.sides===Number(value('bc-sides')))}
 function valid(q){return Number.isSafeInteger(q)&&q>=10}
 function refresh(){const p=variant(),q=Number(qty.value),ok=!!p&&valid(q),cost=ok?kadrBusinessTotal(p,q):null;output.textContent=!ok?t.min:cost===null?t.quote:money(cost);summary.textContent=ok?q+' '+p.unit:'';action.disabled=!ok;action.textContent=ok&&cart[p.id]?(q>1000?t.quoteAction:t.update):ok&&q>1000?t.quoteAction:t.add;const present=!!p&&!!cart[p.id];state.textContent=present?({ru:'Уже есть в корзине',en:'Already in cart',ka:'უკვე კალათაშია'}[document.documentElement.lang]||'Already in cart'):'';state.hidden=!present;card.classList.toggle('in-cart',products.some(p=>p.businessCard&&cart[p.id]));dialog.querySelectorAll('[data-bc-preset]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.bcPreset)===q)));qty.setAttribute('aria-invalid',String(!ok))}
 function choose(){const p=variant();if(p&&cart[p.id])qty.value=cart[p.id];refresh()}
 [...radios('bc-material'),...radios('bc-sides')].forEach(n=>n.addEventListener('change',choose));qty.addEventListener('input',refresh);
 dialog.querySelectorAll('[data-bc-preset]').forEach(b=>b.addEventListener('click',()=>{qty.value=b.dataset.bcPreset;refresh()}));
 open.disabled=false;open.addEventListener('click',()=>{refresh();dialog.showModal();document.documentElement.classList.add('bc-modal-open')});
 close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{document.documentElement.classList.remove('bc-modal-open');open.focus({preventScroll:true})});
 action.addEventListener('click',()=>{const p=variant(),q=Number(qty.value);if(!p||!valid(q))return;const diff=q-(cart[p.id]||0);if(diff)window.kadrTrack?.(diff>0?'add_to_cart':'remove_from_cart',{currency:'GEL',items:[{item_id:p.id,item_name:p.name,quantity:Math.abs(diff)}]});set(p.id,q);refresh();dialog.close();if(typeof hideNotice==='function'&&document.getElementById('notice')){const notice=document.getElementById('notice');notice.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(hideNotice,3500)}});
 const initial=products.find(p=>p.businessCard&&p.id===window.kadrBusinessDeepLink)||products.find(p=>p.businessCard&&cart[p.id]);if(initial){select('bc-material',initial.material);select('bc-sides',initial.sides);if(cart[initial.id])qty.value=cart[initial.id]}
 window.addEventListener('storage',refresh);window.addEventListener('pageshow',refresh);refresh();
});
