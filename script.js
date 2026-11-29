const T={
en:{tag:"Take a photo of your sick crop leaf. Get the likely disease and what to do next.",enter:"Enter",t1:"1. Choose the crop season",t2:"2. Crop name (optional)",cropLbl:"Helps the result be more accurate",t3:"3. Add a photo of the affected leaf",pick:"Upload photo",cam:"Use camera",tip:"Use daylight. Fill the frame with one leaf and show the spots clearly.",run:"Check disease",wait:"Checking your photo…",t4:"Recent checks on this device",
seasons:[["kharif","Kharif","Sown June–July, harvested Oct–Nov (rice, maize, cotton)"],["rabi","Rabi","Sown Oct–Nov, harvested Mar–Apr (wheat, mustard, gram)"],["zaid","Zaid","Summer, Mar–June (watermelon, cucumber, moong)"],["sadabahar","Sadabahar","Evergreen, all year (mango, banana, lemon, tulsi)"],["unknown","Unknown","Not sure of the season"]],
other:"Language",noPlant:"This does not look like a crop photo. Upload a clear picture of a leaf, fruit or stem.",fail:"Could not check the photo. Please try again in a moment.",noAI:"This page must be opened inside Claude to analyse photos.",denied:"Permission was not given, so the photo could not be checked.",
healthy:"Looks healthy",sev:"Severity",conf:"Confidence",sym:"What you can see",org:"Organic / low-cost steps",chem:"Chemical options (follow label dose)",prev:"How to prevent it",season:"Season note",disc:"This is an AI estimate, not a lab test. For serious spread, show a sample to your local Krishi Vigyan Kendra or agriculture officer before spraying.",low:"Low",medium:"Medium",high:"High",none:"None",seasonLbl:"Season"},
hi:{tag:"अपनी बीमार फसल के पत्ते की फोटो लें। संभावित रोग और आगे क्या करना है, जानें।",enter:"प्रवेश करें",t1:"1. फसल का मौसम चुनें",t2:"2. फसल का नाम (वैकल्पिक)",cropLbl:"नाम बताने से नतीजा ज़्यादा सही आता है",t3:"3. प्रभावित पत्ते की फोटो जोड़ें",pick:"फोटो अपलोड करें",cam:"कैमरा खोलें",tip:"दिन की रोशनी में फोटो लें। एक पत्ता पूरा फ्रेम में रखें और दाग साफ़ दिखाएँ।",run:"रोग जाँचें",wait:"आपकी फोटो जाँची जा रही है…",t4:"इस फोन पर पिछली जाँच",
seasons:[["kharif","खरीफ","जून–जुलाई में बुवाई, अक्टूबर–नवंबर में कटाई (धान, मक्का, कपास)"],["rabi","रबी","अक्टूबर–नवंबर में बुवाई, मार्च–अप्रैल में कटाई (गेहूँ, सरसों, चना)"],["zaid","जायद","गर्मी का मौसम, मार्च–जून (तरबूज़, खीरा, मूँग)"],["sadabahar","सदाबहार","साल भर हरे रहने वाले (आम, केला, नींबू, तुलसी)"],["unknown","पता नहीं","मौसम की जानकारी नहीं है"]],
other:"भाषा",noPlant:"यह फसल की फोटो नहीं लगती। पत्ते, फल या तने की साफ़ फोटो अपलोड करें।",fail:"फोटो की जाँच नहीं हो सकी। कृपया थोड़ी देर बाद फिर कोशिश करें।",noAI:"फोटो जाँचने के लिए यह पेज Claude के अंदर खुला होना चाहिए।",denied:"अनुमति नहीं मिली, इसलिए फोटो की जाँच नहीं हो सकी।",
healthy:"पौधा स्वस्थ दिखता है",sev:"गंभीरता",conf:"भरोसा",sym:"लक्षण",org:"जैविक / कम खर्च वाले उपाय",chem:"रासायनिक विकल्प (लेबल के अनुसार मात्रा)",prev:"बचाव के उपाय",season:"मौसम से जुड़ी बात",disc:"यह AI का अनुमान है, लैब जाँच नहीं। रोग ज़्यादा फैल रहा हो तो छिड़काव से पहले नमूना अपने कृषि विज्ञान केंद्र या कृषि अधिकारी को दिखाएँ।",low:"कम",medium:"मध्यम",high:"ज़्यादा",none:"कोई नहीं",seasonLbl:"मौसम"}};
let lang='en',season='kharif',file=null,busy=false;
const $=s=>document.querySelector(s);
const el=(t,txt,cls)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const L=()=>T[lang];

