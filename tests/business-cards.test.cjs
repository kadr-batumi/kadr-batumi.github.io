// Run: node tests/business-cards.test.cjs
const fs=require('node:fs');const path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const testCore=(prod,ui,carts)=>{
 const expected=[[1800,2500,3000,3500,6500,14000,27000],[2160,3000,3600,4200,7800,16800,32400],[1620,2250,2700,3150,5850,12600,24300],[1944,2700,3240,3780,7020,15120,29160]], points=[10,20,50,100,200,500,1000], ids=["BUS","BUS-MAT-300-2S","BUS-GLS-240-1S","BUS-GLS-240-2S"];
 let checks=0;const assert=(ok,msg)=>{checks++;if(!ok)throw Error(msg)};
 for(const [lang,path] of [["ru","cart.js"],["en","en/cart.js"],["ka","ka/cart.js"]]){
  const nodes=Object.fromEntries(["cart","basket-link","total","request-note","checkout","order","comment","undo"].map(id=>[id,{hidden:false,textContent:"",innerHTML:"",value:"",parentElement:{setAttribute(){}}}]));
  const listeners={};let sent="";const cache={"kadr-cart-v1":JSON.stringify({BC:7,"BUS-GLS-200-2S":75,PH10:50,S0:1})};
  const document={documentElement:{lang},getElementById:id=>nodes[id]||null,querySelectorAll:()=>[],addEventListener(){}};
  const location={hash:"",search:"",assign:u=>{sent=u},replace(){}};
  const window={location,addEventListener:(type,fn)=>{(listeners[type]||=[]).push(fn)}};window.parent=window;
  const localStorage={getItem:k=>cache[k]??null,setItem:(k,v)=>{cache[k]=v},removeItem:k=>{delete cache[k]}};
  const sessionStorage={getItem:()=>null,setItem(){}};
  const api=new Function("document","window","localStorage","sessionStorage","location","setTimeout","clearTimeout",prod+"\n"+ui+"\n"+carts[path]+"\nreturn {products,kadrBusinessTotal,kadrReadCart,kadrBusinessSku,totals,set,sendOrder,remove,restore,getCart:()=>cart};")(document,window,localStorage,sessionStorage,location,()=>0,()=>{});
  for(let i=0;i<4;i++){const p=api.products.find(p=>p.id===ids[i]);assert(!!p&&p.businessCard,"missing variant "+lang);let last=0;for(let q=10;q<=1000;q++){const j=points.findIndex(n=>n>=q);const exp=points[j]===q?expected[i][j]:Math.round(expected[i][j-1]+(q-points[j-1])*(expected[i][j]-expected[i][j-1])/(points[j]-points[j-1]));const val=api.kadrBusinessTotal(p,q);assert(val===exp&&val>=last,lang+" "+p.id+" "+q+" "+val+" expected "+exp);last=val}for(const q of [1,9,1001,10.5,NaN])assert(api.kadrBusinessTotal(p,q)===null,"invalid total "+q)}
  assert(api.getCart().BUS===7&&api.getCart()["BUS-GLS-240-2S"]===75,"legacy migration");assert(api.totals().invalid&&nodes.order.disabled,"min blocks order");api.sendOrder();assert(!sent,"invalid cart sent");
  api.set("BUS",75);assert(api.getCart().BUS===75&&api.totals().sum===3250+3510+2495,"mixed cart sum");
  api.sendOrder();let msg=decodeURIComponent(sent);assert(msg.includes("[BUS]")&&msg.includes("[BUS-GLS-240-2S]")&&msg.includes("[PH10]")&&msg.includes("[S0]")&&msg.includes("75"),"message codes");
  api.set("BUS",1001);const quote=api.totals();assert(quote.sum===3510+2495&&quote.requests.some(x=>x.includes("[BUS]")&&x.includes("1001")),"quote exclusion");
  api.set("BUS",9);assert(api.getCart().BUS===1001,"min mutation");api.remove("BUS");assert(!api.getCart().BUS,"remove");api.restore();assert(api.getCart().BUS===1001,"restore quote");
  const next={"BUS-MAT-300-2S":100,PH10:50};listeners.storage.forEach(fn=>fn({key:"kadr-cart-v1",newValue:JSON.stringify(next)}));assert(api.getCart()["BUS-MAT-300-2S"]===100&&api.totals().sum===4200+2495,"storage sync");
  assert(nodes.cart.innerHTML.includes("BUS-MAT-300-2S")&&nodes.cart.innerHTML.includes("bc-cartline"),"basket markup");
  assert(api.kadrReadCart({BC:20,BUS:50}).cart.BUS===50,"canonical precedence");
 }
 return checks;
};
const carts=Object.fromEntries(['cart.js','en/cart.js','ka/cart.js'].map(p=>[p,read('cart-core.js')]));console.log('Business card checks passed:',testCore(read('products.js'),read('business-cards-ui.js'),carts));
