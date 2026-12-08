// Run: node tests/business-cards-ui.test.cjs
const fs=require('node:fs'),path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const testUi=function testUi(prod,ui){
 let checks=0;const assert=(ok,msg)=>{checks++;if(!ok)throw Error(msg)};
 for(const lang of ["ru","en","ka"]){
  function node(value=""){return{value,textContent:"",hidden:false,disabled:false,dataset:{},events:{},attrs:{},addEventListener(type,fn){this.events[type]=fn},setAttribute(k,v){this.attrs[k]=v}}}
  const material=node("A4HEAVY"),sides=node("1"),qty=node("10"),total=node(),action=node(),state=node(),summary=node(),presets=[10,20,50,100,200,500,1000].map(q=>{const n=node();n.dataset.bcPreset=String(q);return n});
  const nodes={"[data-bc-material]":material,"[data-bc-sides]":sides,"[data-bc-qty]":qty,"[data-bc-total]":total,"[data-bc-add]":action,"[data-bc-state]":state,"[data-bc-summary]":summary};
  const card={querySelector:s=>nodes[s],querySelectorAll:()=>presets,classList:{toggle(){}}};let init;const doc={documentElement:{lang},querySelector:()=>card,getElementById:()=>null,addEventListener:(type,fn)=>{if(type==="DOMContentLoaded")init=fn}};const cart={};const events=[];const win={addEventListener(){},kadrTrack:(...a)=>events.push(a)};
  const money=c=>(c/100).toFixed(2).replace(".",",")+" ₾";
  new Function("document","window","cart","set","money",prod+"\n"+ui)(doc,win,cart,(id,q)=>{cart[id]=q},money);init();
  assert(total.textContent===money(1620)&&!action.disabled,lang+" initial");
  qty.value="9";qty.events.input();assert(action.disabled,lang+" min");
  qty.value="75";sides.value="2";sides.events.change();assert(total.textContent===money(3510)&&summary.textContent.includes("75"),lang+" gloss2 interpolation");
  action.events.click();assert(cart["BUS-GLS-240-2S"]===75,lang+" add configured");
  material.value="CARD-300";sides.value="1";sides.events.change();assert(total.textContent===money(3250),lang+" matte1");
  presets[3].events.click();assert(total.textContent===money(3500)&&presets[3].attrs["aria-pressed"]==="true",lang+" preset");
  qty.value="1001";qty.events.input();assert(!action.disabled&&!total.textContent.includes("₾"),lang+" custom quote");action.events.click();assert(cart.BUS===1001,lang+" quote add");
  material.value="A4HEAVY";sides.value="2";sides.events.change();assert(String(qty.value)==="75",lang+" reload existing variant");
  qty.value="80";qty.events.input();action.events.click();assert(cart["BUS-GLS-240-2S"]===80&&events.at(-1)[1].items[0].quantity===5,lang+" update existing");
 }return checks;
};console.log('Business card UI event checks passed:',testUi(read('products.js'),read('business-cards-ui.js')));
