{
// לוגו לקוח: כתובת ויחס רוחב-גובה. הגודל מחושב לפי שטח, כדי שכולם ייראו באותו משקל.
const L={1:["images/clients/nta.webp",1.78],2:["images/clients/mdclone.webp",6.75],3:["images/clients/checkpoint.webp",4.67],4:["images/clients/jfrog.webp",1.03],5:["images/clients/cognyte.webp",3.89],6:["images/clients/justice.webp?v=2",4.01],7:["images/clients/drs-rada.webp",11.84],8:["images/clients/amdocs.webp",4.6],9:["images/clients/inbal.webp",3.84],10:["images/clients/orbia.webp",2.59],11:["images/clients/mindspace.webp",4.79],12:["images/clients/stratasys.webp",3.31],13:["images/clients/tidhar.webp",3.92],15:["images/clients/hapoalim.webp",5.89]};L[14]=L[5];
const logo=(n,A,W,H,alt="")=>{const[u,r]=L[n],w=Math.min(Math.sqrt(A*r),W,H*r);return`<img src="${u}" alt="${alt}" width="${Math.round(w)}" height="${Math.round(w/r)}">`};
// חברי הצוותים, לפי סדר הא״ב. בלי ראשי צוותים ובלי פרטי קשר.
const M={1:"אורי אהרוני, טל מתניה, יסמין גרינהולץ, מיקה הדני, עומר ברזלי",
2:"אור לנציאנו, לירז יחזקאל, מור בונפאד, עדי ביבי",
3:"איתי וובר, בר בולנדי, ליאל סטרשינסקי, מיקה אשכנזי, רותם פולברש",
4:"אושר סימן טוב, אלה צדקה, גיל לחיאני, שיראל בידוש, שירה זקהיים ביריוקוב",
5:"דן כהן, דניאל פיינשטיין, פרל ביתן, רגינה אברהם, רומי מילר",
6:"אורי חמדי, אושר מיכאלי, אלינה חזנוב, כליל בן יהודה, לאון זלויצקי",
7:"גל גרוסמן, יובל גרוסמן, ירדן דניאל יוהנה, נורית שרון, שני מיטל יצחקוב",
8:"יעל גוליגר, יעל עיני, לירון דוידוב, ניצן בר",
9:"בר כהן, לינוי קחלון, לינור ביטון, ליעד שאבי, נועם טואטי",
10:"אורי שריקי, אלכסנדרה גולדפרב, יובל קצב, עדן בן דוד, תמר יחיאלי",
11:"אלסיד מורנו, בנימין גולן, רותם דורי, שי קלדרון, שיר יוסף",
12:"אופיר אמיר, אילן קמינקר, נופר אטדגי, פז מדבייר, רעות בראל",
13:"אביה מזרחי, ירין לב ארי, מאי עזר, שחר פריד",
14:"יובל פנחס, מעין כותני, סתיו לאק, עמר לנדאו",
15:"הלן סיימון, נוי אמזלג, עמית בירן פגץ, שיר רוטשילד"};
const T=[
{n:6,name:"SWIFT",logo:"images/teams/swift.webp",client:"משרד המשפטים",
 title:"מצפן הקריירה שלי",long:"כלי שעוזר למשפטנים בתחילת הדרך להכיר את אפשרויות הקידום במשרד. בוחרים תפקיד יעד על המפה ומקבלים תוכנית אישית: מה כבר יש, מה חסר ואיך משלימים. אפשר גם להתכונן לוועדת בוחנים.",url:"https://matzpen-hakariera.netlify.app/",
 shots:[["images/screens/swift-1.webp","מסך הכניסה ומפת התפקידים"],["images/screens/swift-2.webp","תוכנית ההתפתחות האישית"],["images/screens/swift-3.webp","סימולטור ועדת הבוחנים"]]},
{n:10,name:"Brix",logo:"images/teams/brix.webp",client:"Orbia",
 title:"Your Ripple",long:"מעטפת למידה רב-לשונית שממחישה לעובדי Orbia איך החלטות יומיומיות משפיעות על רווחיות הארגון. לצד הלומדה יש עזר אישי לשגרת העבודה, השראה מניסיונם של עמיתים וסוכן AI שמלווה ביוזמתו.",url:"https://soft-bombolone-09e6bd.netlify.app",
 shots:[["images/screens/brix-1.webp","האדווה של החלטה קטנה אחת"],["images/screens/brix-2.webp","ההודעה של סוכן ה-AI שבועיים אחרי הלומדה"],["images/screens/brix-3.webp","מרכז הידע של הלומדים"]]},
{n:1,name:"LearningHive",logo:"images/teams/learninghive.webp",client:"נת״ע",
 title:"מחולל וואן פייגרים",long:"מחולל לרענונים שנתיים. מעלים לומדה קיימת, וה-AI הופך אותה לעמוד אחד קצר, עם שאלות שמתאימות לקהל. אפשר להתנסות בלי חיבור ל-AI: במסך הראשון בוחרים דוגמה מוכנה.",url:"https://lustrous-platypus-2a792f.netlify.app",
 shots:[["images/screens/learninghive-1.webp","מיפוי הנושאים מתוך הלומדה הקיימת"],["images/screens/learninghive-2.webp","בדיקת האיזון בין השאלות"],["images/screens/learninghive-3.webp","תצוגה מקדימה של העמוד המוכן"]]},
{n:2,name:"קליק",logo:"images/teams/click.webp",client:"MDClone",
 title:"Admin Hub",long:"מרכז למידה לאדמינים של המערכת. בוחרים תפקיד ומקבלים רק את מה שצריך: מסלול של יחידות קצרות לאדמין חדש, ועדכוני גרסה ועזרה בתקלות לאדמין ותיק.",url:"mockups/admin-hub.html",
 shots:[["images/screens/click-1.webp","בחירת תפקיד ומסלול"],["images/screens/click-2.webp","המסלול של אדמין חדש"],["images/screens/click-3.webp","עדכונים ופתרון תקלות לאדמין קיים"]]},
{n:3,name:"SERPENT",logo:"images/teams/serpent.webp",client:"צ'ק פוינט",
 title:"Build Together",long:"קהילה לבילדרים בצ'ק פוינט: עובדים ממחלקות שונות שבונים כלים פנימיים בעזרת AI. מתכוננים לסדנת ההשקה, מתייעצים ומקבלים משוב, ומוצאים במאגר תוצרים של מחלקות אחרות שאפשר להתאים.",url:"https://build-together-checkpoint.netlify.app",
 shots:[["images/screens/serpent-1.webp","דף הבית של קהילת הבילדרים"],["images/screens/serpent-2.webp","ההכנה העצמית לסדנת ההשקה"],["images/screens/serpent-3.webp","תמונת המצב של רכז הקהילה"]]},
{n:4,name:"ReMind",logo:"images/teams/remind.webp",client:"JFrog",
 title:"Make the Leap",long:"מרחב תרגול לעבודה עם Claude, לעובדי JFrog. בוחרים משימה קצרה מהשבוע, צופים בהדגמה, כותבים פרומפט ומנסים אותו. הצפרדע RIBBIT מלווה עם טיפים לכתיבה.",url:"https://shirazack.github.io/make-the-leap/",
 shots:[["images/screens/remind-1.webp","דף הבית של Make the Leap"],["images/screens/remind-2.webp","בחירת משימה מתוך השבוע"],["images/screens/remind-3.webp","כתיבת פרומפט, עם הטיפים של RIBBIT"]]},
{n:5,name:"CurioLabs",logo:"images/teams/curiolabs.webp",client:"קוגנייט",
 title:"InstaNyte",long:"מיקרו-למידה בהשראת אינסטגרם לעובדי ה-Post Sale. סטוריז ופוסטים אינטראקטיביים מפתחים שימוש יעיל, בטוח וביקורתי ב-AI יוצר. שאלון פתיחה מתאים לכל לומד את הרמה, והמנהלים מקבלים כלים שעוזרים בהטמעה.",
 shots:[["images/screens/curiolabs-1.webp","הפיד, הסטורי והאזור האישי של InstaNyte"],["images/screens/curiolabs-2.webp","התאמת רמת התוכן לכל לומד"],["images/screens/curiolabs-3.webp","התצוגה של המנהל"]]},
{n:7,name:"MindShift",logo:"images/teams/mindshift.webp",client:"DRS RADA Technologies",
 title:"CertiFlow",long:"מערכת הכשרה והסמכה לרצפת הייצור. החונך מתעד הערכות ומבחן מעשי, החניך רואה את מצבו ואת הצעד הבא, והמנהלים רואים כשירות ופערים. ההסמכה מחייבת אישור אנושי.",
 shots:[["images/screens/mindshift-1.webp","מסך הכניסה, לפי תפקיד"],["images/screens/mindshift-2.webp","הערכת חניך בידי החונך"],["images/screens/mindshift-3.webp","החונך המדומה עונה לחניך"]]},
{n:8,name:"המפתחות ללמידה חכמה",logo:"images/teams/hamaftehot.webp",client:"אמדוקס",
 title:"AI Boost for Corporate Builders",long:"מסע למידה לעובדי המטה של אמדוקס: ממפגש חשיפה, דרך קורס קצר תוך כדי עבודה, ועד בניית כלי שמותאם לצורכיהם, בליווי שגריר מחלקתי ובוסטי, מאמן AI אישי.",url:"https://nitzanb103.github.io/ai-boost-mockup/",
 shots:[["images/screens/hamaftehot-1.webp","מסך הפתיחה של AI Boost"],["images/screens/hamaftehot-2.webp","הדשבורד האישי של הלומדת"],["images/screens/hamaftehot-3.webp","מאגר הכלים שהבילדרים בנו"]]},
{n:9,name:"Vinci",logo:"images/teams/vinci.webp",client:"ענבל",
 title:"טייקון הידע",long:"משחק לוח לקבוצות, עם מחולל שמתאים אותו לכל נושא. סורקים משבצת, מתייעצים ועונים. כל תשובה נכונה בונה בית, והקבוצה הראשונה שיש לה נכס בכל תחום מנצחת.",url:"https://linoy45630-jpg.github.io/all-in/",
 shots:[["images/screens/vinci-1.webp","הכניסה למשחק"],["images/screens/vinci-2.webp","לוח המשחק להדפסה"],["images/screens/vinci-3.webp","שאלה מתוך המשחק"]]},
{n:11,name:"L.D Solution",logo:"images/teams/ld-solution.webp",client:"מיינדספייס",
 title:"עוזר הקליטה",long:"כלי לבניית קליטה אישית לעובד חדש. המנהלת מספרת בשיחה על התפקיד והאתר, ומקבלת לוח מפגשים לחודש הראשון, לפי מה שהעובד כבר מכיר. לעובד יש עמוד משלו, עם פרטי היום הראשון, הלוח והצוות.",url:"https://mindspace-onboarding-hit-demo.clayebony.chatgpt.site/",
 shots:[["images/screens/ldsolution-1.webp","מסך הפתיחה של השיחה עם המנהלת"],["images/screens/ldsolution-2.webp","לוח הקליטה לשבוע הראשון"],["images/screens/ldsolution-3.webp","העמוד האישי של העובד החדש"]]},
{n:12,name:"SyncFive",logo:"images/teams/syncfive.webp",client:"סטרטסיס",
 title:"Keep the Standard",long:"סרטון אינטראקטיבי לעובדי סטרטסיס על תפיסת ה-Manufacturing. הוא נפתח בתוצאה הסופית, חלק מודפס בחדר ניתוח, וחוזר אחורה לאורך שרשרת הייצור. בתחנות הלומד פוגש דילמות ומחליט איך לשמור על הסטנדרט.",
 shots:[["images/screens/syncfive-1.webp","מסך הפתיחה"],["images/screens/syncfive-2.webp","סצנת הפתיחה בחדר הניתוח"],["images/screens/syncfive-3.webp","דילמה בתחנת Customer Success"]]},
{n:13,name:"EduSense",logo:"images/teams/edusense.webp",client:"תדהר",
 title:"תחקירגע",long:"מחולל שבו ה-Copilot הארגוני מעבד תחקיר וממלא את שדות יחידת הלמידה. אחרי בדיקה היא עולה לקמפוס ומשויכת לעובדים הרלוונטיים. כך צוות הלמידה הופך תחקירים ללמידה בעצמו, והלקחים מגיעים לשטח.",
 shots:[["images/screens/edusense-1.webp","ספריית יחידות הלמידה"],["images/screens/edusense-2.webp","בניית הסיטואציה, עם תצוגה מקדימה בנייד"],["images/screens/edusense-3.webp","תצוגה מקדימה וייצוא"]]},
{n:14,name:"Elevate",logo:"images/teams/elevate.webp",client:"קוגנייט",
 title:"AI Value Builder",long:"כלי AI בתוך Teams שעוזר לאנשי השיווק של קוגנייט להבין מה באמת חשוב ללקוח, ולהפוך את זה לתוכן לשיחת מכירה. כך אנשי המכירות מגיעים לפגישה מוכנים יותר.",
 shots:[["images/screens/elevate-1.webp","תחקור מונחה של הערך ללקוח"],["images/screens/elevate-2.webp","כרטיס הערך"],["images/screens/elevate-3.webp","תסריט שיחה שנוצר מכרטיס הערך"]]},
{n:15,name:"Instinct",logo:"images/teams/instinct.webp",client:"בנק הפועלים",
 title:"KIT",long:"תוסף למערכת של מנהלי קשרי הלקוחות בחטיבה העסקית. הוא מציע למי לפנות, מתי ובאיזה נושא, מכין אותם לפגישה, ועוזר לתעד אותה מיד בסיומה.",
 shots:[["images/screens/instinct-1.webp","ההמלצות של KIT לתחילת היום"],["images/screens/instinct-2.webp","ההכנה לפגישה בכרטיס הלקוח"],["images/screens/instinct-3.webp","תיעוד קצר אחרי הפגישה"]]}];
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mark=t=>`<img src="${t.logo}" alt="הלוגו של ${esc(t.name)}">`;
const cl=(t,big)=>`<span class="cl${L[t.n][1]>9?' wide':''}">${L[t.n][1]>9?logo(t.n,9e9,236,46,esc(t.client)):big?logo(t.n,4100,128,56,esc(t.client)):logo(t.n,3000,116,46,esc(t.client))}</span>`;
const byN=[...T].sort((a,b)=>a.n-b.n);
// הפס הנע: כל לקוח פעם אחת (צוות 14 עובד עם אותו לקוח כמו צוות 5), ועותק שני כדי שהתנועה תהיה רציפה.
const row=c=>byN.filter(t=>t.n!==14).map(t=>`<span class="lg ${c}">${logo(t.n,2900,L[t.n][1]>9?180:122,44)}</span>`).join('');
$('track').innerHTML=row('')+row('dup');
$('logos').setAttribute('aria-label','הארגונים שהצוותים עבדו איתם: '+[...new Set(byN.map(t=>t.client))].join(', '));
$('pause').addEventListener('click',()=>{const p=$('logos').classList.toggle('paused');$('pause').textContent=p?'הפעלה':'עצירה';$('pause').setAttribute('aria-label',$('pause').textContent+' של תנועת הלוגואים')});
// בפתיח: שלושה צוותים אקראיים בכל כניסה, במיקום אקראי, כדי שאף צוות לא יקבל בכורה.
const mix=byN.filter(t=>t.shots).map(t=>[Math.random(),t]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
$('stage').innerHTML=['w1','w2','w3'].map((c,i)=>mix[i]?`<span class="win ${c}"><img src="${mix[i].shots[0][0]}" alt=""></span>`:'').join('');
// שולחן עבודה אחד לכל הצוותים: אותם חלונות ואותו פורמט. הצוות הראשון שנפתח נבחר באקראי בכל כניסה.
// בלי הוורוד החזק: הוא הצבע של הפתיח והתחתית, והרקע של הפרויקט צריך להיבדל מהם.
const [Y,U,O,H]=['#ffbf57','#a9cdf4','#ff8f73','#ffd3df'],C=[Y,H,U,O,H,U,Y,H,U,O,Y,H,U,Y,O];
let cur=0;
$('list').innerHTML=byN.map((t,i)=>`<button type="button" role="tab" id="tab${i}" aria-controls="view" data-i="${i}" aria-label="צוות ${t.n}: ${esc(t.name)}">${t.n}<small>${esc(t.name)}</small></button>`).join('');
const bar=s=>`<div class="bar"><span>${esc(s)}</span></div>`;
const main=([u,a])=>`${bar(a)}<button type="button" class="zoom" data-z="${u}" aria-label="הגדלה: ${esc(a)}"><img src="${u}" alt="${esc(a)}"></button>`;
const pop=e=>{e.classList.remove('new');void e.offsetWidth;e.classList.add('new')};
function show(i,focus){
 cur=(i+byN.length)%byN.length;const t=byN[cur],s=t.shots,title=t.title||t.name;
 $('show').style.setProperty('--c',C[cur]);
 [...$('list').children].forEach((b,k)=>{b.setAttribute('aria-selected',k===cur);b.tabIndex=k===cur?0:-1});
 if(focus)$('list').children[cur].focus({preventScroll:true});
 $('view').setAttribute('aria-labelledby','tab'+cur);
 $('big').innerHTML=s?`<div id="main">${main(s[0])}</div><div class="th">${s.map(([u,a],k)=>`<button type="button" data-t="${k}" aria-pressed="${!k}" aria-label="${esc(a)}"><img src="${u}" alt=""></button>`).join('')}</div>`
 :`${bar(t.name)}<div class="soon"><div class="pic"><img src="${t.logo}" alt="הלוגו של ${esc(t.name)}"></div><b>המוקאפ בדרך</b></div>`;
 $('txt').innerHTML=`${bar(`צוות ${t.n}`)}<div class="body"><div class="pair">${s?`<span class="mark">${mark(t)}</span><b aria-hidden="true">×</b>`:''}${cl(t,1)}</div><h3>${esc(title)}</h3><p class="by">${t.title?esc(t.name)+' ':''}עבור ${esc(t.client)}</p>${t.long||t.desc?`<p>${esc(t.long||t.desc)}</p>`:''}
<p class="mem"><b>חברי הצוות:</b> ${M[t.n].split(', ').map(n=>`<span>${esc(n)}</span>`).join(', ')}</p>
${t.url?`<a class="go" href="${t.url}" target="_blank" rel="noopener">לפתיחת המוקאפ</a>`:''}
<div class="nav"><button type="button" data-go="1">הצוות הבא</button><button type="button" data-go="-1">הקודם</button></div></div>`;
 // חלון שנגרר למטה וקיבל תוכן ארוך יותר חוזר לתוך שולחן העבודה.
 for(const w of[$('big'),$('txt')])if(+w.dataset.y){
  const o=w.getBoundingClientRect().bottom+12-$('show').getBoundingClientRect().bottom;
  if(o>0){w.dataset.y-=o;w.style.translate=`${w.dataset.x}px ${w.dataset.y}px`}}
 pop($('big'));pop($('txt'));
}
// עד שכל המוקאפים יעלו, הפתיחה האקראית היא מבין הצוותים שכבר יש להם מוקאפ.
show(byN.indexOf(mix[0]||byN[0]));
document.addEventListener('click',e=>{
 const q=x=>e.target.closest(x),z=q('[data-z]'),i=q('[data-i]'),g=q('[data-go]'),t=q('[data-t]');
 if(z){$('lbi').src=z.dataset.z;$('lbi').alt=z.firstElementChild.alt;$('lb').showModal();$('pan').scrollTo(0,0)}
 else if(i)show(+i.dataset.i);
 else if(g){const d=g.dataset.go;show(cur+ +d);document.querySelector(`[data-go="${d}"]`).focus({preventScroll:true});
  // בטלפון הכפתור נמצא מתחת למוקאפ, אז חוזרים לסרגל המספרים כדי לראות שהצוות התחלף.
  if(matchMedia('(max-width:820px)').matches&&$('list').getBoundingClientRect().top<0)$('list').scrollIntoView()}
 else if(t){$('main').innerHTML=main(byN[cur].shots[t.dataset.t]);t.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t))}
 else if(q('#lbx')||e.target===$('lb')||(e.target===$('lbi')&&$('pan').scrollWidth<=$('pan').clientWidth))$('lb').close();
});
$('list').addEventListener('keydown',e=>{
 // במסכים צרים הסרגל יושב בכמה שורות, ולמעלה ולמטה עוברים ביניהן.
 const c=getComputedStyle($('list')).gridTemplateColumns.split(' ').length,last=byN.length-1;
 const to={ArrowLeft:cur+1,ArrowRight:cur-1,ArrowDown:cur+c>last?cur:cur+c,ArrowUp:cur-c<0?cur:cur-c,Home:0,End:last}[e.key];
 if(to!==undefined){e.preventDefault();show(to,1)}});
