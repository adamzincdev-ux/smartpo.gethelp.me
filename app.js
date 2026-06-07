const welcomeScreen =
document.getElementById("welcome-screen");

const verifyScreen =
document.getElementById("verify-screen");

const dashboardScreen =
document.getElementById("dashboard-screen");

function showScreen(screen){

document
.querySelectorAll(".screen")
.forEach(el=>{

el.classList.remove("active");

});

screen.classList.add("active");

}
/* =========================
   Verification System
========================= */

const enterBtn =
document.getElementById(
'enter-btn'
);

const percentElement =
document.getElementById(
'percent'
);

const messageElement =
document.getElementById(
'verify-message'
);

const verifyMessages = [

"جاري تحليل بيئة التشغيل...",

"جاري التحقق من نوع الجهاز...",

"جاري التحقق من المتصفح...",

"جاري فحص الاتصال...",

"جاري إنشاء جلسة آمنة...",

"جاري تحليل الشبكة...",

"جاري فحص مكونات النظام...",

"جاري تحميل Smart Shield...",

"جاري التحقق من بروتوكولات الأمان...",

"جاري فحص استقرار الاتصال...",

"جاري تهيئة طبقات الحماية...",

"جاري مزامنة النظام...",

"جاري التحقق من دعم التشفير...",

"جاري فحص DNS...",

"جاري تأمين الجلسة الحالية...",

"جاري تفعيل طبقة الحماية الذكية...",

"جاري تحليل نقاط الضعف...",

"جاري فحص الاتصال المشفر...",

"جاري تحميل محرك الحماية...",

"جاري التحقق من سلامة البيئة..."

];

function shuffle(array){

for(

let i=array.length-1;

i>0;

i--

){

const j = Math.floor(
Math.random()*(i+1)
);

[array[i],array[j]]
=
[array[j],array[i]];

}

return array;

}

enterBtn.addEventListener(

'click',

()=>{

showScreen(
verifyScreen
);

startVerification();

}

);

function startVerification(){

const firstVisit =
!localStorage.getItem(
'sp_first_visit'
);

const duration =
firstVisit
?
60000
:
60000;

if(firstVisit){

localStorage.setItem(

'sp_first_visit',

'true'

);

}

let progress = 0;

let startTime =
Date.now();

let messages =
shuffle(
[...verifyMessages]
);

let currentIndex = 0;

const messageInterval =

setInterval(()=>{

if(

currentIndex <
messages.length

){

messageElement.textContent =

messages[currentIndex];

currentIndex++;

}

},3000);

const progressInterval =

setInterval(()=>{

const elapsed =

Date.now() -
startTime;

const targetProgress =

Math.floor(

(elapsed /
duration)

*100

);

const randomJump =

Math.floor(

Math.random()*3

);

if(

progress <
targetProgress

){

progress +=
randomJump;

}

if(progress > 100){

progress = 100;

}

percentElement.textContent =

progress + "%";

if(

elapsed >= duration

){

progress = 100;

percentElement.textContent =

"100%";

clearInterval(
progressInterval
);

clearInterval(
messageInterval
);

setTimeout(()=>{

showScreen(
dashboardScreen
);

},1000);

}

},500);

}