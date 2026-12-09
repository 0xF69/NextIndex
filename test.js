const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync(require('node:path').join(__dirname, 'index.html'),'utf8').match(/<script>([\s\S]+)<\/script>/)[1];
const el={};for(const [k,value] of Object.entries({search:'',category:'',sort:'score',watch:'',cards:'',status:''}))el[k]={value,evt:{},addEventListener(k,f){this.evt[k]=f},setAttribute(k,v){this[k]=v},querySelector(){return null}};
let data={};const ctx={document:{getElementById:k=>el[k]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v}};
vm.runInNewContext(s,ctx);assert.match(el.status.textContent,/6 项/);assert.match(el.cards.innerHTML,/Frame Draft/);
el.search.value='分镜';el.search.evt.input();assert.match(el.status.textContent,/1 项/);el.category.value='工程';el.category.evt.change();assert.match(el.status.textContent,/0 项/);
el.search.value='';el.category.value='';el.sort.value='age';el.sort.evt.change();assert(el.cards.innerHTML.indexOf('Field Notes')<el.cards.innerHTML.indexOf('Frame Draft'));
el.cards.evt.click({target:{closest:()=>({dataset:{id:'frame'}})}});el.watch.evt.click();assert.match(el.status.textContent,/1 项/);assert.equal(data['nextindex-watch-v1'],'["frame"]');
vm.runInNewContext(s,{...ctx});assert.match(el.cards.innerHTML,/已收藏/);console.log('PASS: initial, search, category, sort, save, watchlist, reload');
