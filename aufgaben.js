// Tagesaufgaben aus den Apps Quran und Mutun (nur lesen). Gleiche Logik wie auf der Startseite (today.js).
window.AUFGABEN=(()=>{
const SUR=[["الفاتحة",7],["البقرة",285],["آل عمران",200],["النساء",175],["المائدة",122],["الأنعام",167],["الأعراف",206],["الأنفال",76],["التوبة",130],["يونس",109],["هود",121],["يوسف",111],["الرعد",44],["إبراهيم",54],["الحجر",99],["النحل",128],["الإسراء",110],["الكهف",105],["مريم",99],["طه",134],["الأنبياء",111],["الحج",76],["المؤمنون",119],["النور",62],["الفرقان",77],["الشعراء",226],["النمل",95],["القصص",88],["العنكبوت",69],["الروم",59],["لقمان",33],["السجدة",30],["الأحزاب",73],["سبأ",54],["فاطر",46],["يس",82],["الصافات",182],["ص",86],["الزمر",72],["غافر",84],["فصلت",53],["الشورى",50],["الزخرف",89],["الدخان",56],["الجاثية",36],["الأحقاف",34],["محمد",39],["الفتح",29],["الحجرات",18],["ق",45],["الذاريات",60],["الطور",47],["النجم",61],["القمر",55],["الرحمن",77],["الواقعة",99],["الحديد",28],["المجادلة",21],["الحشر",24],["الممتحنة",13],["الصف",14],["الجمعة",11],["المنافقون",11],["التغابن",18],["الطلاق",12],["التحريم",12],["الملك",31],["القلم",52],["الحاقة",52],["المعارج",44],["نوح",30],["الجن",28],["المزمل",18],["المدثر",55],["القيامة",39],["الإنسان",31],["المرسلات",50],["النبأ",40],["النازعات",45],["عبس",42],["التكوير",29],["الانفطار",19],["المطففين",36],["الانشقاق",25],["البروج",22],["الطارق",17],["الأعلى",19],["الغاشية",26],["الفجر",32],["البلد",20],["الشمس",15],["الليل",21],["الضحى",11],["الشرح",8],["التين",8],["العلق",20],["القدر",5],["البينة",8],["الزلزلة",9],["العاديات",11],["القارعة",10],["التكاثر",8],["العصر",3],["الهمزة",9],["الفيل",5],["قريش",5],["الماعون",6],["الكوثر",3],["الكافرون",6],["النصر",3],["المسد",5],["الإخلاص",4],["الفلق",5],["الناس",6]];
const z2=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+z2(d.getMonth()+1)+"-"+z2(d.getDate());
const pd=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d);};
const diffD=(a,b)=>Math.round((pd(a)-pd(b))/864e5);
const count=(n,one,two,few,many)=>n===1?one:n===2?two:n<=10?n+" "+few:n+" "+many;

// ---- القرآن ----
const GRP={1:"جزء الذاريات",2:"جزء قد سمع",3:"جزء تبارك",4:"جزء عمّ"};
function tkRange(x){const a=SUR[x.s-1],b=SUR[x.s2-1];
  if(x.s===x.s2)return x.a===1&&x.a2===a[1]?"سورة "+a[0]+" كاملة":"سورة "+a[0]+" "+x.a+"–"+x.a2;
  return "من "+a[0]+" "+x.a+" إلى "+b[0]+" "+x.a2;}
function rvTitle(x){
  if(x.k==="t")return x.ty==="q"?"الحزب "+x.h+" · الربع "+x.q:x.ty==="p"?(x.p===x.p2||!x.p2?"صفحة "+x.p:"من صفحة "+x.p+" إلى صفحة "+x.p2):tkRange(x);
  if(x.k==="r")return "من صفحة "+x.n+" إلى صفحة "+x.e;
  if(x.k==="p")return "صفحة "+x.n;
  if(x.k==="g")return GRP[x.n];
  return "سورة "+SUR[x.n-1][0];}
function quranToday(d,t){
  if(!d)return null;const out=[];
  const huf=d.mode==="huffaz",k=!huf||tgOn(d,"kh")?d.kh:null;
  if(k&&k.pos<=604){
    const log=k.log||{},read=log[t]||0,start=k.pos-read,left=Math.max(1,k.days-Math.max(0,diffD(t,k.start)));
    const end=Math.min(604,start+Math.max(1,Math.ceil((605-start)/left))-1),ok=k.pos>end;
    out.push({t:"ورد الختمة",s:ok?"":"من صفحة "+k.pos+" إلى "+end,v:ok?"✓ كمّلت":count(end-k.pos+1,"صفحة","صفحتين","صفحات","صفحة"),done:ok});
  }else if(k&&(k.log||{})[t])out.push({t:"ورد الختمة",s:"",v:"✓ ختمت",done:true});
  if(huf){
    const L=(d.rv||[]).filter(x=>tgOn(d,x.k==="t"?"tk":"rv"));
    L.filter(x=>x.k==="t"&&(!x.due||x.due<=t)).forEach(x=>out.push({t:rvTitle(x),s:x.ty==="a"?"":tkRange(x),v:(x.c||0)>=x.n?"✓":(x.c||0)+" / "+x.n,ltr:true,done:(x.c||0)>=x.n}));
    // اللي كمل تكرارو اليوم يخرج من القايمة في التطبيق، ويقعد في tkDone
    (d.tkDone||[]).filter(x=>x.d===t&&tgOn(d,"tk")).forEach(x=>out.push({t:x.l,s:"",v:"✓",done:true}));
    L.filter(x=>x.k!=="t").forEach(x=>out.push({t:rvTitle(x),s:"",v:x.d===t?"✓":"",done:x.d===t}));
  }else{
    const rec=it=>{if(!d.recent||!d.recent.on||!it.newAt)return false;const n=diffD(t,it.newAt);return n>=1&&n<=d.recent.days;};
    const n=Object.values(d.items||{}).filter(it=>it.due<=t&&!rec(it)).length,dn=(d.log||{})[t]||0;
    if(n)out.push({t:"مقاطع للمراجعة",s:dn?"راجعت اليوم "+dn:"",v:String(n)});
    else if(dn)out.push({t:"المراجعة",s:"",v:"✓ "+dn,done:true});
  }
  return out;}

