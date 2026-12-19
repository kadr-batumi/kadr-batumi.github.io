/* Approved fixed international starting prices, 2026-12-19.
   GEL remains in products.js; RUB and USD are whole currency units. */
(() => {
  'use strict';
  const key='kadr-currency-v1', codes=['GEL','RUB','USD'];
  const prices=Object.freeze({
    S0:[1000,12], S1:[1700,20], S2:[3300,40], S3:[1300,16],
    S4:[2700,32], S5:[1000,12], S6:[2700,32], S7:[6600,80],
    S8:[6600,80], S9:[5000,60], S10:[4000,50], S11:[1700,20],
    S12:[8500,100], S13:[22000,250], S14:[40000,500], S15:[50000,600],
    S16:[80000,960], S17:[8500,100], S18:[10000,125], S19:[30000,350],
    S20:[66000,800], S21:[3300,40], S22:[4000,50]
  });
  const promo=new Set(['S12','S13','S14','S18','S19','S20']);
  const lang=document.documentElement.lang;
  const copy=({
    ru:{label:'Валюта',names:['Лари','Рубли','Доллары США'],preferred:'Предпочтительная валюта для индивидуальных услуг: '},
    en:{label:'Currency',names:['Georgian lari','Russian rubles','US dollars'],preferred:'Preferred currency for custom services: '},
    ka:{label:'ვალუტა',names:['ლარი','რუბლი','აშშ დოლარი'],preferred:'ინდივიდუალური მომსახურების სასურველი ვალუტა: '}
  })[lang]||{label:'Currency',names:codes,preferred:'Preferred currency: '};
  function read(){try{const v=localStorage.getItem(key);return codes.includes(v)?v:'GEL'}catch{return 'GEL'}}
  let current=read();
  function save(v){current=v;try{localStorage.setItem(key,v)}catch{}}
  const url=new URL(location.href), requested=url.searchParams.get('currency');
  if(codes.includes(requested))save(requested);
  function select(v){
    if(!codes.includes(v))return;
    save(v);
    syncUrl();
    window.dispatchEvent(new Event('kadr-currency-change'));
  }
  function syncUrl(){
    const u=new URL(location.href);
    if(u.searchParams.has('currency')&&u.searchParams.get('currency')!==current){
      u.searchParams.set('currency',current);history.replaceState(history.state,'',u.href);
    }
  }
  function remote(id){return Object.prototype.hasOwnProperty.call(prices,id)}
  function amount(p,regular=false,currency=current){
    if(!remote(p.id)||currency==='GEL'){
      const base=(p.originalTiers||p.tiers)[0][1]/100;
      return !regular&&promo.has(p.id)&&kadrSeasonalActive()?base*0.8:base;
    }
    const base=prices[p.id][currency==='RUB'?0:1];
    return !regular&&promo.has(p.id)&&kadrSeasonalActive()?base*0.8:base;
  }
  function format(n,currency=current,iso=false){
    const v=n.toLocaleString(lang==='en'?'en-US':lang==='ka'?'ka-GE':'ru-RU',{maximumFractionDigits:2});
    return iso?v+' '+currency:currency==='USD'?'$'+v:v+' '+(currency==='RUB'?'₽':'₾');
  }
  function product(p,regular=false,iso=false){return format(amount(p,regular),remote(p.id)?current:'GEL',iso)}
  function controls(disabled=false){
    for(const group of document.querySelectorAll('[data-currency-control]')){
      if(!group.childElementCount){
        group.setAttribute('role','group');group.setAttribute('aria-label',copy.label);
        codes.forEach((code,i)=>{
          const button=document.createElement('button');button.type='button';button.dataset.currency=code;
          button.textContent=['₾','₽','$'][i];button.setAttribute('aria-label',copy.names[i]+' ('+code+')');button.title=copy.names[i];
          button.addEventListener('click',()=>{if(group.dataset.currencyLocked!=='true')select(code)});group.append(button);
        });
        group.hidden=false;
      }
      group.dataset.currencyLocked=String(disabled);
      for(const b of group.querySelectorAll('button')){
        b.disabled=disabled&&b.dataset.currency!=='GEL';
        b.setAttribute('aria-pressed',String(b.dataset.currency===(disabled?'GEL':current)));
      }
    }
    // Catalog-wide contact links inherit the selected remote currency only
    // while a remote direction is active; general printing contacts stay unchanged.
    if(document.getElementById('filters'))for(const a of document.querySelectorAll('a[href^="https://wa.me/"]')){
      if(!a.dataset.currencyWa)a.dataset.currencyWa=a.getAttribute('href');
      const u=new URL(a.dataset.currencyWa);
      if(!disabled)u.searchParams.set('text',(u.searchParams.get('text')||'')+'\n\n'+copy.preferred+current);
      a.href=u.href;
    }
  }
  function landing(){
    const scope=document.querySelector('[data-currency-landing]');
    if(!scope)return;
    controls(false);
    for(const el of document.querySelectorAll('[data-currency-sku]')){
      const p=products.find(x=>x.id===el.dataset.currencySku);if(!p)continue;
      const isOffer=el.dataset.currencyPrice==='offer';
      el.textContent=isOffer&&!kadrSeasonalActive()?'—':product(p,!isOffer);
    }
    for(const el of document.querySelectorAll('[data-currency-offer-column]'))el.hidden=!kadrSeasonalActive();
    for(const a of document.querySelectorAll('a[data-currency-wa]')){
      const u=new URL(a.dataset.currencyWa);u.searchParams.set('text',(u.searchParams.get('text')||'')+'\n\n'+copy.preferred+current);a.href=u.href;
    }
  }
  window.KadrCurrency={key,prices,remote,amount,format,product,select,controls,landing,get current(){return current},preferred:()=>copy.preferred+current};
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null){current=read();syncUrl();window.dispatchEvent(new Event('kadr-currency-change'))}});
  window.addEventListener('pageshow',()=>{const v=read();if(v!==current){current=v;syncUrl();window.dispatchEvent(new Event('kadr-currency-change'))}landing()});
  window.addEventListener('kadr-currency-change',landing);
  document.addEventListener('DOMContentLoaded',landing);
})();
