'use strict';
const $ = s => document.querySelector(s);
const svg = {
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 full:'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6', close:'M5 5l14 14M5 19L19 5',
 right:'M3 12h18m-7-7 7 7-7 7', left:'M21 12H3m7-7-7 7 7 7',
 check:'M4 12l5 5L20 6',zoom:'M16 16l5 5M5 5a8 8 0 1 0 11.3 11.3A8 8 0 0 0 5 5M7 10.6h7m-3.5-3.5v7',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 5h4m-3 14h2',
 store:'M4 11v10h16V11M2 8l3-5h14l3 5a2.5 3 0 0 1-5 0 2.5 3 0 0 1-5 0 2.5 3 0 0 1-5 0 2.5 3 0 0 1-5 0ZM9 21v-6h6v6',
 bag:'M4 8h16l1 13H3L4 8Zm5 2V6a3 3 0 0 1 6 0v4',
 people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M17 4a4 4 0 0 1 0 7m1 4q4 1 4 6',
 chart:'M3 3v18h18M7 17v-4m6 4V9m6 8V5',
 trophy:'M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3v2q0 4 5 4m9-6h4v2q0 4-5 4m-4 3v6m-5 1h10',
 bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4Zm6 3q2 3 4 0',
 bill:'M5 2h14v20l-4-2-3 2-3-2-4 2ZM9 7h6m-6 5h6m-6 4h3',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 monitor:'M2 4h20v13H2ZM12 17v4m-5 0h10',
 server:'M3 3h18v7H3ZM3 14h18v7H3ZM7 6h1m-1 11h1',
 db:'M3 6a9 3 0 1 0 18 0A9 3 0 1 0 3 6v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
 shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5ZM8 11l3 3 5-5',
 msg:'M21 11a9 9 0 0 1-13 8L3 21l1-6a9 9 0 1 1 17-4ZM8 11h8m-8 3h4',
 replay:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 clock:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 6v6l4 2',
 qr:'M2 2h7v7H2ZM15 2h7v7h-7ZM2 15h7v7H2ZM14 14h3v4h5m-8 4h4m4-9v1M5 5h1m12 0h1M5 18h1',
 cloud:'M7 18a5 5 0 1 1-1-10 6 6 0 0 1 12 1 4.5 4.5 0 0 1 0 9Z',
 cart:'M2 3h3l3 13h11l3-9H6m4 13a1 1 0 1 0-2 0 1 1 0 1 0 2 0m10 0a1 1 0 1 0-2 0 1 1 0 1 0 2 0',
 key:'M14 14a6 6 0 1 0-4-4l-8 8v4h4v-3h3v-2Z',
 pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 play:'M6 3l15 9-15 9Z',
 package:'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4',
 done:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12l3 3 6-6',
 launch:'M9 15l-3-3C9 5 15 2 22 2c0 7-3 13-10 16ZM7 10l-4 .5L1 15l6-1m7 3-.5 4L9 23l1-6M5 17l-3 5 5-3M17 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 handshake:'M2 6l4-2 4 2h4l4-2 4 2v9l-3 1M2 6v9l4 1 5 5q2 1 3-1l-3-3m3 3q3 0 3-2l-4-4m4 4q3 0 2-2l-6-6-3 2q-4 1-3-2l4-4M5 5l-3 9M19 5l3 9',
 laptop:'M4 16V5h16v11M3 16h18l2 4H1ZM10 8l-2 2 2 2m4-4 2 2-2 2',
 edit:'M14 5l5 5M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1Z',
 image:'M3 3h18v18H3ZM3 17l5-5 4 4 4-6 5 7M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 gift:'M3 8h18v4H3ZM5 12v9h14v-9M12 8v13m0-13Q3 8 6 3q4-3 6 5 2-8 6-5 3 5-6 5',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 learn:'M1 9l11-6 11 6-11 6ZM5 12v5q7 6 14 0v-5M22 10v7',
 test:'M9 3h6v4H9ZM8 5H5v16h14V5h-3M9 11h6m-6 4h4',
 link:'M8 8l3-3a5 5 0 0 1 7 7l-2 2m-8-4-2 2a5 5 0 0 0 7 7l3-3M9 15l6-6',
 pulse:'M2 12h5l3-8 4 16 3-8h5'
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${svg[k]}"/></svg>`;
// Local vector marks from Simple Icons v14.15.0, used to identify the stack.
const marks={
 flutter:'M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z',
 html5:'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z',
 fastapi:'M12 .0387C5.3729.0384.0003 5.3931 0 11.9988c-.001 6.6066 5.372 11.9628 12 11.9625 6.628.0003 12.001-5.3559 12-11.9625-.0003-6.6057-5.3729-11.9604-12-11.96m-.829 5.4153h7.55l-7.5805 5.3284h5.1828L5.279 18.5436q2.9466-6.5444 5.892-13.0896',
 sqlite:'M21.678.521c-1.032-.92-2.28-.55-3.513.544a8.71 8.71 0 0 0-.547.535c-2.109 2.237-4.066 6.38-4.674 9.544.237.48.422 1.093.544 1.561a13.044 13.044 0 0 1 .164.703s-.019-.071-.096-.296l-.05-.146a1.689 1.689 0 0 0-.033-.08c-.138-.32-.518-.995-.686-1.289-.143.423-.27.818-.376 1.176.484.884.778 2.4.778 2.4s-.025-.099-.147-.442c-.107-.303-.644-1.244-.772-1.464-.217.804-.304 1.346-.226 1.478.152.256.296.698.422 1.186.286 1.1.485 2.44.485 2.44l.017.224a22.41 22.41 0 0 0 .056 2.748c.095 1.146.273 2.13.5 2.657l.155-.084c-.334-1.038-.47-2.399-.41-3.967.09-2.398.642-5.29 1.661-8.304 1.723-4.55 4.113-8.201 6.3-9.945-1.993 1.8-4.692 7.63-5.5 9.788-.904 2.416-1.545 4.684-1.931 6.857.666-2.037 2.821-2.912 2.821-2.912s1.057-1.304 2.292-3.166c-.74.169-1.955.458-2.362.629-.6.251-.762.337-.762.337s1.945-1.184 3.613-1.72C21.695 7.9 24.195 2.767 21.678.521m-18.573.543A1.842 1.842 0 0 0 1.27 2.9v16.608a1.84 1.84 0 0 0 1.835 1.834h9.418a22.953 22.953 0 0 1-.052-2.707c-.006-.062-.011-.141-.016-.2a27.01 27.01 0 0 0-.473-2.378c-.121-.47-.275-.898-.369-1.057-.116-.197-.098-.31-.097-.432 0-.12.015-.245.037-.386a9.98 9.98 0 0 1 .234-1.045l.217-.028c-.017-.035-.014-.065-.031-.097l-.041-.381a32.8 32.8 0 0 1 .382-1.194l.2-.019c-.008-.016-.01-.038-.018-.053l-.043-.316c.63-3.28 2.587-7.443 4.8-9.791.066-.069.133-.128.198-.194Z'
};
const mark=k=>marks[k]?`<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="${marks[k]}"/></svg>`:icon(k);
const chapters=['الرؤية','تجربة الزبون','الاستلام والتشغيل','إدارة العملاء والولاء','الإدارة والتحليلات','الاستعداد للإطلاق'];
const section = i=>chapters[i<3?0:i<9?1:i<13?2:i<19?3:i<22?4:5];
const asset=n=>`./assets/${n}.webp`;
const logo='<img class="brand" src="./assets/brand-logo.png" alt="أرخص لك">';
const domain='<span class="domain" dir="ltr">arkhasluk.com</span>';
const titles=[
'أرخص لك','أهداف المنصة الرقمية','منظومة رقمية متكاملة','تجربة تسوّق بين يدي الزبون','الصفحة الرئيسية','دخول سهل باستخدام رقم الهاتف','تفاصيل المزاد','المزايدة المباشرة','من المشاركة إلى الفوز','استلام سريع ومنظم','نظرة شاملة على أداء المنصة','إدارة المنتجات والمخزون','إدارة مركزية للفروع','قاعدة بيانات موحّدة للعملاء','الملف الموحّد للعميل','برنامج الولاء','المكافآت واستبدال النقاط','تحسين تجربة الزبون','التواصل مع العملاء عبر واتساب','إدارة الموظفين والصلاحيات','قرارات مبنية على البيانات','التقنيات المستخدمة وحماية البيانات','مراحل تنفيذ المشروع','معاً نحو إطلاق المنصة','شكراً لحضوركم'
];
const preview=['home','store','grid','ios','home','msg','details','hero-groceries','winner','cashier','dashboard','inventory','pin','customers','profile','star','rewards','support','communication','key','reports','server','launch','handshake','star'];
const dark=[0,2,7,10,15,21,24];
const pad=n=>String(n).padStart(2,'0');
const list=(items,ordered=false)=>`<ul class="list ${ordered?'steps':''}">${items.map((t,i)=>`<li><span>${ordered?pad(i+1):icon('check')}</span>${t}</li>`).join('')}</ul>`;
const label=t=>`<span class="label">${t}</span>`;
const head=(t,intro='')=>`<h1>${t}</h1>${intro?`<p class="intro">${intro}</p>`:''}`;
const note=t=>`<p class="note">${t}</p>`;
// Keep the original app captures intact. Match the label to their 620 × 1378 coordinate space.
const increment='أقل زيادة مسموحة';
function incrementLabel(name){
 if(name!=='details' && name!=='bid')return '';
 const [x,y,bg]=name==='details'?[570,936,'#fff']:[590,902,'#faf9f5'];
 return `<svg class="increment" viewBox="0 0 620 1378" aria-hidden="true"><rect x="${x-211}" y="${y-18}" width="216" height="36" fill="${bg}"/><text direction="rtl" x="${x}" y="${y+6}" fill="#67746e" font-size="20" font-weight="400">${increment}</text></svg>`;
}
function slideImage(name,alt){
 const img=`<img src="${asset(name)}" alt="${alt}">`;
 const overlay=incrementLabel(name);
 return overlay?`<span class="capture">${img}${overlay}</span>`:img;
}
const photo=(n,alt,kind='picture')=>`<button class="zoomable ${kind}" data-zoom="${n}" aria-label="تكبير صورة ${alt}">${slideImage(n,alt)}<span class="lens">${icon('zoom')}</span></button>`;
const phone=(n,alt)=>photo(n,alt,'phone');
const laptop=(n,alt)=>`<div class="laptop">${photo(n,alt,'screen')}<b></b></div>`;
const split=(copy,art,style='')=>`<div class="split ${style}"><div class="copy">${copy}</div><div class="art">${art}</div></div>`;
const phones=(a,b)=>`<div class="pair">${phone(b,'شاشة التطبيق')}${phone(a,'تطبيق أرخص لك')}</div>`;
const flow=(pairs,style='')=>`<div class="flow ${style}">${pairs.map(([i,t])=>`<div>${icon(i)}<b>${t}</b></div>`).join('')}</div>`;
const journey=[['cart','اكتشاف المنتج'],['trophy','المزايدة والفوز'],['store','الاستلام والدفع'],['star','نقاط الولاء']];
const systems=[
 ['phone','تطبيق الزبائن','يختار الزبون فرع الاستلام ويحدّد المنتج الذي يهمّه.'],
 ['trophy','نظام المزادات','يستقبل العروض ويحدّد الفائز عند الإغلاق.'],
 ['store','إدارة الفروع','يراجع الفرع الطلب ويؤكّد جاهزية المنتج.'],
 ['people','إدارة العملاء CRM','يربط ملف العميل نشاطه الإلكتروني بمشترياته الحضورية.'],
 ['bill','نظام الكاشير','يفحص الموظف الرمز ويسجّل الدفع النقدي والتسليم.'],
 ['star','برنامج الولاء','تُضاف النقاط للعمليات المؤهلة وفق إعدادات البرنامج.'],
 ['chart','لوحة الإدارة','تعرض مؤشرات النشاط والمبالغ المستلمة حسب الفرع والفترة.'],
 ['bell','التواصل والإشعارات','يتابع الزبون مستجدات الطلب من خلال الإشعارات.']
];
const profile=[
 ['نظرة عامة','المعلومات الشخصية وملخّص النشاط الأخير في مكان واحد.'],
 ['المزادات','يعرض سجل المشاركة والعروض التي قدّمها العميل.'],
 ['الطلبات','يراجع الموظف ما فاز به العميل وحالة الاستلام.'],
 ['المشتريات الحضورية','تظهر عمليات الشراء المسجّلة في الفروع وحالتها.'],
 ['سجل النقاط','يمكن تتبّع النقاط المكتسبة والمستبدلة وأسباب تغيّر الرصيد.'],
 ['المكافآت','يتابع الموظف طلبات الاستبدال وحالة تسليم المكافآت.'],
 ['المتابعات','يسجّل الفريق موعد المتابعة وما تمّ إنجازه.'],
 ['الشكاوى','تظهر الشكوى وحالة معالجتها وصولاً إلى الحل.'],
 ['سجل التواصل','يمكن للموظف الاطلاع على سجل التواصل السابق مع العميل.'],
 ['الملاحظات الداخلية','فقط الموظفون الذين لديهم صلاحية يمكنهم رؤية الملاحظات.']
];
const roles=[
 ['مدير النظام','جميع الفروع','يدير جميع الفروع والموظفين والصلاحيات والإعدادات.'],
 ['مدير الفرع','الفروع المحددة له','يتابع الطلبات والمنتجات وأداء الفروع المسؤول عنها.'],
 ['الكاشير','ضمن فرعه','يتحقق من الطلبات ويستلم المبالغ ويسلّم المنتجات للزبائن.'],
 ['موظف خدمة العملاء','مثال لدور مخصص','يتابع استفسارات العملاء وشكاواهم وملاحظاتهم.'],
 ['أدوار مخصصة','من لوحة الإدارة دون برمجة إضافية','يمكن للإدارة إنشاء دور جديد وتحديد صلاحياته حسب الحاجة.']
];
const tabs=(rows,cls='')=>`<div class="tabs ${cls}">${rows.map((row,i)=>`<button data-choice="${i}" aria-pressed="${i===0}">${row[0]}</button>`).join('')}</div>`;
const goals=[
 ['store','زيادة زيارات الزبائن للفروع','تشجيع الزبائن على زيارة الفروع من خلال المزادات الإلكترونية.'],
 ['cart','تعزيز المبيعات وولاء العملاء','تحفيز العملاء على تكرار الشراء من خلال النقاط والمكافآت.'],
 ['people','بناء قاعدة بيانات موحدة للعملاء','توحيد بيانات العملاء ومتابعة نشاطهم الإلكتروني ومشترياتهم الحضورية.'],
 ['chart','تحسين الرقابة على أداء الفروع','متابعة الطلبات والمبيعات والمبالغ المستلمة في كل فرع.']
];
const goalsHTML=()=>`<div class="goals">${goals.map(([k,t,s])=>`<div>${icon(k)}<div><h3>${t}</h3><p>${s}</p></div></div>`).join('')}</div>`;
const types=['العضوية البرونزية','العضوية الفضية','العضوية الذهبية'];
const network=(nodes)=>`<div class="nodes">${nodes.map(([k,t,s],i)=>`<button data-choice="${i}" aria-pressed="${i===0}">${icon(k)}${t}</button>`).join('')}</div>`;
const explain=t=>`<div class="explain" aria-live="polite">${t}</div>`;
const bullet=(iconName,text)=>`<div class="highlight">${icon(iconName)}${text}</div>`;
const avatar=k=>`<svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="37" fill="${k?'#ead6ae':'#a2d7bd'}"/><path d="M9 61Q38 34 67 61Q40 89 9 61" fill="${k?'#31547c':'#116951'}"/><path d="M28 41h20v14Q38 62 28 55" fill="#c88355"/><rect x="21" y="12" width="34" height="37" rx="16" fill="#ecac78"/><path d="M20 33Q13 8 39 8Q62 10 54 35L49 23Q33 18 24 27Z" fill="#352923"/><path d="M31 33h1m12 0h1m-11 8q4 3 8 0" stroke="#4b312a" stroke-width="2.2" stroke-linecap="round" fill="none"/>${k?'<path d="M19 29Q15 7 38 6Q61 7 57 29L51 20 38 15 24 20 18 48 11 53Z" fill="#7b4040"/>':''}</svg>`;
const auction=()=>`<div class="auction"><div class="lot">${photo('hero-groceries','سلّة مؤونة البيت')}<b>سلّة مؤونة البيت</b></div><div class="board"><div class="timer">${icon('clock')}<time dir="ltr">00:16</time></div><small>السعر الحالي</small><div id="price"><b dir="ltr">10,000</b> د.ع</div><div id="result" aria-live="polite"></div><div class="bidders">${['المزايد الأوّل','المزايدة الثانية'].map((a,k)=>`<button data-bid="${k}">${avatar(k)}<span>${a}</span><b>قدّم عرضاً</b></button>`).join('')}</div><button class="replay" id="repeat">${icon('replay')} إعادة المحاكاة</button></div></div>`;
const notices=[
 ['trophy','الفوز بالمزاد','مبروك! لقد فزت بالمزاد. يمكنك مراجعة تفاصيل طلبك داخل التطبيق.'],
 ['package','جاهزية الطلب','طلبك جاهز للاستلام من فرع أرخص لك المحدد في طلبك.'],
 ['clock','تذكير بالاستلام','نذكّرك بأن موعد استلام طلبك سينتهي قريباً.']
];
const messages=()=>`<section class="notices"><h2>نماذج الرسائل التلقائية</h2>
 ${notices.map(([k,title,text])=>`<div><span>${icon(k)}</span><div><h3>${title}</h3><p>${text}</p></div></div>`).join('')}
</section>`;
const techNode=(k,title,tech)=>`<div class="component ${k}">${mark(k)}<div><b>${title}</b><small dir="auto">${tech}</small></div></div>`;
const architecture=()=>`<div class="architecture">
 <section class="system"><h2>${icon('server')} التقنيات المستخدمة</h2>
  <div class="layer">
   ${techNode('flutter','تطبيق <bdi>Android</bdi> و <bdi>iOS</bdi>','Flutter / Dart')}
   ${techNode('html5','الموقع الإلكتروني ولوحة الإدارة','HTML5 / CSS3 / JavaScript')}
  </div>
  <div class="layer channels">
   ${techNode('link','الربط بين التطبيق والخادم','REST API')}
   ${techNode('pulse','تحديث المزادات بشكل مباشر','WebSocket')}
  </div>
  ${techNode('fastapi','النظام الخلفي','Python / FastAPI')}
  <div class="layer services">
   ${techNode('sqlite','قاعدة البيانات التجريبية','SQLite')}
   ${techNode('cloud','الخدمات الخارجية','واتساب والإشعارات · قيد التجهيز')}
  </div>
 </section>
 <div class="protection">
  <section><h2>${icon('shield')} حماية البيانات</h2>${list(['تحديد صلاحيات كل موظف.','حماية بيانات العملاء حسب الصلاحيات.','التحقق من الطلب قبل تسليم المنتج.','تسجيل العمليات لمراجعتها من قبل الإدارة.'])}</section>
  <section><h2>${icon('clock')} تجهيزات الإطلاق النهائي</h2>${points(['تجهيز السيرفر الرئيسي.','تأمين الاتصال بشهادة <bdi>SSL</bdi>.','النسخ الاحتياطي التلقائي للبيانات.','مراقبة أداء النظام.','تفعيل خدمات واتساب والإشعارات.'])}</section>
 </div>
</div>`;
const points=items=>`<ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul>`;
const stages=[
 ['done','ما تم إنجازه',['تطوير تطبيق الزبائن','تطوير الموقع الإلكتروني','إنشاء نظام المزادات','تجهيز لوحة الإدارة والفروع','إدارة العملاء وبرنامج الولاء','نظام الكاشير واستلام الطلبات']],
 ['clock','المرحلة الحالية',['عرض النسخة التجريبية','مراجعة النظام مع الإدارة','استلام الملاحظات والتعديلات','اعتماد التصميم وآلية العمل']],
 ['launch','الخطوات القادمة',['تنفيذ التعديلات المطلوبة','تجهيز السيرفر وربط الموقع','تفعيل الواتساب والإشعارات','إجراء الاختبارات النهائية','نشر التطبيق على <bdi>Google Play</bdi> و<bdi>App Store</bdi>','تدريب الموظفين وبدء التشغيل']]
];
const roadmap=()=>`<div class="road">${stages.map(([k,title,items],i)=>`<section class="phase ${k}">
 <div class="milestone"><span>${icon(k)}</span>${i===1?'<b>نحن هنا</b>':''}<strong>${pad(i+1)}</strong></div>
 <h2>${title}</h2>${points(items)}
 ${i===2?'':`<div class="connector">${icon('left')}</div>`}
</section>`).join('')}</div>`;
const management=[
 ['edit','الموافقة على التصميم وطريقة العمل'],['people','توفير بيانات الفروع والموظفين'],['image','توفير صور المنتجات ومعلوماتها'],
 ['clock','تحديد شروط المزادات ومدة الاستلام'],['gift','تحديد نظام النقاط والهدايا'],['msg','توفير رقم واتساب الرسمي والوثائق المطلوبة'],['bill','الموافقة على شروط الاستخدام والخصوصية']
];
const development=[
 ['laptop','تنفيذ التعديلات المطلوبة'],['server','تجهيز السيرفر وربط الموقع'],['lock','تأمين الموقع وحماية البيانات'],
 ['bell','تفعيل الواتساب والإشعارات'],['test','اختبار النظام بالكامل'],['phone','تجهيز التطبيق للنشر على <bdi>Google Play</bdi> و<bdi>App Store</bdi>'],['learn','تدريب الموظفين وتسليم النظام']
];
const responsibilities=(k,title,rows)=>`<section class="party team-${k}"><h2>${icon(k)} ${title}</h2>
 <ul>${rows.map(([symbol,text])=>`<li>${icon(symbol)}<span>${text}</span></li>`).join('')}</ul>
</section>`;
const slides=[
 t=>split(`${label('عرض المنصة')}<h1>${t}</h1><h2>منصة متكاملة للمزادات الإلكترونية وإدارة العملاء والولاء</h2><p class="intro">تجربة تسوّق أكثر تفاعلاً، وإدارة أكثر كفاءة</p>${domain}`,phones('home','details'),'cover'),
 t=>split(label('الرؤية والأهداف')+head(t)+goalsHTML(),photo('hero-pickup','أكياس تسوّق جاهزة للاستلام'),'vision'),
 t=>head(t)+`<div class="eco">${network(systems)}<div class="hub">${logo}${explain(systems[0][2])}</div></div>`+flow(journey),
 t=>split(label('تطبيق الزبائن')+head(t,'واجهة عربية لمتابعة المزادات والطلبات من الهاتف.')+list(['تصفّح المنتجات وقارن الأسعار','تابع عروضك ونشاطك الشخصي','راجع طلباتك وحالة الاستلام']),phones('ios','history')),
 t=>split(label('تطبيق الزبائن')+head(t,'يستطيع الزبون استكشاف العروض قبل تسجيل الدخول.')+list(['اختيار فرع الاستلام','تصفّح البنرات والمنتجات والمزادات المتاحة','معرفة السعر والوقت المتبقي'])+bullet('phone','جرّب التطبيق الآن'),phones('home','branches')),
 t=>split(label('حساب الزبون')+head(t)+list(['إدخال رقم الهاتف','استلام رمز التحقق عبر واتساب','تأكيد الرمز','الدخول إلى الحساب'],true)+note('للموظفين مسار دخول منفصل.'),`<div class="auth"><div class="bubble">${icon('msg')}<strong>واتساب</strong></div><div class="code">${icon('shield')}<b>رمز التحقق</b><span>• • • • • •</span></div>${bullet('clock','محاكاة فقط')}<p>التفعيل الفعلي لواتساب قيد الانتظار.</p></div>`),
 t=>split(label('قبل تقديم العرض')+head(t,'الصورة والوصف والكمية وفرع الاستلام أمام الزبون قبل أن يزايد.')+list(['السعر الابتدائي والحالي والوقت المتبقي','أول عرض يبدأ من سعر البداية على الأقل','العرض التالي يغطّي السعر الحالي و'+increment])+note('المبلغ لكامل الحزمة، وللمزاد فائز واحد.'),phones('details','bid')),
 t=>`<div class="simhead">${head(t)}${label('محاكاة توضيحية للمزاد')}</div>${auction()}${note('اضغط على أحد المشاركين لتقديم عرض توضيحي. الأسعار بالدينار العراقي، والمحاكاة منفصلة عن المزادات الفعلية.')}`,
 t=>split(label('نتيجة المزاد')+head(t)+list(['ينتهي وقت المزايدة','يفوز صاحب أعلى عرض مقبول','يُنشأ طلب للفائز','تبدأ مدة الاستلام بعد انتهاء المزاد.','يظهر رمز الاستلام بعد تأكيد جاهزية الطلب'],true),phone('winner','طلب فائز جاهز للاستلام')+`<div class="mockqr">${icon('qr')}رمز توضيحي<br>غير صالح للاستلام</div>`),
 t=>split(label('نظام الكاشير')+head(t)+list(['فحص رمز الاستلام','تحقّق الخادم من الطلب والفرع والمهلة','استلام المبلغ نقداً','تسليم المنتج للزبون','تسجيل العملية ومنع تكرار التسليم'],true),laptop('cashier','واجهة الاستلام النقدي'),'wide'),
 t=>split(label('لوحة التحكم')+head(t)+list(['المزادات النشطة والطلبات بانتظار الاستلام','متابعة مبيعات المزادات والمبالغ المستلمة','العملاء الجدد والشكاوى المفتوحة','مقارنة أداء الفروع وتحليل نتائجها'])+note('الرسوم من لوحة الإدارة ببيانات تجريبية.'),laptop('dashboard','مؤشرات الأداء والرسوم البيانية'),'wide'),
 t=>split(label('تشغيل الفروع')+head(t,'لكل فرع منتجاته وكمياته المتاحة.')+list(['إضافة المنتج ورفع صوره','ضبط الكمية ومتابعة المتاح والمحجوز','إنشاء المزاد وتحديد الكمية والسعر والوقت'])+note('يُحجز المخزون عند النشر ويعود للمتاح عند الإلغاء أو انتهاء مهلة الاستلام.'),laptop('inventory','المنتجات والمخزون'),'wide'),
 t=>split(label('إدارة الفروع')+head(t)+list(['تحديث بيانات الفروع وتخصيص الموظفين','متابعة الطلبات وعمليات الاستلام','متابعة المبيعات ومقارنة أداء الفروع.'])+note('توزيع توضيحي للفروع.'),`<div class="branchmap"><div>${icon('monitor')}الإدارة المركزية</div><div class="wires"></div><div class="branches">${['أ','ب','ج'].map(k=>`<span>${icon('store')}الفرع ${k}</span>`).join('')}</div></div>`),
 t=>split(label('إدارة العملاء  ·  CRM')+head(t,'يربط الفريق بيانات زبون التطبيق بسجله الحضوري عند تطابق رقم الهاتف.')+list(['تسجيل زبائن الفرع والعملاء الإلكترونيين','البحث والتصفية حسب الفرع والمصدر والشريحة','تصنيف العملاء وتصدير البيانات إلى Excel']),`${flow([['phone','عبر التطبيق'],['store','داخل الفرع'],['people','ملف موحّد']])}${laptop('customers','البحث وتصفية العملاء')}`,'wide stacked'),
 t=>head(t)+`<div class="profile"><div>${label('عميل تجريبي')}${tabs(profile)}</div><div>${photo('profile','أقسام الملف والنشاط الأخير','screen')}${explain(profile[0][1])}</div></div>`,
 t=>head(t,'يكسب الزبون نقاطاً عن المشتريات المؤهّلة ويتابع رصيده وتقدّمه نحو العضوية التالية.')+`<div class="metals">${types.map((t,i)=>`<div class="metal m${i}">${icon('star')}<span>أرخص لك</span><strong>${t}</strong><i></i></div>`).join('')}</div>`+note('تحدّد الإدارة شروط اكتساب النقاط والترقية لتشجيع تكرار الشراء.'),
 t=>split(label('نادي الولاء')+head(t)+list(['الإدارة تحدد الهدايا وعدد النقاط المطلوبة لكل هدية.','يمكن تحديد الفروع وفئات العملاء المستفيدة من كل هدية.','يستبدل الموظف نقاط الزبون ويسلّمه الهدية.'])+note('تحدد إدارة أرخص لك الهدايا وشروط الحصول عليها.'),`${phone('rewards','المكافآت المتاحة')}<div class="gift">${photo('product-coffee','مثال لمكافأة قهوة')}<b>مثال · عبوة قهوة</b></div>`),
 t=>split(label('المتابعات والشكاوى')+head(t,'يستطيع الزبون ربط الشكوى بطلبه ومتابعة حالتها.')+list(['يسجّل الموظف الملاحظة وينشئ متابعة','يفتح شكوى عند الحاجة ويتابع المعالجة','يوثّق الحل ويحفظ سجل النشاط'],true),phone('support','المساعدة والشكاوى')),
 t=>head(t)+split(messages(),photo('communication','لوحة إدارة التواصل وتقارير تسليم الرسائل','screen')+
  '<p>يمكن إرسال رسائل التحقق والترحيب والفوز بالمزاد وتذكير العملاء بموعد الاستلام، بالإضافة إلى الرسائل الفردية والحملات الإعلانية.</p>','stacked notifications')+
  note('يتطلب الإرسال الفعلي تفعيل حساب واتساب الرسمي واعتماد القوالب.'),
 t=>head(t,'يمكن للإدارة تحديد صلاحيات كل موظف والفروع التي يعمل فيها، وتفعيل حسابه أو إيقافه.')+`<div class="roles">${tabs(roles)}<div class="role">${icon('shield')}${explain('')}</div></div>`+note('اختر أي دور لمعرفة صلاحياته.'),
 t=>split(label('التقارير والتحليلات')+head(t)+list(['مبيعات المزادات والطلبات المستلمة','المبالغ النقدية المستلمة','متابعة المبيعات ومقارنة أداء الفروع.','متابعة نمو عدد العملاء وتقارير برنامج الولاء','تصدير بيانات العملاء والمشتريات إلى Excel'])+note('تُحسب المبالغ النقدية من طلبات المزادات التي تم تسليمها فقط. وتظهر المشتريات الحضورية بشكل منفصل.'),laptop('reports','تقارير العملاء والولاء'),'wide'),
 t=>head(t)+architecture(),
 t=>head(t)+roadmap(),
 t=>head(t,'الخطوات المطلوبة لبدء التشغيل')+`<div class="duties">
  ${responsibilities('store','إدارة أرخص لك',management)}
  <span class="together">${icon('handshake')}</span>
  ${responsibilities('laptop','فريق التطوير',development)}
 </div><strong class="shared">هدفنا المشترك هو إطلاق منصة ناجحة ومستقرة</strong>`,
 t=>`<div class="closing">${head(t)}<div class="signature">${logo}<p>تقديم وتطوير</p><h2>محمد علي آل طه</h2><p>معمار أنظمة ومطور أعمال تقنية</p>
  <a href="https://sma-altaha.com/" dir="ltr" target="_blank" rel="noopener noreferrer">SMA-Altaha.com</a>
 </div></div>`
];

const stage=$('#stage'), catalog=$('#catalog'), viewer=$('#viewer');
const key='arkhas.presentation.slide';
let current=-1, clock, scale=1, touch;
const setIcon=(s,k)=>$(s).innerHTML=icon(k);
setIcon('#grid','grid'); setIcon('#full','full'); setIcon('#prev','right');
document.querySelectorAll('[data-close]').forEach(b=>{
 b.innerHTML=icon('close');b.onclick=()=>b.closest('dialog').close();
});
function runAuction(){
 clearInterval(clock);
 const users=[...stage.querySelectorAll('[data-bid]')];
 const price=$('#price b'),time=$('time'),result=$('#result');
 let total=10000,leader=-1,last=0;
 const start=Date.now();
 function bid(who) {
   if(leader===who||Date.now()-start>=16000)return;
   leader=who;total+=5000;
   price.textContent=total.toLocaleString('en-US');
   users.forEach((b,i)=>{b.classList.toggle('leader',i===who);b.disabled=i===who;b.querySelector('b').textContent=i===who?'أعلى عرض':'زايد الآن'});
   result.textContent='تمّ قبول عرض '+users[who].querySelector('span').textContent;
   price.parentElement.classList.remove('pop');void price.offsetWidth;price.parentElement.classList.add('pop');
 }
 function tick(){
   const elapsed=Date.now()-start;
   const remain=Math.max(0,Math.ceil((16000-elapsed)/1000));
   time.textContent='00:'+pad(remain);
   if(remain===0){
     clearInterval(clock);users.forEach(b=>b.disabled=true);
     if(leader>=0){result.innerHTML=icon('trophy')+' الفائز · '+users[leader].querySelector('span').textContent;users[leader].querySelector('b').textContent='فاز بالمزاد'}
     else result.textContent='انتهى الوقت. أعد المحاكاة.';
     return;
   }
   if(elapsed>2000+last*4000 && last<3){if(total<10000+(last+1)*5000)bid(leader===0?1:0);last++}
 }
 users.forEach((b,i)=>b.onclick=()=>bid(i));
 result.textContent='سعر البداية · بانتظار أول عرض';
 $('#repeat').onclick=()=>render(current);
 clock=setInterval(tick,200);tick()
}
function choose(i){
 const text=$('.explain');
 stage.querySelectorAll('[data-choice]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 if(current===2)text.textContent=systems[i][2];
 if(current===14)text.textContent=profile[i][1];
 if(current===19){const [name,scope,s]=roles[i];text.innerHTML=`<h2>${name}</h2><strong>${scope}</strong><p>${s}</p>`}
}
function render(i){
 clearInterval(clock);
 current=i;
 document.body.classList.toggle('dark',dark.includes(i));
 stage.innerHTML=`<article class="slide s${i+1}">${slides[i](titles[i])}</article>`;
 stage.scrollTop=0;$('#chapter').textContent=section(i);
 $('#count').innerHTML=`<b>${pad(i+1)}</b><span> / 25</span>`;
 $('#progress i').style.width=((i+1)*4)+'%'; $('#progress').setAttribute('aria-valuenow',i+1);
 $('#prev').disabled=i===0;
 $('#next').innerHTML=i===24?'البداية '+icon('replay'):'التالي '+icon('left');
 document.title=titles[i]+' | عرض أرخص لك';
 if(i===7)runAuction();
 if(i===19)choose(0);
 try{localStorage.setItem(key,String(i+1))}catch{}
}
function go(i,replace=false){
 if(i<0||i>=slides.length)return;
 const hash='#slide-'+(i+1);
 if(location.hash!==hash){
  try{history[replace?'replaceState':'pushState'](null,'',hash)}catch{location.hash=hash}
 }
 render(i);
}
function loadSlide(){
 let n=1;
 if(location.hash)n=Number(location.hash.replace(/^#(?:slide-)?/,''));
 else{try{n=Number(localStorage.getItem(key))}catch{}}
 go(Number.isInteger(n)&&n>=1&&n<=25?n-1:0,true)
}
window.addEventListener('hashchange',loadSlide);
$('#prev').onclick=()=>go(current-1);
$('#next').onclick=()=>go((current+1)%25);
$('#grid').onclick=$('#count').onclick=()=>{
 $('#thumbs').innerHTML=titles.map((title,i)=>`<button data-page="${i}" aria-current="${current===i}"><span class="mini ${dark.includes(i)?'deep':''}"><strong>${pad(i+1)}</strong>${svg[preview[i]]?icon(preview[i]):slideImage(preview[i],'')}</span>${title}</button>`).join('');
 catalog.showModal();$('#thumbs [aria-current=true]').scrollIntoView({block:'nearest'});
};
$('#thumbs').onclick=e=>{
 const b=e.target.closest('[data-page]');if(!b)return;catalog.close();go(+b.dataset.page)
};
function fullscreen(){
 if(document.fullscreenElement)document.exitFullscreen();
 else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>document.body.classList.toggle('focus'));
 else document.body.classList.toggle('focus');
}
$('#full').onclick=fullscreen;
function zoom(delta){
 scale=Math.min(5,Math.max(1,scale+delta));
 $('#large').style.width=(scale*100)+'%';
 $('#large').style.height=scale===1?'100%':'auto';
 const overlay=$('#zoomspace .increment');
 if(overlay){
  overlay.style.width=$('#large').style.width;
  overlay.style.height=$('#large').style.height;
 }
 $('#smaller').disabled=scale===1;$('#bigger').disabled=scale===5;
}
$('#smaller').onclick=()=>zoom(-1);$('#bigger').onclick=()=>zoom(1);
$('#large').onclick=()=>zoom(scale===1?1:-5);
stage.onclick=e=>{
 const choice=e.target.closest('[data-choice]');if(choice)choose(+choice.dataset.choice);
 const image=e.target.closest('[data-zoom]');if(!image)return;
 $('#large').src=asset(image.dataset.zoom);$('#large').alt=image.querySelector('img').alt;
 $('#zoomspace .increment')?.remove();
 $('#large').insertAdjacentHTML('afterend',incrementLabel(image.dataset.zoom));
 viewer.showModal();zoom(-5);$('#zoomspace').scrollTo(0,0);
};
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(viewer.open){if(e.key==='+')zoom(1);if(e.key==='-')zoom(-1);return}
 if(catalog.open)return;
 if(e.code==='Space'&&e.target.closest('button'))return;
 const action={ArrowLeft:()=>go(current+1),ArrowRight:()=>go(current-1),PageDown:()=>go(current+1),PageUp:()=>go(current-1),' ':()=>go(current+1),Home:()=>go(0),End:()=>go(24),g:()=>$('#grid').click(),f:fullscreen,Escape:()=>document.body.classList.remove('focus')}[e.key];
 if(action){e.preventDefault();action()}
});
stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
stage.addEventListener('touchcancel',()=>touch=null,{passive:true});
stage.addEventListener('touchend',e=>{
 if(!touch||e.touches.length)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 touch=null;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.7)go(current+(dx>0?1:-1))
},{passive:true});
loadSlide();
if('serviceWorker' in navigator && location.protocol==='https:'){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  $('#cached').hidden=false;
  $('#cached').innerHTML=icon('check')+' متاح دون اتصال';
 }).catch(()=>{});
}
