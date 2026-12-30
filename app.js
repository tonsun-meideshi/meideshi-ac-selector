const DATA={
 units:{large:['A1','A5','A6','A9','B1','B5','B6','B9'],small:['A2','A3','A7','A8','B2','B3','B7','B8']},
 pricing:{large2_18:{equipment:{wall:66000,duct:73000},installation:{wall:76000,duct:100500}},large19:{equipment:{wall:68500,duct:76000},installation:{wall:76000,duct:100500}},small:{equipment:{wall:46000,duct:48500},installation:{wall:52500,duct:71400}}},
 upgrades:{good:{large:{equipment:29000,installation:25200},small:{equipment:29000,installation:20200}},dry:{equipment:29000,installation:7600},full:{equipment:29000,installation:7500}},
 erv:[{id:'hitachi',name:'日立 KPI-152Y',img:'erv-hitachi.png',note:'150 m³/h級',spec:'規格：150 m³/h級全熱交換機；外觀尺寸 580×808×264 mm（寬×深×高）',feature:'優點：不開窗也能引進新鮮外氣、排出濁氣並回收能量，減少悶味與二氧化碳累積。'}],
 dehum:[{id:'hitachi',name:'日立 RDI-360DX',img:'dehum-hitachi.png',note:'吊隱型18 L／日',spec:'規格：吊隱型、除濕量18 L／日、276 W、EF 2.72；外觀尺寸 690×270×520 mm（寬×高×深）',feature:'優點：吊隱式全室除濕 18 L／日；天涼或梅雨季不用開冷氣也能控濕，降低霉味與衣物家具受潮。'}]
};
const state={unit:'A2',floor:9,type:'wall',tier:'full',erv:'hitachi',dehum:'hitachi'};
let quoteOrderNo='',downloadCount=0;const confirmed=new Set();function clearQuoteKeep(){quoteOrderNo='';const p=document.getElementById('quotePreview');if(p)p.hidden=true;const w=document.getElementById('quoteImageWrap');if(w)w.hidden=true}
function clearQuote(){confirmed.clear();quoteOrderNo='';const p=document.getElementById('quotePreview');if(p)p.hidden=true;const w=document.getElementById('quoteImageWrap');if(w)w.hidden=true;const img=document.getElementById('quoteImage');if(img)img.removeAttribute('src');const link=document.getElementById('quoteDownloadLink');if(link){link.href='#';link.removeAttribute('download')}const t=document.getElementById('quotePreviewText');if(t)t.innerHTML='';const st=document.getElementById('copyStatus');if(st)st.textContent=''}
const $=id=>document.getElementById(id);
const money=n=>'NT$ '+n.toLocaleString('zh-TW');
const assets=window.MEIDESHI_ASSETS||{};
$('heroImage').src=assets.hero||'';
function category(){return DATA.units.large.includes(state.unit)?'large':'small'}
function priceKey(){return category()==='small'?'small':(state.floor===19?'large19':'large2_18')}
function calc(tier=state.tier){
 const base=DATA.pricing[priceKey()];
 let equipment=base.equipment[state.type],installation=base.installation[state.type];
 if(tier==='good'||tier==='full'){const u=DATA.upgrades.good[category()];equipment+=u.equipment;installation+=u.installation}
 if(tier==='dry'){equipment+=DATA.upgrades.dry.equipment;installation+=(category()==='large'&&state.type==='wall')?7500:7600}
 if(tier==='full'){equipment+=DATA.upgrades.full.equipment;installation+=(category()==='large'&&state.type==='wall')?7500:7600}
 const discount=tier==='good'||tier==='dry'?2000:tier==='full'?6000:0;equipment-=discount;
 return{equipment,installation,discount,total:equipment+installation};
}
function config(){
 const cat=category(),prefix=state.type==='wall'?'RAS':'RAD',suffix=state.type==='wall'?'YSP1':'NJP1',typeName=state.type==='wall'?'壁掛式':'吊隱式';const model=n=>`${prefix}-${n}${suffix}`;
 if(cat==='large'){
  const living=state.floor===19?90:81,outdoor=state.floor===19?'RAM-108＋RAM-50':'RAM-93＋RAM-50';
  return{cat,typeName,outdoor,outdoorNote:'置於陽台預留位置，建商附贈，不另計費。',indoor:`${model(living)} / ${model(28)} / ${model(22)} / ${model(22)}`,indoorNote:`客餐廳 ${model(living)}、主臥 ${model(28)}、臥室一 ${model(22)}、臥室二 ${model(22)}，${typeName}。`,rooms:[
   {n:0,place:'陽台',model:outdoor,cap:'室外機',note:'建商附贈，置於陽台既有預留位置',photo:'large-balcony',provided:'建商附贈'},
   {n:1,place:'客餐廳',model:model(living),cap:`${(living/10).toFixed(1)} kW`,note:'依建商原設計規劃位置安裝',photo:'large-living',provided:'客戶購置'},
   {n:2,place:'主臥室',model:model(28),cap:'2.8 kW',note:'依建商原設計規劃位置安裝',photo:'large-master',provided:'客戶購置'},
   {n:3,place:'臥室一',model:model(22),cap:'2.2 kW',note:'依建商原設計規劃位置安裝',photo:'large-bedroom1',provided:'客戶購置'},
   {n:4,place:'臥室二',model:model(22),cap:'2.2 kW',note:'依建商原設計規劃位置安裝',photo:'large-bedroom2',provided:'客戶購置'}]};
 }
 return{cat,typeName,outdoor:'RAM-93',outdoorNote:'置於陽台預留位置，1台帶3台室內機，建商附贈，不另計費。',indoor:`${model(50)} / ${model(36)} / ${model(22)}`,indoorNote:`客廳 ${model(50)}、主臥 ${model(36)}、臥室 ${model(22)}，${typeName}。`,rooms:[
  {n:0,place:'陽台',model:'RAM-93',cap:'室外機',note:'建商附贈，置於陽台既有預留位置',photo:'small-balcony',provided:'建商附贈'},
  {n:1,place:'客廳',model:model(50),cap:'5.0 kW',note:'依建商原設計規劃位置安裝',photo:'small-living',provided:'客戶購置'},
  {n:2,place:'主臥室',model:model(36),cap:'3.6 kW',note:'依建商原設計規劃位置安裝',photo:'small-master',provided:'客戶購置'},
  {n:3,place:'臥室',model:model(22),cap:'2.2 kW',note:'依建商原設計規劃位置安裝',photo:'small-bedroom',provided:'客戶購置'}]};
}
function selected(list,id){return list.find(x=>x.id===id)}
function tierName(){return{comfort:'舒適宅',good:'好空氣宅',dry:'乾爽宅',full:'全效健康宅'}[state.tier]}
function hasErv(tier=state.tier){return tier==='good'||tier==='full'}
function hasDehum(tier=state.tier){return tier==='dry'||tier==='full'}
function renderOptions(){
 $('ervOptions').innerHTML=DATA.erv.map(x=>`<label class="choice"><input type="radio" name="erv" value="${x.id}" ${state.erv===x.id?'checked':''}><img class="choice-img" src="${x.img}" alt="${x.name}"><span>${x.name}<small>${x.note}</small><small class="spec">${x.spec}</small><small class="feature">${x.feature}</small></span></label>`).join('');
 $('dehumOptions').innerHTML=DATA.dehum.map(x=>`<label class="choice"><input type="radio" name="dehum" value="${x.id}" ${state.dehum===x.id?'checked':''}><img class="choice-img" src="${x.img}" alt="${x.name}"><span>${x.name}<small>${x.note}</small><small class="spec">${x.spec}</small><small class="feature">${x.feature}</small></span></label>`).join('');
 document.querySelectorAll('input[name=erv]').forEach(e=>e.onchange=()=>{state.erv=e.value;clearQuote();render()});
 document.querySelectorAll('input[name=dehum]').forEach(e=>e.onchange=()=>{state.dehum=e.value;clearQuote();render()});
}
function render(){
 const cfg=config(),price=calc(),comfort=calc('comfort'),good=calc('good'),dry=calc('dry'),full=calc('full');
 document.querySelectorAll('#tierGrid button').forEach(b=>b.classList.toggle('active',b.dataset.tier===state.tier));
 const totals={comfort:comfort.total,good:good.total,dry:dry.total,full:full.total};
 for(const t of ['comfort','good','dry','full']){
  const el=document.querySelector('[data-price='+t+']'),diff=totals[t]-price.total;
  const isUpgrade=(state.tier==='comfort'&&t!=='comfort')||((state.tier==='good'||state.tier==='dry')&&t==='full');
  if(!isUpgrade)el.textContent=money(totals[t]);
  else el.textContent=((state.tier==='good'||state.tier==='dry')?'再升級 +':'升級 +')+money(diff);
 }
 $('ervField').disabled=!hasErv();$('ervField').style.display=hasErv()?'':'none';
 $('dehumField').disabled=!hasDehum();$('dehumField').style.display=hasDehum()?'':'none';
 $('optionGrid').classList.toggle('single',!(hasErv()&&hasDehum()));$('optionGrid').style.display=(hasErv()||hasDehum())?'':'none';
 $('indoorPhotoTitle').textContent='室內機照片・'+cfg.typeName+'（'+(cfg.rooms.length-1)+'台）';$('indoorPhotos').innerHTML=cfg.rooms.slice(1).map(r=>`<figure><img src="${state.type==='wall'?'ac-wall.png':'ac-duct.png'}" alt="${r.place}室內機"><figcaption>${r.place}<br>${r.model}</figcaption></figure>`).join('');$('outdoorModel').textContent=cfg.outdoor;$('outdoorNote').textContent=cfg.outdoorNote;
 $('indoorSummary').textContent=cfg.indoor;$('indoorNote').textContent=cfg.indoorNote;
 $('totalPrice').textContent=money(price.total);
 $('totalNote').textContent=`${state.unit}戶型・${state.floor}F・${tierName()}・${cfg.typeName}；設備＋安裝一價到位`;
 const goodUp=good.total-comfort.total,dryUp=dry.total-comfort.total,fullUp=full.total-good.total;
 const ervVent=cfg.cat==='large'?'4出1迴':'3出1迴';
 $('upgradeLine').textContent=state.tier==='comfort'?`升級好空氣宅加 ${money(goodUp)}（全熱施作：${ervVent}）；或升級乾爽宅加 ${money(dryUp)}（全室除濕施作：1出1迴，除濕不換氣）；全效健康宅溫度、換氣、濕度一次到位。`:state.tier==='good'?`已含全熱交換升級 ${money(goodUp)}（施作：${ervVent}）；再升級全效健康宅加 ${money(fullUp)}。`:state.tier==='dry'?`已含全室除濕升級 ${money(dryUp)}（施作：1出1迴；除濕不換氣，不含全熱交換）；再升級全效健康宅加 ${money(full.total-dry.total)}。`:`已含全熱交換升級 ${money(goodUp)}（施作：${ervVent}）＋全室除濕升級 ${money(fullUp)}（施作：1出1迴）。`;
 $('cadImage').src=assets['cad-'+state.unit]||'';
 $('cadCaption').textContent=`${state.unit}戶型配置平面圖`;
 $('legend').innerHTML=cfg.rooms.map(r=>`<li><i>${r.n}</i><div><b>${r.place}｜${r.model}${r.n?'（'+r.cap+'）':''}</b><small>${r.note}</small></div></li>`).join('');
 $('photoNote').textContent=cfg.cat==='large'?'大坪型共用現場勘查照片，以A9 9F為例；各戶實際位置依平面圖與現場確認。':'小坪型共用現場勘查照片，以A7 9F為例；各戶實際位置依平面圖與現場確認。';
 $('photoGrid').innerHTML=cfg.rooms.map(r=>`<article class="photo-card"><figure><img src="${assets[r.photo]||''}" alt="${r.place}現場照片"><span class="badge">${r.n}</span><figcaption><b>${r.place}</b><span class="model">${r.model}</span><small>${r.note}</small></figcaption></figure></article>`).join('');
 let rows=cfg.rooms.map(r=>`<tr><td>${r.n}</td><td>${r.place}</td><td>${r.model}</td><td>${r.cap}</td><td>1</td><td><span class="tag ${r.provided==='客戶購置'?'buy':''}">${r.provided}</span> ${r.provided==='建商附贈'?'不另計費':'含於本次報價'}</td></tr>`);
 let next=cfg.rooms.length;
 if(hasErv()){const e=selected(DATA.erv,state.erv);const ervVent=cfg.cat==='large'?'4出1迴':'3出1迴';rows.push(`<tr><td>${next++}</td><td>全室換氣</td><td>${e.name}</td><td>${e.note}；施作：${ervVent}</td><td>1</td><td><span class="tag buy">客戶購置</span> 含於本次報價</td></tr>`)}
 if(hasDehum()){const d=selected(DATA.dehum,state.dehum);rows.push(`<tr><td>${next++}</td><td>全室除濕</td><td>${d.name}</td><td>${d.note}；施作：1出1迴</td><td>1</td><td><span class="tag buy">客戶購置</span> 含於本次報價</td></tr>`)}
 $('equipmentRows').innerHTML=rows.join('');
 $('feeBox').innerHTML=`<div class="fee-row head"><span>費用項目</span><span>金額（新台幣・含稅）</span></div>
 <div class="fee-row"><span>設備＋安裝（${tierName()}，一價到位）</span><b>${money(price.total)}</b></div>
 <div class="fee-row total"><span>合計（含稅）</span><span>${money(price.total)}</span></div>`;
 const site=cfg.cat==='large'?[['large-door','9F勘查戶別確認'],['large-sidewall','陽台側牆・既有管線位置'],['large-ceiling','客廳天花板現況・既有消防／給水管線']]:[['small-door','9F／55-1戶門・確認勘查戶別'],['small-sidewall','陽台側牆・既有管線位置'],['small-ceiling','客廳天花板現況・既有消防／給水管線']];
 $('siteGrid').innerHTML=site.map(([k,label])=>`<figure><img src="${assets[k]||''}" alt="${label}"><figcaption>${label}</figcaption></figure>`).join('');
 const name=$('customerName').value.trim(),phone=$('customerPhone').value.trim();
 const lines=[`美德市空調選配摘要`,`戶別：${state.unit}　樓層：${state.floor}F　型式：${cfg.typeName}`,`方案：${tierName()}`,`室外機：${cfg.outdoor}（建商附贈）`,`室內機：${cfg.indoorNote}`];
 if(hasErv())lines.push(`全熱交換機：${selected(DATA.erv,state.erv).name}（施作：${cfg.cat==='large'?'4出1迴':'3出1迴'}）`);
 if(hasDehum())lines.push(`除濕機：${selected(DATA.dehum,state.dehum).name}（施作：1出1迴）`);
 lines.push(`設備＋安裝含稅總價：${money(price.total)}`);
 if(name)lines.push(`姓名：${name}`);if(phone)lines.push(`電話：${phone}`);
 $('summaryText').value=lines.join('\n');
 const ck=k=>`<input type="checkbox" class="confirm-check" data-k="${k}" ${confirmed.has(k)?'checked':''} aria-label="確認${k}">`;
 $('confirmBox').innerHTML=`請再次確認您所選的內容無誤（請逐項勾選）：<br>${ck('unit')}戶別 <b>${state.unit}</b><br>${ck('floor')}樓層 <b>${state.floor}F</b><br>${ck('type')}室內機型式 <b>${cfg.typeName}</b><br>${ck('tier')}方案 <b>${tierName()}</b><br>四項全部勾選確認後，再填寫姓名與電話下載報價單。`;
 document.querySelectorAll('.confirm-check').forEach(c=>c.onchange=()=>{c.checked?confirmed.add(c.dataset.k):confirmed.delete(c.dataset.k);const ok=confirmed.size===4;$('customerName').disabled=!ok;$('customerPhone').disabled=!ok;if(!ok)clearQuoteKeep();});
 const allOk=confirmed.size===4;$('customerName').disabled=!allOk;$('customerPhone').disabled=!allOk;
}
function init(){
 const units=[...DATA.units.large,...DATA.units.small].sort();
 $('unitSelect').innerHTML=units.map(u=>`<option ${u===state.unit?'selected':''}>${u}</option>`).join('');
 $('floorSelect').innerHTML=Array.from({length:18},(_,i)=>i+2).map(f=>`<option value="${f}" ${f===state.floor?'selected':''}>${f}F</option>`).join('');
 $('unitSelect').onchange=e=>{state.unit=e.target.value;clearQuote();render()};
 $('floorSelect').onchange=e=>{state.floor=+e.target.value;clearQuote();render()};
 $('typeSelect').onchange=e=>{state.type=e.target.value;clearQuote();render()};
 document.querySelectorAll('#tierGrid button').forEach(b=>b.onclick=()=>{state.tier=b.dataset.tier;clearQuote();render()});
 const caseGroups=[
  {title:'嘉潤青翠｜現場施作照片輯',date:'2025-05-25',key:'jiarun',pages:[2,3,4,5,6,7,8]},
  {title:'信義文華（VRV）｜現場施作照片輯',date:'2025-07-12',key:'xinyi',pages:[2,3,4,5,6,7,8]}
 ];
 $('caseGrid').innerHTML=caseGroups.map(g=>`<div class="case-group"><h3>${g.title}</h3><p>${g.date}｜東昇空調／巨全科技</p><div class="case-grid">${g.pages.map(n=>`<figure><a href="${assets[`case-${g.key}-${n}`]||''}" target="_blank" rel="noopener"><img src="${assets[`case-${g.key}-${n}`]||''}" alt="${g.title}第${n-1}頁"></a><figcaption>${g.title}・${n-1}</figcaption></figure>`).join('')}</div></div>`).join('');
 $('customerName').oninput=render;$('customerPhone').oninput=render;
 function validCustomer(){if(confirmed.size<4){$('copyStatus').textContent='請先逐項勾選確認戶別、樓層、室內機型式與方案，四項全部確認後才能下載報價單。';$('confirmBox').scrollIntoView({behavior:'smooth',block:'center'});return false}const name=$('customerName').value.trim(),phone=$('customerPhone').value.replace(/\D/g,'');if(name.length<2){$('copyStatus').textContent='請填入真實姓名後再預覽／下載報價單。';$('customerName').focus();return false}if(phone.length<9){$('copyStatus').textContent='請填入真實聯絡電話後再預覽／下載報價單。';$('customerPhone').focus();return false}return true}
 function quoteHtml(withSign){const cfg=config(),price=calc(),name=$('customerName').value.trim()||'（待填）',phone=$('customerPhone').value.trim()||'（待填）';const now=new Date(),roc=now.getFullYear()-1911,mm=String(now.getMonth()+1).padStart(2,'0'),dd=String(now.getDate()).padStart(2,'0');const deposit=price.equipment+price.installation/2,tail=price.installation/2;let items=cfg.rooms.map(r=>`<tr><td>${r.place}｜${r.model} ${r.cap}</td><td>1</td><td>台</td><td>${r.provided}</td></tr>`).join('');if(hasErv())items+=`<tr><td>全熱交換機｜${selected(DATA.erv,state.erv).name}（施作：${cfg.cat==='large'?'4出1迴':'3出1迴'}）</td><td>1</td><td>台</td><td>客戶購置</td></tr>`;if(hasDehum())items+=`<tr><td>吊隱式除濕機｜${selected(DATA.dehum,state.dehum).name}（施作：1出1迴）</td><td>1</td><td>台</td><td>客戶購置</td></tr>`;return `<div class="quote-doc"><p><b>東昇空調有限公司　巨金科技興業股份有限公司</b></p><h2>報價單</h2><p>電話：02-2338-1338<br>地址：新北市中和區橋和路118號</p><p>客戶名稱：${name}-${state.unit}-${state.floor}F　客戶電話：${phone}<br>地址：236新北市土城區忠承路　報價日期：${roc}.${mm}.${dd}<br>報價單號：${quoteOrderNo||'下載時產生'}<br>工程名稱：國美德杰・美德市 ${tierName()}（${cfg.typeName}）空調設備及安裝工程報價</p><table><thead><tr><th>品名規格</th><th>數量</th><th>單位</th><th>附註</th></tr></thead><tbody>${items}<tr><td>設備小計（含稅）</td><td colspan="2"></td><td class="num">${money(price.equipment)}</td></tr><tr><td>安裝工程（含稅）</td><td colspan="2"></td><td class="num">${money(price.installation)}</td></tr><tr class="total"><td>新台幣金額（含稅）</td><td colspan="2"></td><td class="num">${money(price.total)} 元整</td></tr></tbody></table><p><b>付款辦法：</b><u>訂金為設備全款及50%工程款計NT$${deposit.toLocaleString('zh-TW')}元，完工後支付剩餘50%工程尾款NT$${tail.toLocaleString('zh-TW')}元（完工後5天內匯款）。</u><br>如5天內未驗收，視同驗收完成，甲方需支付尾款，工程保固起算1年（包含冷氣施工造成漏水、冷媒管、排水等問題）。</p><p>銀行：華南銀行雙園分行 008-1223<br>戶名：東昇空調有限公司　帳號：122-10-0108985<br>匯款後請來電／訊息告知您的帳號末五碼，以利對帳作業，謝謝！</p><p>報價窗口：林廉凱（東昇Peter）　連絡電話：0920-570570　電子信箱：peterkai@tonsun.com.tw</p><p>※估價單有效期限，自報價日起15天後自然作廢。<br>※設備吊掛位置以建商原設計規劃位置為主，實際施工範圍依現場確認與正式合約為準。<br>※以上報價如蒙同意請蓋發票章或簽名回傳至公司或截圖給Peter。</p>${withSign?'<p style="margin-top:48px;font-size:1.2em">客戶回簽：＿＿＿＿＿＿＿＿＿＿　　日期：＿＿＿＿＿＿＿＿</p>':''}</div>`}
  $('saveImageButton').onclick=async()=>{const src=$('quoteImage').src;if(!src)return;try{const blob=await(await fetch(src)).blob();const file=new File([blob],'美德市報價單-'+quoteOrderNo+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return}}catch(e){if(e&&e.name==='AbortError')return}$('quoteDownloadLink').click()};
 $('downloadButton').onclick=async()=>{if(!validCustomer())return;if(downloadCount>=1&&!confirm('您已下載過報價單，是否要更改內容重新下載？\n重新下載將產生新編號並留作紀錄，一切以客戶回簽報價單為準。'))return;const price=calc(),deposit=price.equipment+price.installation/2,tail=price.installation/2;const endpoint='https://script.google.com/macros/s/AKfycbxJG_gWhinNqqbCd0uuv8_wPCqUWArjYlLvkk6ZAvNBW4CN3grnVMv7x_WVLQDo34Z4lg/exec';$('downloadButton').disabled=true;const params={req:Date.now()+'-'+Math.random().toString(36).slice(2,10),name:$('customerName').value.trim(),phone:$('customerPhone').value.trim(),unit:state.unit,floor:state.floor,type:config().typeName,tier:tierName(),erv:hasErv()?selected(DATA.erv,state.erv).name:'',dehum:hasDehum()?selected(DATA.dehum,state.dehum).name:'',equipment:price.equipment,installation:price.installation,total:price.total,deposit,tail};for(let attempt=0;attempt<2&&!quoteOrderNo;attempt++){try{quoteOrderNo=await new Promise((resolve,reject)=>{const cb='quoteCb'+Date.now()+'_'+attempt;const timer=setTimeout(()=>{delete window[cb];reject(new Error('timeout'))},5000);window[cb]=d=>{clearTimeout(timer);delete window[cb];resolve(d.orderNo)};const q=new URLSearchParams({callback:cb,...params});const sc=document.createElement('script');sc.src=endpoint+'?'+q;sc.onerror=()=>{clearTimeout(timer);reject(new Error('load'))};document.body.appendChild(sc)});}catch{}}if(!quoteOrderNo){const n=new Date();quoteOrderNo='MDS-'+n.getFullYear()+String(n.getMonth()+1).padStart(2,'0')+String(n.getDate()).padStart(2,'0')+'-'+String(n.getHours()).padStart(2,'0')+String(n.getMinutes()).padStart(2,'0')+String(n.getSeconds()).padStart(2,'0');try{const q=new URLSearchParams({...params,orderNo:quoteOrderNo});fetch(endpoint+'?'+q,{mode:'no-cors',credentials:'omit',keepalive:true}).catch(()=>{})}catch{}}downloadCount++;$('copyStatus').textContent='報價單編號 '+quoteOrderNo+'，正在產生報價單圖片…';try{if(!window.html2canvas){await new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)})}const temp=document.createElement('div');temp.className='a4-quote';temp.style.cssText='position:absolute;left:-9999px;top:0';temp.innerHTML=quoteHtml(true);document.body.appendChild(temp);const canvas=await html2canvas(temp,{scale:1.5,backgroundColor:'#ffffff',width:1120,windowWidth:1400});temp.remove();const png=canvas.toDataURL('image/png');$('quoteImage').src=png;$('quoteDownloadLink').href=png;$('quoteDownloadLink').download='美德市報價單-'+quoteOrderNo+'.png';$('quoteImageWrap').hidden=false;$('quoteImageWrap').scrollIntoView({behavior:'smooth',block:'start'});const a=document.createElement('a');a.href=png;a.download='美德市報價單-'+quoteOrderNo+'.png';document.body.appendChild(a);a.click();a.remove();$('downloadButton').disabled=false;$('copyStatus').textContent='報價單圖片已產生，編號 '+quoteOrderNo+'。長按下方圖片可儲存到相簿。'}catch(e){$('downloadButton').disabled=false;$('copyStatus').textContent='圖片產生失敗，請再按一次下載報價單。'}};
 $('lineButton').onclick=e=>{if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){e.preventDefault();location.href='line://ti/p/@ts520'}};
 function route(){const cases=location.hash==='#cases';document.body.classList.toggle('cases-mode',cases);if(cases)window.scrollTo(0,0)}window.addEventListener('hashchange',route);route();
 renderOptions();render();
}
init();