// גרירת חלונות במחשב: אוחזים בפס העליון. החלון לא יוצא מגבולות שולחן העבודה.
const wide=matchMedia('(min-width:1001px)');let top=2,drag=null;
$('view').addEventListener('pointerdown',e=>{
 const w=e.target.closest('.win');if(!w||!wide.matches)return;
 w.style.zIndex=++top;
 if(e.button||!e.target.closest('.bar'))return;
 const r=w.getBoundingClientRect(),d=$('show').getBoundingClientRect(),[x,y]=[+w.dataset.x||0,+w.dataset.y||0];
 drag={w,x,y,px:e.clientX,py:e.clientY,a:[d.left-r.left,d.right-r.right-12],b:[d.top-r.top,d.bottom-r.bottom-12]};
 w.setPointerCapture(e.pointerId);w.classList.add('drag')});
$('view').addEventListener('pointermove',e=>{
 if(!drag)return;const f=(v,[a,b])=>Math.max(a,Math.min(b,v)),{w}=drag;
 w.dataset.x=drag.x+f(e.clientX-drag.px,drag.a);w.dataset.y=drag.y+f(e.clientY-drag.py,drag.b);
 w.style.translate=`${w.dataset.x}px ${w.dataset.y}px`});
for(const n of['pointerup','pointercancel'])$('view').addEventListener(n,()=>{if(drag){drag.w.classList.remove('drag');drag=null}});
addEventListener('resize',()=>['big','txt'].forEach(i=>{const w=$(i);w.style.translate='';w.dataset.x=w.dataset.y=0}));
let sx=0,sy=0,sw=0;
$('view').addEventListener('touchstart',e=>{sw=!(wide.matches&&e.target.closest('.bar'));sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
$('view').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(sw&&Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))show(cur+(dx>0?1:-1))},{passive:true});
}
