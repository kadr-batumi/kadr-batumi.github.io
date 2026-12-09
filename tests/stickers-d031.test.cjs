const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const prefix=['products.js','business-cards-ui.js','print-tariff.js','print-engine.js','print-ui.js','sticker.js'].map(read).join('\n');
for(const [lang,file] of [['ru','cart.js'],['en','en/cart.js'],['ka','ka/cart.js']]){
 const nodes=Object.fromEntries(['cart','basket-link','total','request-note','checkout','order','comment','undo'].map(id=>[id,{hidden:false,textContent:'',innerHTML:'',value:'',parentElement:{setAttribute(){}}}]));
 const listeners={},cache={'kadr-cart-v1':JSON.stringify({'ST-A4':3})};let sent='';
 const document={documentElement:{lang},getElementById:id=>nodes[id]||null,querySelectorAll:()=>[],addEventListener(){}};
 const location={hash:'',search:'',assign:u=>sent=u,replace(){}};
 const window={location,addEventListener:(type,fn)=>(listeners[type]||=[]).push(fn)};window.parent=window;
 const localStorage={getItem:k=>cache[k]??null,setItem:(k,v)=>cache[k]=v,removeItem:k=>delete cache[k]};
 const sessionStorage={getItem:()=>null,setItem(){}};
 const api=new Function('document','window','localStorage','sessionStorage','location','setTimeout','clearTimeout',prefix+'\n'+read(file)+'\nreturn {StickerEngine,stickerSave,stickerRead,stickerRemove,totals,renderCart,sendOrder,get:()=>stickerOrders};')(document,window,localStorage,sessionStorage,location,()=>0,()=>{});
 const c=api.StickerEngine.calculate;
 assert.equal(api.totals().sum,0,'legacy sticker cannot silently reprice');
 assert.ok(api.totals().requests[0].includes('ST-A4'));
 const cases=[['ST-A4',300],['ST-V-A4',500],['ST-PACK-S',550],['ST-V-S',750]];
 for(const [sku,price] of cases)assert.equal(c({sku,width:40,height:40,quantity:1}).total,price,lang+' '+sku);
 assert.equal(c({sku:'ST-A4',quantity:5}).total,1450);
 assert.equal(c({sku:'ST-V-A4',quantity:5}).total,2400);
 const x=c({sku:'ST-V-S',width:40,height:40,quantity:200});
 assert.deepEqual([x.layout.cols,x.layout.rows,x.sheets,x.lines,x.printTotal,x.cutTotal,x.total],[4,6,9,172,4000,1950,5950]);
 assert.equal(c({sku:'ST-PACK-C',width:40,height:40,quantity:1}).minimum,700);
 assert.equal(c({sku:'ST-V-C',width:40,height:40,quantity:1}).minimum,1000);
 for(const x of [0,14,284])assert.equal(c({sku:'ST-PACK-S',width:x,height:40,quantity:2}),null);
 assert.equal(c({sku:'__proto__',quantity:1}),null);
 assert.equal(c({sku:'ST-PACK-S',width:196,height:283,quantity:1}).sheets,1);
 assert.equal(c({sku:'ST-PACK-S',width:283,height:196,quantity:1}).sheets,1);
 for(const sku of ['ST-A4','ST-V-A4','ST-PACK-S','ST-V-S']){let prior=0;for(let q=1;q<=250;q++){const price=c({sku,quantity:q,width:40,height:40}).total;assert.ok(price>=prior,lang+' '+sku+' '+q);prior=price}}
 assert.equal(api.stickerSave([x]),true);api.renderCart();assert.ok(nodes.cart.innerHTML.includes('59,50 ₾'));
 assert.equal(api.totals().sum,5950);assert.equal(nodes['basket-link'].textContent,2);
 api.sendOrder();assert.ok(decodeURIComponent(sent).includes('[ST-V-S]'));assert.ok(decodeURIComponent(sent).includes('59,50 ₾'));
 assert.equal(api.stickerRead(cache['kadr-sticker-v1'])[0].total,5950);
 assert.equal(api.stickerRead(JSON.stringify([{...x,total:50}])).length,0);
 const quote=c({sku:'ST-V-C',width:40,height:40,quantity:20});api.stickerSave([x,quote]);assert.equal(api.totals().sum,5950);assert.ok(api.totals().requests.some(z=>z.includes('[ST-V-C]')));
 api.stickerRemove(0);assert.equal(api.totals().sum,0);
 listeners.storage.forEach(fn=>fn({key:'kadr-sticker-v1',newValue:JSON.stringify([x])}));assert.equal(api.get().length,1);
 const html=read(lang==='ru'?'catalog.html':lang+'/catalog.html');assert.equal((html.match(/data-sticker-card=/g)||[]).length,3);assert.ok(html.includes('/sticker.js?v=1'));
}
console.log('D-031 sticker calculator, cart and locale checks passed');
