const countries = [
 {name:"Чехія",flag:"🇨🇿",region:"Європа",capital:"Прага",currency:"CZK",daily:75,desc:"Архітектура, замки та старовинні площі."},
 {name:"Словаччина",flag:"🇸🇰",region:"Європа",capital:"Братислава",currency:"EUR",daily:75,desc:"Карпатські краєвиди та історичні центри."},
 {name:"Угорщина",flag:"🇭🇺",region:"Європа",capital:"Будапешт",currency:"HUF",daily:80,desc:"Термальні купальні та архітектура."},
 {name:"Німеччина",flag:"🇩🇪",region:"Європа",capital:"Берлін",currency:"EUR",daily:110,desc:"Музеї, міста та культурні події."},
 {name:"Нідерланди",flag:"🇳🇱",region:"Європа",capital:"Амстердам",currency:"EUR",daily:120,desc:"Канали, музеї та історичні міста."},
 {name:"Австрія",flag:"🇦🇹",region:"Європа",capital:"Відень",currency:"EUR",daily:115,desc:"Музеї, музика та альпійські маршрути."},
 {name:"Естонія",flag:"🇪🇪",region:"Європа",capital:"Таллінн",currency:"EUR",daily:85,desc:"Середньовічний центр і Балтійське узбережжя."},
 {name:"Латвія",flag:"🇱🇻",region:"Європа",capital:"Рига",currency:"EUR",daily:80,desc:"Архітектура модерну та старе місто."},
 {name:"Литва",flag:"🇱🇹",region:"Європа",capital:"Вільнюс",currency:"EUR",daily:78,desc:"Історичні квартали та природні парки."},
 {name:"Фінляндія",flag:"🇫🇮",region:"Європа",capital:"Гельсінкі",currency:"EUR",daily:125,desc:"Північна природа та міський дизайн."},
 {name:"Швеція",flag:"🇸🇪",region:"Європа",capital:"Стокгольм",currency:"SEK",daily:120,desc:"Острови, музеї та скандинавський дизайн."},
 {name:"Норвегія",flag:"🇳🇴",region:"Європа",capital:"Осло",currency:"NOK",daily:145,desc:"Фіорди, гори та північна природа."},
 {name:"Японія",flag:"🇯🇵",region:"Азія",capital:"Токіо",currency:"JPY",daily:110,desc:"Традиційна культура та сучасні технології."},
 {name:"Південна Корея",flag:"🇰🇷",region:"Азія",capital:"Сеул",currency:"KRW",daily:95,desc:"Палаци, технології та міська культура."},
 {name:"Тайвань",flag:"🇹🇼",region:"Азія",capital:"Тайбей",currency:"TWD",daily:90,desc:"Сучасні міста, гірські маршрути та нічні ринки."},
 {name:"Гонконг",flag:"🇭🇰",region:"Азія",capital:"Гонконг",currency:"HKD",daily:140,desc:"Міські панорами, гавань Вікторія та сучасна культура."},
 {name:"Китай",flag:"🇨🇳",region:"Азія",capital:"Пекін",currency:"CNY",daily:85,desc:"Історичні пам’ятки та великі міста."},
 {name:"Монголія",flag:"🇲🇳",region:"Азія",capital:"Улан-Батор",currency:"MNT",daily:65,desc:"Степові ландшафти та кочова культура."},
 {name:"Казахстан",flag:"🇰🇿",region:"Азія",capital:"Астана",currency:"KZT",daily:60,desc:"Сучасна архітектура, степи та гори."},
 {name:"Узбекистан",flag:"🇺🇿",region:"Азія",capital:"Ташкент",currency:"UZS",daily:50,desc:"Міста Шовкового шляху та історичні пам’ятки."},
 {name:"Киргизстан",flag:"🇰🇬",region:"Азія",capital:"Бішкек",currency:"KGS",daily:55,desc:"Гірські озера та природні маршрути."},
 {name:"Туреччина",flag:"🇹🇷",region:"Азія",capital:"Анкара",currency:"TRY",daily:75,desc:"Історичні пам’ятки, узбережжя та міська культура."},
 {name:"Таїланд",flag:"🇹🇭",region:"Азія",capital:"Бангкок",currency:"THB",daily:65,desc:"Храми, острови та традиційна культура."},
 {name:"Канада",flag:"🇨🇦",region:"Північна Америка",capital:"Оттава",currency:"CAD",daily:125,desc:"Національні парки та міські маршрути."}
];
const grid=document.querySelector("#countryGrid");
function renderCountries(){
 const q=document.querySelector("#searchInput").value.toLocaleLowerCase("uk");
 const region=document.querySelector("#regionFilter").value;
 const filtered=countries.filter(c=>c.name.toLocaleLowerCase("uk").includes(q)&&(region==="all"||c.region===region));
 grid.innerHTML=filtered.length?filtered.map(c=>`<article class="country-card"><div class="country-top"><span class="flag">${c.flag}</span><span class="region">${c.region}</span></div><h3>${c.name}</h3><button class="text-button" data-info="${c.name}">Детальніше</button><p>${c.desc}</p><div class="country-meta"><span>Столиця: ${c.capital} (${c.currency})</span><strong>≈ ${c.daily} € / день</strong></div></article>`).join(""):'<div class="empty">За вашим запитом країни не знайдено.</div>';
}
document.querySelector("#searchInput").addEventListener("input",renderCountries);
document.querySelector("#regionFilter").addEventListener("change",renderCountries);
const select=document.querySelector("#planCountry");
select.innerHTML=countries.map(c=>`<option value="${c.name}">${c.name}</option>`).join("");
select.addEventListener("change",()=>{const c=countries.find(x=>x.name===select.value);document.querySelector("#daily").value=c.daily;calculate();});
function calculate(){
 const days=Math.max(1,Math.min(90,Number(document.querySelector("#days").value)||1));
 const daily=Math.max(0,Number(document.querySelector("#daily").value)||0);
 const extra=Math.max(0,Number(document.querySelector("#extra").value)||0);
 const total=days*daily+extra;
 document.querySelector("#budgetResult").innerHTML=`Орієнтовний бюджет: <strong>${total.toLocaleString("uk-UA")} €</strong><small>${days} дн. × ${daily} € + ${extra} € додаткових витрат</small>`;
 return {country:select.value,days,daily,extra,total,currency:"EUR"};
}
document.querySelector("#calculateBtn").addEventListener("click",calculate);
["days","daily","extra"].forEach(id=>document.getElementById(id).addEventListener("input",calculate));
document.querySelector("#savePlan").addEventListener("click",()=>{
 const plan=calculate();document.querySelector("#saveStatus").textContent=writeStore("travelBudgetPlan",plan)?"План збережено в локальному сховищі цього браузера.":"Браузер не дозволив зберегти план.";
});
document.querySelector("#menuToggle").addEventListener("click",()=>{
 const nav=document.querySelector("#mainNav");const open=nav.classList.toggle("open");
 document.querySelector("#menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelector("#daily").value=countries[0].daily;
renderCountries();calculate();

// Модальне вікно з інформацією про країну
const modal=document.querySelector("#infoModal");
grid.addEventListener("click",e=>{
 const name=e.target.dataset.info;
 if(!name)return;
 const c=countries.find(x=>x.name===name);
 document.querySelector("#modalTitle").textContent=`${c.flag} ${c.name}`;
 document.querySelector("#modalText").textContent=`${c.desc} Столиця: ${c.capital}. Валюта: ${c.currency}. Тиждень: близько ${c.daily*7} €.`;
 modal.showModal();
});
// Слайдер з порадами
const tips=["Бронюйте житло заздалегідь.","Залишайте 10% бюджету на непередбачене.","Записуйте витрати щодня."];
let tip=0;
function showTip(step){
 tip=(tip+step+tips.length)%tips.length;
 document.querySelector("#tipText").textContent=tips[tip];
}
document.querySelector("#prevTip").addEventListener("click",()=>showTip(-1));
document.querySelector("#nextTip").addEventListener("click",()=>showTip(1));
showTip(0);
// Безпечна робота з LocalStorage
function readStore(key){try{return JSON.parse(localStorage.getItem(key));}catch{return null;}}
function writeStore(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
// Відновлення та видалення збереженого плану
const saved=readStore("travelBudgetPlan");
if(saved&&countries.some(c=>c.name===saved.country)){
 select.value=saved.country;
 ["days","daily","extra"].forEach(id=>document.getElementById(id).value=saved[id]);
 calculate();
 document.querySelector("#saveStatus").textContent="Відновлено збережений план.";
}
document.querySelector("#deletePlan").addEventListener("click",()=>{
 try{localStorage.removeItem("travelBudgetPlan");}catch{}
 document.querySelector("#saveStatus").textContent="Збережений план видалено.";
});
// Облік витрат із перевіркою форми
const stored=readStore("travelExpenses");
const expenses=Array.isArray(stored)?stored:[];
function renderExpenses(){
 const list=document.querySelector("#expList");
 list.replaceChildren(...expenses.map(x=>{
  const li=document.createElement("li");
  li.textContent=`${x.date} · ${x.category} · ${x.title}: ${x.amount.toFixed(2)} €`;
  return li;
 }));
 document.querySelector("#expTotal").textContent=expenses.reduce((s,x)=>s+x.amount,0).toFixed(2);
}
document.querySelector("#expenseForm").addEventListener("submit",e=>{
 e.preventDefault();
 const title=document.querySelector("#expTitle").value.trim();
 const amount=Number(document.querySelector("#expAmount").value);
 const category=document.querySelector("#expCategory").value;
 const date=document.querySelector("#expDate").value;
 const error=document.querySelector("#expError");
 if(title.length<2){error.textContent="Введіть назву витрати (від 2 символів).";return;}
 if(!(amount>0)){error.textContent="Сума має бути більшою за нуль.";return;}
 if(!date){error.textContent="Оберіть дату витрати.";return;}
 error.textContent="";
 expenses.push({title,amount,category,date});
 writeStore("travelExpenses",expenses);
 renderExpenses();
 e.target.reset();
});
renderExpenses();