function paint(){
  const t=L();
  $('#tagline').textContent=t.tag;$('#go').textContent=t.enter;
  ['t1','t2','cropLbl','t3','pick','cam','tip','run','t4'].forEach(k=>$('#'+k).textContent=t[k]);
  $('#lang').textContent=lang==='en'?'हिन्दी':'English';$('#langEnter').textContent=$('#lang').textContent;
  document.documentElement.lang=lang;$('#crop').placeholder=XL().search;renderChips();
  const box=$('#seasons');box.textContent='';
  t.seasons.forEach(([id,n,d])=>{
    const i=el('input');i.type='radio';i.name='season';i.id='s-'+id;i.value=id;i.checked=id===season;
    i.onchange=()=>{season=id;cropSel='';renderChips()};
    const l=el('label');l.htmlFor=i.id;l.append(el('b',n),el('small',d));
    box.append(i,l);
  });
}
function toggleLang(){lang=lang==='en'?'hi':'en';paint()}
$('#lang').onclick=$('#langEnter').onclick=toggleLang;
$('#go').onclick=()=>{$('#enter').hidden=true;$('#app').hidden=false;scrollTo(0,0);loadHist()};

function setFile(f){
  if(!f)return;file=f;
  const p=$('#prev');p.src=URL.createObjectURL(f);p.hidden=false;
  $('#run').disabled=false;$('#err').hidden=true;$('#out').hidden=true;
}
$('#pick').onclick=()=>$('#f1').click();
$('#cam').onclick=()=>$('#f2').click();
$('#f1').onchange=e=>setFile(e.target.files[0]);
$('#f2').onchange=e=>setFile(e.target.files[0]);

function shrink(f,max,q){
  return new Promise((res,rej)=>{
    const img=new Image();const u=URL.createObjectURL(f);
    img.onload=()=>{
      const k=Math.min(1,max/Math.max(img.width,img.height));
      const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      c.toBlob(b=>b?res(b):rej(new Error('img')),'image/jpeg',q);URL.revokeObjectURL(u);
    };
    img.onerror=()=>rej(new Error('img'));img.src=u;
  });
}
function toB64(b){return new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(f.result.split(',')[1]);f.onerror=rej;f.readAsDataURL(b)})}
function showErr(m){const e=$('#err');e.textContent=m;e.hidden=false}

$('#run').onclick=async()=>{
  if(busy||!file)return;busy=true;
  const t=L(),btn=$('#run');btn.disabled=true;$('#err').hidden=true;
  const out=$('#out');out.hidden=false;out.textContent='';
  const w=el('p');w.append(el('span','','spin'),document.createTextNode(t.wait));out.append(w);
  try{
    const image=await toB64(await shrink(file,1280,.85));
    const resp=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({image,season,lang,crop:cropSel==='?'?'':(cropSel||$('#crop').value.trim()),identify:cropSel==='?'})});
    if(!resp.ok){let m='server '+resp.status;try{m=(await resp.json()).error||m}catch(_){}throw new Error(m)}
    const r=await resp.json();
    if(!r||r.is_crop===false){out.hidden=true;showErr(t.noPlant);return}
    render(r);save(r);
  }catch(e){
    out.hidden=true;
    showErr(t.fail+' ['+(e&&e.message||e)+']');
  }finally{busy=false;btn.disabled=false}
};

