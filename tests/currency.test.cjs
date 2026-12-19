const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const expected=[[1000,12],[1700,20],[3300,40],[1300,16],[2700,32],[1000,12],[2700,32],[6600,80],[6600,80],[5000,60],[4000,50],[1700,20],[8500,100],[22000,250],[40000,500],[50000,600],[80000,960],[8500,100],[10000,125],[30000,350],[66000,800],[3300,40],[4000,50]];
const gel=[30,50,100,40,80,30,80,200,200,150,120,50,250,650,1200,1500,2400,250,300,900,2000,100,120], promo=[12,13,14,18,19,20];
let n=0; const eq=(a,b)=>{assert.equal(a,b);n++};
for(const lang of ['ru','en','ka'])for(const active of [true,false]){
 const cache={'kadr-cart-v1':JSON.stringify({PH10:20,S0:1,S12:1,S22:1})};
 const listeners={}, nodes=Object.fromEntries(['cart','basket-link','total','request-note','checkout','order','comment','undo'].map(id=>[id,{hidden:false,textContent:'',innerHTML:'',value:'',parentElement:{setAttribute(){}}}]));
 let sent='',replaced='';
 const document={documentElement:{lang},getElementById:id=>nodes[id]||null,querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){}};
 const location={href:'https://kadr-batumi.github.io/'+(lang==='ru'?'':lang+'/')+'catalog.html?currency=USD#web',hash:'#web',search:'?currency=USD',assign:u=>sent=u,reload(){},replace(){}};
 const window={location,addEventListener:(type,fn)=>(listeners[type]||=[]).push(fn),dispatchEvent:e=>(listeners[e.type]||[]).forEach(f=>f(e))};window.parent=window;
 const localStorage={getItem:k=>cache[k]??null,setItem:(k,v)=>cache[k]=v,removeItem:k=>delete cache[k]};
 const sessionStorage={getItem:()=>null,setItem(){}};
 const now=Date.parse(active?'2026-12-31T23:59:59+04:00':'2027-01-01T00:00:00+04:00');
 class FixedDate extends Date{static now(){return now}}
 const ctx=vm.createContext({document,window,location,localStorage,sessionStorage,URL,URLSearchParams,Event:class{constructor(type){this.type=type}},Date:FixedDate,history:{state:null,replaceState(a,b,u){replaced=String(u)}},setTimeout:()=>0,clearTimeout(){}});
 vm.runInContext(['products.js','currency.js','cart-core.js'].map(read).join('\n')+'\nwindow.api={products,totals,renderCart,sendOrder,choose};',ctx);
 const c=window.KadrCurrency,api=window.api;
 eq(c.current,'USD');api.choose(0,'photo');eq(replaced,location.href.replace('#web','#photo'));
 for(let i=0;i<23;i++){
   const p=api.products.find(p=>p.id==='S'+i);
   for(const [currency,base] of [['GEL',gel[i]],['RUB',expected[i][0]],['USD',expected[i][1]]]){
     eq(c.amount(p,true,currency),base);
     eq(c.amount(p,false,currency),active&&promo.includes(i)?base*.8:base);
   }
 }
 for(const currency of ['GEL','USD','RUB']){
   c.select(currency);eq(c.current,currency);eq(cache['kadr-currency-v1'],currency);
   eq(api.totals().sum,1000);api.sendOrder();
   const message=decodeURIComponent(sent);
   eq(message.includes('10'+(lang==='en'?'.':',')+'00 GEL'),true);
   eq(message.includes('[S12]'),true);eq(message.includes(currency),true);
   eq(message.includes(c.product(api.products.find(p=>p.id==='S12'),false,true)),true);
   eq(message.includes(c.preferred()),true);
 }
 cache['kadr-currency-v1']='RUB';listeners.storage.forEach(fn=>fn({key:'kadr-currency-v1',newValue:'RUB'}));eq(c.current,'RUB');eq(replaced,location.href.replace('currency=USD','currency=RUB'));
 eq(api.totals().sum,1000);
}
console.log('Currency price, promotion boundary, cart, storage and WhatsApp checks:',n);