// أهداف اليوم المتكررة من تطبيق القرآن (نفس الاختيارات متاع «تعديل أهداف اليوم»)
const TGDEF={rv:1,tk:1,kh:1,qada:1,sabah:1,masa:1,nawm:0,tsb:0};
const tgOn=(d,id)=>{const g=d.tg||{};return (TGDEF[id]??1)?!(g.hide||[]).includes(id):(g.show||[]).includes(id);};
function dailyToday(d,t){
  if(!d)return [];const out=[],huf=d.mode==="huffaz",on=id=>huf?tgOn(d,id):id==="sabah"||id==="masa"||id==="qada";
  const add=(t,done,h,v)=>out.push({t,s:"",v:v||(done?"✓":""),done:!!done,h});
  [["sabah","أذكار الصباح"],["masa","أذكار المساء"],["nawm","أذكار النوم"]].forEach(([k,n])=>{if(on(k))add(n,((d.adhLog||{})[t]||[]).includes(k),"#/adhkar/"+k);});
  if(on("tsb")){const ts=d.tsb||{},l=(ts.log||{})[t]||{},g=(ts.items||[]).filter(i=>i.n>0),any=Object.values(l).some(n=>n>0);add("المسبحة",any&&g.every(i=>(l[i.id]||0)>=i.n),"#/adhkar/tasbih");}
  const q=d.qada;
  if(q&&on("qada")){const dn=(q.log||{})[t]||[0,0,0,0,0],qu=q.left.map((l,i)=>Math.min(q.perDay,l+dn[i])),T=qu.reduce((a,b)=>a+b,0),D=dn.reduce((a,x,i)=>a+Math.min(x,qu[i]),0);if(T)add("قضاء الفوائت",D>=T,"#/qada",D>=T?"✓":D+" / "+T);}
  if(huf)(d.habits||[]).filter(h=>on(h.id)).forEach(h=>add(h.n,((d.hdone||{})[t]||[]).includes(h.id),"#/stats"));
  return out;}

// مراجعات القرآن المبرمجة لنهار جاي بالتاريخ
function quranOn(d,day){
  if(!d)return [];
  if(d.mode==="huffaz")return (d.rv||[]).filter(x=>x.k==="t"&&x.due===day&&tgOn(d,"tk")).map(x=>({t:rvTitle(x),s:x.ty==="a"?"":tkRange(x),v:"",done:false}));
  const n=Object.values(d.items||{}).filter(it=>it.due===day).length;
  return n?[{t:"مقاطع للمراجعة",s:"",v:String(n),done:false}]:[];}

// ---- المتون ----
const MN={ibnashir:"متن ابن عاشر",ashal:"أسهل المسالك",shatibiyya:"الشاطبية",durar:"الدرر اللوامع",mawrid:"مورد الظمآن",ajurrumiyya:"المقدمة الآجرومية",ibnabb:"نظم ابن أبّ",nawawi:"الأربعون النووية",jawhara:"جوهرة التوحيد",jazariyya:"المقدمة الجزرية"};
const UN={nawawi:["الحديث","الأحاديث"],ajurrumiyya:["الفقرة","الفقرات"]};
function mutunToday(S,t){
  if(!S)return null;const K=S.k||{},P=S.prog||{},L=(S.log||{})[t]||{},rest=(S.rest||[0]).includes(pd(t).getDay());
  const name=k=>MN[k]||((S.custom||[]).find(c=>c.key===k)||{}).name;
  const act=Object.keys(P).filter(k=>P[k].on&&name(k));const out=[];let old=0,rec=0;const lim=addD(t,-7);
  act.forEach(k=>{const p=P[k],E=L[k];let ids;
    if(!rest){
      if(E&&E.n&&!E.rest)ids=E.n.map(i=>+i.split(":")[1]);
      else{ids=[];const h=(S.half||{})[k];
        if(p.per<1&&h&&h.day<t&&!K[h.id])ids=[+h.id.split(":")[1]];
        else for(let n=p.from;n<=p.to&&ids.length<Math.max(1,p.per);n++)if(!K[k+":"+n])ids.push(n);}
      if(ids.length){const u=UN[k]||["البيت","الأبيات"];
        out.push({t:name(k),s:ids.length>1?u[1]+" "+ids[0]+"–"+ids[ids.length-1]:u[0]+" "+ids[0],v:E&&E.done?"✓ حفظت":"حفظ جديد",done:!!(E&&E.done)});}
    }
    const mine=Object.keys(K).filter(i=>i.startsWith(k+":"));
    rec+=mine.filter(i=>K[i]>=lim&&K[i]<t).length;
    const o=mine.filter(i=>K[i]<lim).length;
    if(o){const st=(((L._rp||{})[k]??(S.rp||{})[k])||0)%o;old+=Math.min(Math.ceil(o/(S.cycle||7)),o-st);}
  });
  if(rec+old){const ok=!!(S.rev||{})[t];
    out.push({t:"مراجعة المحفوظ",s:[rec?"قريبة "+rec:"",old?"بالدور "+old:""].filter(Boolean).join(" · "),v:ok?"✓ راجعت":String(rec+old),done:ok});}
  return out;}

return {quranToday,quranOn,dailyToday,mutunToday};
})();