const CROPS={
kharif:['Rice|धान','Maize|मक्का','Cotton|कपास','Sugarcane|गन्ना','Soybean|सोयाबीन','Bajra|बाजरा','Jowar|ज्वार','Groundnut|मूँगफली','Arhar|अरहर','Moong|मूँग','Urad|उड़द','Okra|भिंडी'],
rabi:['Wheat|गेहूँ','Barley|जौ','Mustard|सरसों','Gram|चना','Pea|मटर','Lentil|मसूर','Potato|आलू','Onion|प्याज़','Garlic|लहसुन','Cauliflower|फूलगोभी','Cabbage|पत्तागोभी','Tomato|टमाटर','Linseed|अलसी'],
zaid:['Watermelon|तरबूज़','Muskmelon|खरबूजा','Cucumber|खीरा','Bottle gourd|लौकी','Bitter gourd|करेला','Pumpkin|कद्दू','Sunflower|सूरजमुखी','Fodder maize|चारा मक्का'],
sadabahar:['Mango|आम','Banana|केला','Guava|अमरूद','Lemon|नींबू','Papaya|पपीता','Pomegranate|अनार','Litchi|लीची','Aloe vera|एलोवेरा','Tulsi|तुलसी','Rose|गुलाब','Chilli|मिर्च','Brinjal|बैंगन']};
const X={en:{search:'Search crop name',unk:"I don’t know the crop – find it from my photo",none:'No match. The name you typed will be used.',plant:'Plant details',pname:'Name',ptype:'Type',pstage:'Growth stage',pwater:'Normal water need',psoil:'Soil and sun',causes:'Why this disease happens',water:'Water to give now',chem:'Chemical spray measure (follow the label)',spray:'Spray volume:',nat:'Natural ways to protect',tl:'Plant condition: before and after',wb:'1 week ago (estimated)',wn:'Today',wu:'In 1 week, no treatment',wt:'In 1 week, with treatment',aff:'of plant affected',tlnote:'These are AI predictions from one photo. Photograph the same plant after a week and compare.'},
hi:{search:'फसल का नाम खोजें',unk:'फसल का नाम नहीं पता – फोटो से पहचानें',none:'कोई मेल नहीं। आपका लिखा नाम इस्तेमाल होगा।',plant:'पौधे की जानकारी',pname:'नाम',ptype:'प्रकार',pstage:'बढ़वार की अवस्था',pwater:'सामान्य पानी की ज़रूरत',psoil:'मिट्टी और धूप',causes:'यह रोग क्यों होता है',water:'अभी कितना पानी दें',chem:'रासायनिक छिड़काव की मात्रा (लेबल देखें)',spray:'घोल की मात्रा:',nat:'बचाव के प्राकृतिक तरीके',tl:'पौधे की हालत: पहले और बाद में',wb:'1 हफ़्ता पहले (अनुमान)',wn:'आज',wu:'1 हफ़्ते बाद, इलाज के बिना',wt:'1 हफ़्ते बाद, इलाज के साथ',aff:'पौधा प्रभावित',tlnote:'ये एक फोटो से AI के अनुमान हैं। एक हफ़्ते बाद उसी पौधे की फोटो लेकर मिलान करें।'}};
const XL=()=>X[lang];
let cropSel='';
function renderChips(){
  const q=$('#crop').value.trim().toLowerCase(),box=$('#chips'),x=XL();box.textContent='';
  const mk=(label,val,cls)=>{const b=el('button',label,'chip '+(cls||''));b.type='button';b.setAttribute('aria-pressed',String(cropSel===val));b.onclick=()=>{cropSel=cropSel===val?'':val;renderChips()};box.append(b)};
  mk('❓ '+x.unk,'?','unk');
  const all=season==='unknown'?[...new Set(Object.values(CROPS).flat())]:CROPS[season];
  const f=all.filter(s=>s.toLowerCase().includes(q));
  f.forEach(s=>{const [e,h]=s.split('|');mk(lang==='hi'?h:e,e)});
  if(!f.length)box.append(el('p',x.none,'tip'));
}
$('#crop').oninput=renderChips;
function timeline(r,out,x){
  const tl=r.timeline;if(!tl)return;
  const d=el('div');d.append(el('h3',x.tl));const g=el('div','','tl');
  [[x.wb,tl.week_before],[x.wn,tl.now],[x.wu,tl.week_after_untreated],[x.wt,tl.week_after_treated]].forEach(([k,v],i)=>{
    if(!v)return;const c=el('div','','tc'+(i===3?' good':i===2?' bad':''));
    const pc=Math.max(0,Math.min(100,Number(v.affected_percent)||0));
    const bar=el('div','','bar');const f=el('i');f.style.width=pc+'%';bar.append(f);
    c.append(el('b',k),bar,el('small',pc+'% '+x.aff),el('p',v.look||''));g.append(c);
  });
  d.append(g,el('p',x.tlnote,'note'));out.append(d);
}
function list(title,arr){
  if(!Array.isArray(arr)||!arr.length)return null;
  const d=el('div');d.append(el('h3',title));const u=el('ul');arr.forEach(x=>u.append(el('li',String(x))));d.append(u);return d;
}
function render(r){
  const t=L(),out=$('#out');out.textContent='';
  const lv=v=>t[v]||v||'';
  out.append(el('h2',r.healthy?t.healthy:r.problem));
  const meta=el('p');
  if(!r.healthy&&r.crop)meta.append(el('span',r.crop,'pill'));
  meta.append(el('span',t.seasonLbl+': '+L().seasons.find(s=>s[0]===season)[1],'pill'));
  meta.append(el('span',t.conf+': '+lv(r.confidence),'pill'));
  if(!r.healthy)meta.append(el('span',t.sev+': '+lv(r.severity),'pill '+(r.severity||'')));
  out.append(meta);
  if(r.scientific_name){const s=el('p',r.scientific_name);s.style.fontStyle='italic';s.style.color='var(--muted)';s.style.margin='0';out.append(s)}
  const x=XL(),p=r.plant_info;
  if(p){const d=el('div');d.append(el('h3',x.plant));const u=el('ul');[[x.pname,[p.common_name,p.scientific_name].filter(Boolean).join(' – ')],[x.ptype,p.type],[x.pstage,p.growth_stage],[x.pwater,p.ideal_water],[x.psoil,p.soil_sun]].forEach(([k,v])=>v&&u.append(el('li',k+': '+v)));d.append(u);out.append(d)}
  const ch=(r.chemical||[]).map(c=>typeof c==='string'?c:[c.name,c.dose,c.spray_volume&&x.spray+' '+c.spray_volume,c.interval,c.caution].filter(Boolean).join(' · '));
  [list(x.causes,r.causes),list(t.sym,r.symptoms),list(x.water,[].concat(r.water||[])),list(x.chem,ch),list(x.nat,r.natural),list(t.prev,r.prevention)].forEach(y=>y&&out.append(y));
  timeline(r,out,x);
  if(r.season_note){const d=el('div');d.append(el('h3',t.season),el('p',r.season_note));out.append(d)}
  out.append(el('p',t.disc,'note'));
  out.scrollIntoView({behavior:'smooth',block:'start'});
}

/* history (per-device convenience) */
async function save(r){
  try{
    const th=await shrink(file,160,.6);
    const rd=new FileReader();
    rd.onload=()=>{
      try{
        const h=JSON.parse(localStorage.getItem('kd-hist')||'[]');
        h.unshift({img:rd.result,name:r.healthy?L().healthy:r.problem,season,d:new Date().toLocaleDateString()});
        localStorage.setItem('kd-hist',JSON.stringify(h.slice(0,6)));loadHist();
      }catch(e){}
    };rd.readAsDataURL(th);
  }catch(e){}
}
function loadHist(){
  let h=[];try{h=JSON.parse(localStorage.getItem('kd-hist')||'[]')}catch(e){}
  const box=$('#hist');box.textContent='';$('#histBox').hidden=!h.length;
  h.forEach(x=>{const d=el('div');const i=el('img');i.src=x.img;i.alt=x.name;d.append(i,el('b',x.name),el('br'),el('span',x.d));box.append(d)});
}
paint();
