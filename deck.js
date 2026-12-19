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
 play:'M6 3l15 9-15 9Z'
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${svg[k]}"/></svg>`;
const chapters=['الرؤية','تجربة الزبون','الاستلام والتشغيل','إدارة العملاء والولاء','الإدارة والتحليلات','الاستعداد للإطلاق'];
const section = i=>chapters[i<3?0:i<9?1:i<13?2:i<19?3:i<22?4:5];
const asset=n=>`./assets/${n}.webp`;
const logo='<img class="brand" src="./assets/brand-logo.png" alt="أرخص لك">';
const domain='<span class="domain" dir="ltr">arkhasluk.com</span>';
const titles=[
'أرخص لك','أهداف المنصة الرقمية','منظومة رقمية متكاملة','تجربة تسوّق بين يدي الزبون','الصفحة الرئيسية','دخول سهل باستخدام رقم الهاتف','تفاصيل المزاد','المزايدة المباشرة','من المشاركة إلى الفوز','استلام سريع ومنظم','نظرة شاملة على أداء المنصة','إدارة المنتجات والمخزون','إدارة مركزية للفروع','قاعدة بيانات موحّدة للعملاء','الملف الموحّد للعميل','برنامج الولاء','المكافآت واستبدال النقاط','تحسين تجربة الزبون','تواصل مباشر مع العملاء','لكل موظف صلاحياته','قرارات مبنية على البيانات','البنية التقنية وحماية البيانات','مراحل الإطلاق','متطلبات التشغيل','نحو تجربة تسوّق أكثر تفاعلاً وولاءً'
];
const preview=['home','store','grid','ios','home','msg','details','hero-groceries','winner','cashier','dashboard','inventory','pin','customers','profile','star','rewards','support','communication','key','reports','server','chart','check','hero-pickup'];
const dark=[0,2,7,10,15,21,24];
const pad=n=>String(n).padStart(2,'0');
const list=(items,ordered=false)=>`<ul class="list ${ordered?'steps':''}">${items.map((t,i)=>`<li><span>${ordered?pad(i+1):icon('check')}</span>${t}</li>`).join('')}</ul>`;
const label=t=>`<span class="label">${t}</span>`;
const head=(t,intro='')=>`<h1>${t}</h1>${intro?`<p class="intro">${intro}</p>`:''}`;
const note=t=>`<p class="note">${t}</p>`;
const photo=(n,alt,kind='picture')=>`<button class="zoomable ${kind}" data-zoom="${n}" aria-label="تكبير صورة ${alt}"><img src="${asset(n)}" alt="${alt}"><span class="lens">${icon('zoom')}</span></button>`;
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
 ['chart','لوحة الإدارة','تعرض مؤشرات النشاط والمقبوضات حسب الفرع والفترة.'],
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
 ['سجل التواصل','يراجع الموظف التواصل السابق قبل الردّ على العميل.'],
 ['الملاحظات الداخلية','تظهر ملاحظات الفريق للموظفين المخوّلين فقط.']
];
const roles=[
 ['مدير النظام','جميع الفروع','يدير حسابات الموظفين، وينشئ الأدوار ويخصّص الصلاحيات ويراجع سجل العمليات.'],
 ['مدير الفرع','ضمن فرعه','يدير المنتجات والمخزون والمزادات والطلبات، ويتابع الشكاوى والتقارير.'],
 ['الكاشير','ضمن فرعه','يفحص رمز الاستلام، ويؤكّد قبض النقد، ويسجّل المشتريات ويسلّم المكافآت.'],
 ['موظف خدمة العملاء','مثال لدور مخصّص','يمكن منحه عرض العملاء وإنشاء المتابعات ومعالجة الشكاوى في الفروع المحدّدة.'],
 ['أدوار مخصّصة','بحسب التكليف','تبدأ من دون صلاحيات. تبقى إدارة الموظفين والأدوار محصورة بمدير النظام.']
];
const tabs=(rows,cls='')=>`<div class="tabs ${cls}">${rows.map((row,i)=>`<button data-choice="${i}" aria-pressed="${i===0}">${row[0]}</button>`).join('')}</div>`;
const goals=[
 ['store','زيادة زيارات الزبائن للفروع','تشجيع الزبائن على زيارة الفروع من خلال المزادات الإلكترونية.'],
 ['cart','تعزيز المبيعات وولاء العملاء','تحفيز العملاء على تكرار الشراء من خلال النقاط والمكافآت.'],
 ['people','بناء قاعدة بيانات موحدة للعملاء','توحيد بيانات العملاء ومتابعة نشاطهم الإلكتروني ومشترياتهم الحضورية.'],
 ['chart','تحسين الرقابة على أداء الفروع','متابعة الطلبات والإيرادات والعمليات المسجلة في كل فرع.']
];
const goalsHTML=()=>`<div class="goals">${goals.map(([k,t,s])=>`<div>${icon(k)}<div><h3>${t}</h3><p>${s}</p></div></div>`).join('')}</div>`;
const types=['العضوية البرونزية','العضوية الفضية','العضوية الذهبية'];
const network=(nodes)=>`<div class="nodes">${nodes.map(([k,t,s],i)=>`<button data-choice="${i}" aria-pressed="${i===0}">${icon(k)}${t}</button>`).join('')}</div>`;
const explain=t=>`<div class="explain" aria-live="polite">${t}</div>`;
const bullet=(iconName,text)=>`<div class="highlight">${icon(iconName)}${text}</div>`;
const avatar=k=>`<svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="37" fill="${k?'#ead6ae':'#a2d7bd'}"/><path d="M9 61Q38 34 67 61Q40 89 9 61" fill="${k?'#31547c':'#116951'}"/><path d="M28 41h20v14Q38 62 28 55" fill="#c88355"/><rect x="21" y="12" width="34" height="37" rx="16" fill="#ecac78"/><path d="M20 33Q13 8 39 8Q62 10 54 35L49 23Q33 18 24 27Z" fill="#352923"/><path d="M31 33h1m12 0h1m-11 8q4 3 8 0" stroke="#4b312a" stroke-width="2.2" stroke-linecap="round" fill="none"/>${k?'<path d="M19 29Q15 7 38 6Q61 7 57 29L51 20 38 15 24 20 18 48 11 53Z" fill="#7b4040"/>':''}</svg>`;
const auction=()=>`<div class="auction"><div class="lot">${photo('hero-groceries','سلّة مؤونة البيت')}<b>سلّة مؤونة البيت</b></div><div class="board"><div class="timer">${icon('clock')}<time dir="ltr">00:16</time></div><small>السعر الحالي</small><div id="price"><b dir="ltr">10,000</b> د.ع</div><div id="result" aria-live="polite"></div><div class="bidders">${['المزايد الأوّل','المزايدة الثانية'].map((a,k)=>`<button data-bid="${k}">${avatar(k)}<span>${a}</span><b>قدّم عرضاً</b></button>`).join('')}</div><button class="replay" id="repeat">${icon('replay')} إعادة المحاكاة</button></div></div>`;
const slides=[
 t=>split(`${label('عرض المنصة')}<h1>${t}</h1><h2>منصة متكاملة للمزادات الإلكترونية وإدارة العملاء والولاء</h2><p class="intro">تجربة تسوّق أكثر تفاعلاً، وإدارة أكثر كفاءة</p>${domain}`,phones('home','details'),'cover'),
 t=>split(label('الرؤية والأهداف')+head(t)+goalsHTML(),photo('hero-pickup','أكياس تسوّق جاهزة للاستلام'),'vision'),
 t=>head(t)+`<div class="eco">${network(systems)}<div class="hub">${logo}${explain(systems[0][2])}</div></div>`+flow(journey),
 t=>split(label('تطبيق الزبائن')+head(t,'واجهة عربية لمتابعة المزادات والطلبات من الهاتف.')+list(['تصفّح المنتجات وقارن الأسعار','تابع عروضك ونشاطك الشخصي','راجع طلباتك وحالة الاستلام'])+note('نسختان تجريبيتان جرى اختبارهما على محاكيَي Android وiOS. النشر على المتاجر لم يتمّ بعد.'),phones('ios','history')),
 t=>split(label('تطبيق الزبائن')+head(t,'يستطيع الزبون استكشاف العروض قبل تسجيل الدخول.')+list(['اختيار فرع الاستلام','تصفّح البنرات والمنتجات والمزادات المتاحة','معرفة السعر والوقت المتبقي'])+bullet('phone','جرّب التطبيق الآن'),phones('home','branches')),
 t=>split(label('حساب الزبون')+head(t)+list(['إدخال رقم الهاتف','استلام رمز التحقق عبر واتساب','تأكيد الرمز','الدخول إلى الحساب'],true)+note('للموظفين مسار دخول منفصل.'),`<div class="auth"><div class="bubble">${icon('msg')}<strong>واتساب</strong></div><div class="code">${icon('shield')}<b>رمز التحقق</b><span>• • • • • •</span></div>${bullet('clock','محاكاة فقط')}<p>التفعيل الفعلي لواتساب قيد الانتظار.</p></div>`),
 t=>split(label('قبل تقديم العرض')+head(t,'الصورة والوصف والكمية وفرع الاستلام أمام الزبون قبل أن يزايد.')+list(['السعر الابتدائي والحالي والوقت المتبقي','أول عرض يبدأ من سعر البداية على الأقل','العرض التالي يغطّي السعر الحالي والزيادة الدنيا'])+note('المبلغ لكامل الحزمة، وللمزاد فائز واحد.'),phones('details','bid')),
 t=>`<div class="simhead">${head(t)}${label('محاكاة توضيحية للمزاد')}</div>${auction()}${note('اضغط على أحد المشاركين لتقديم عرض توضيحي. الأسعار بالدينار العراقي، والمحاكاة منفصلة عن المزادات الفعلية.')}`,
 t=>split(label('نتيجة المزاد')+head(t)+list(['ينتهي وقت المزايدة','يفوز صاحب أعلى عرض مقبول','يُنشأ طلب للفائز','تُحسب المهلة من نهاية المزاد','يظهر رمز الاستلام بعد تأكيد جاهزية الطلب'],true),phone('winner','طلب فائز جاهز للاستلام')+`<div class="mockqr">${icon('qr')}رمز توضيحي<br>غير صالح للاستلام</div>`),
 t=>split(label('نظام الكاشير')+head(t)+list(['فحص رمز الاستلام','تحقّق الخادم من الطلب والفرع والمهلة','استلام المبلغ نقداً','تسليم المنتج للزبون','تسجيل العملية ومنع تكرار التسليم'],true),laptop('cashier','واجهة الاستلام النقدي'),'wide'),
 t=>split(label('لوحة التحكم')+head(t)+list(['المزادات النشطة والطلبات بانتظار الاستلام','إيراد المزادات والنقد المؤكّد','العملاء الجدد والشكاوى المفتوحة','متابعة أداء الفروع خلال الفترة المختارة'])+note('الرسوم من لوحة الإدارة ببيانات تجريبية.'),laptop('dashboard','مؤشرات الأداء والرسوم البيانية'),'wide'),
 t=>split(label('تشغيل الفروع')+head(t,'لكل فرع منتجاته وكمياته المتاحة.')+list(['إضافة المنتج ورفع صوره','ضبط الكمية ومتابعة المتاح والمحجوز','إنشاء المزاد وتحديد الكمية والسعر والوقت'])+note('يُحجز المخزون عند النشر ويعود للمتاح عند الإلغاء أو انتهاء مهلة الاستلام.'),laptop('inventory','المنتجات والمخزون'),'wide'),
 t=>split(label('إدارة الفروع')+head(t)+list(['تحديث بيانات الفروع وتخصيص الموظفين','متابعة الطلبات وعمليات الاستلام','مراجعة الإيرادات المسجّلة ومقارنة مؤشرات الفروع'])+note('توزيع توضيحي للفروع.'),`<div class="branchmap"><div>${icon('monitor')}الإدارة المركزية</div><div class="wires"></div><div class="branches">${['أ','ب','ج'].map(k=>`<span>${icon('store')}الفرع ${k}</span>`).join('')}</div></div>`),
 t=>split(label('إدارة العملاء  ·  CRM')+head(t,'يربط الفريق بيانات زبون التطبيق بسجله الحضوري عند تطابق رقم الهاتف.')+list(['تسجيل زبائن الفرع والعملاء الإلكترونيين','البحث والتصفية حسب الفرع والمصدر والشريحة','تصنيف العملاء وتصدير البيانات إلى Excel']),`${flow([['phone','عبر التطبيق'],['store','داخل الفرع'],['people','ملف موحّد']])}${laptop('customers','البحث وتصفية العملاء')}`,'wide stacked'),
 t=>head(t)+`<div class="profile"><div>${label('عميل تجريبي')}${tabs(profile)}</div><div>${photo('profile','أقسام الملف والنشاط الأخير','screen')}${explain(profile[0][1])}</div></div>`,
 t=>head(t,'يكسب الزبون نقاطاً عن المشتريات المؤهّلة ويتابع رصيده وتقدّمه نحو العضوية التالية.')+`<div class="metals">${types.map((t,i)=>`<div class="metal m${i}">${icon('star')}<span>أرخص لك</span><strong>${t}</strong><i></i></div>`).join('')}</div>`+note('تحدّد الإدارة شروط اكتساب النقاط والترقية لتشجيع تكرار الشراء.'),
 t=>split(label('نادي الولاء')+head(t)+list(['تحدّد الإدارة المكافأة وكلفتها بالنقاط والكميات','تختار الفروع ومستويات العضوية المؤهّلة','يستبدل الموظف النقاط ويسجّل تسليم المكافأة'])+note('أمثلة توضيحية تخضع للاعتماد التجاري.'),`${phone('rewards','المكافآت المتاحة')}<div class="gift">${photo('product-coffee','مثال لمكافأة قهوة')}<b>عبوة قهوة</b></div>`),
 t=>split(label('المتابعات والشكاوى')+head(t,'يستطيع الزبون ربط الشكوى بطلبه ومتابعة حالتها.')+list(['يسجّل الموظف الملاحظة وينشئ متابعة','يفتح شكوى عند الحاجة ويتابع المعالجة','يوثّق الحل ويحفظ سجل النشاط'],true),phone('support','المساعدة والشكاوى')),
 t=>split(label('التواصل عبر واتساب')+head(t)+`<div class="chat"><b>${icon('msg')} محادثة توضيحية</b><p>أهلاً بك في أرخص لك. مبروك، فزت بالمزاد!</p><p>متى أستلم طلبي؟</p><p>طلبك جاهز الآن. راجع مهلة الاستلام في التطبيق.</p></div>`+note('الإرسال الخارجي يتطلّب تفعيل Meta واعتماد القوالب. الرسائل هنا محاكاة.'),`${photo('communication','تقارير تسليم الرسائل','screen')}${note('الاستخدامات المستهدفة تشمل التحقق والترحيب والفوز وجاهزية الطلب والتذكير بالاستلام والنقاط والترقية والرسائل الفردية والحملات وتقارير التسليم.')}`,'stacked chatlayout'),
 t=>head(t,'يحدّد مدير النظام الفروع والصلاحيات، ويفعّل حسابات الموظفين أو يعطّلها.')+`<div class="roles">${tabs(roles)}<div class="role">${icon('shield')}${explain('')}</div></div>`+note('اختر دوراً لمقارنة نطاق العمل. الصلاحيات المعروضة أمثلة من الإعدادات الأساسية.'),
 t=>split(label('التقارير والتحليلات')+head(t)+list(['إيرادات المزادات المسلّمة والمبالغ النقدية المؤكّدة','أداء الفروع والطلبات المستلمة','نمو قاعدة العملاء وتقارير الولاء','تصدير البيانات المتاحة إلى Excel'])+note('تقارير تشغيلية ببيانات تجريبية. لا تشمل نظام محاسبة متكاملاً أو ربطاً بنقاط البيع.'),laptop('reports','تقارير العملاء والولاء'),'wide'),
 t=>head(t)+`<div class="architecture"><div>${flow([['phone','تطبيق الهاتف'],['monitor','منصة الويب']])}<span>${icon('server')}الخادم</span>${flow([['shield','إدارة الصلاحيات'],['db','قاعدة البيانات'],['cloud','الخدمات الخارجية']])}</div><div class="security"><h3>مطبّق في النظام</h3><p>صلاحيات حسب الدور والفرع، والتحقّق من الطلب قبل التسليم، وتسجيل العمليات.</p><h3>ضمن تجهيز بيئة التشغيل</h3><p>شهادة SSL، والنسخ الاحتياطي الآلي، والمراقبة، وتفعيل الخدمات الخارجية.</p></div></div>`,
 t=>head(t)+`<div class="road">${[['جاهز للعرض','المنصة الأساسية والمزادات','لوحة الإدارة وإدارة العملاء','برنامج الولاء وتطبيق الزبائن'],['بانتظار الاعتماد','مراجعة النسخة التجريبية','تسجيل الملاحظات وتنفيذها','تجهيز بيئة التشغيل'],['خطوات الإطلاق','تفعيل الخدمات الخارجية','الاختبارات النهائية والنشر على المتاجر','تدريب الموظفين والإطلاق']].map(([a,...items],i)=>`<div><strong>${pad(i+1)}</strong><h3>${a}</h3>${items.map(text=>`<p>${text}</p>`).join('')}</div>`).join('')}</div>`,
 t=>head(t)+`<div class="duties"><div><h3>${icon('store')} المطلوب من إدارة أرخص لك</h3>${list(['اعتماد التصميم وآلية العمل','توفير بيانات الفروع والموظفين وصور المنتجات ومعلوماتها','اعتماد قوانين المزادات ومهلة الاستلام وسياسة عدم الاستلام','اعتماد قواعد الولاء وتحديد المكافآت','تجهيز رقم واتساب الرسمي والمستندات التجارية المطلوبة','اعتماد سياسات الاستخدام والخصوصية'])}</div><div><h3>${icon('monitor')} مسؤوليات فريق التطوير</h3>${list(['تنفيذ الملاحظات النهائية','تجهيز الخادم وربط النطاق وشهادة SSL','تفعيل خدمات واتساب وتجهيز الإشعارات','إجراء الاختبارات النهائية','تجهيز التطبيقات للنشر','تدريب الموظفين والتسليم الفني'])}</div></div>`,
 t=>split(label('شكراً لحضوركم')+head(t)+list(['اعتماد النسخة التجريبية','تسجيل الملاحظات النهائية','تحديد مسؤول التنسيق','الموافقة على بدء مرحلة التشغيل'],true),`<div class="signature">${logo}<p>تقديم وتطوير</p><h2>السيد محمد علي أشرف آل طه</h2><p>معمار أنظمة ومطور أعمال تقنية</p>${domain}</div>`,'closing')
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
 $('#thumbs').innerHTML=titles.map((title,i)=>`<button data-page="${i}" aria-current="${current===i}"><span class="mini ${dark.includes(i)?'deep':''}"><strong>${pad(i+1)}</strong>${svg[preview[i]]?icon(preview[i]):`<img src="${asset(preview[i])}" alt="">`}</span>${title}</button>`).join('');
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
 $('#smaller').disabled=scale===1;$('#bigger').disabled=scale===5;
}
$('#smaller').onclick=()=>zoom(-1);$('#bigger').onclick=()=>zoom(1);
$('#large').onclick=()=>zoom(scale===1?1:-5);
stage.onclick=e=>{
 const choice=e.target.closest('[data-choice]');if(choice)choose(+choice.dataset.choice);
 const image=e.target.closest('[data-zoom]');if(!image)return;
 $('#large').src=asset(image.dataset.zoom);$('#large').alt=image.querySelector('img').alt;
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
