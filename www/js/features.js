/* Quran Extra Features */
let quranBookmarks = JSON.parse(localStorage.getItem("quranBookmarks") || "[]");
let quranFontSize = Number(localStorage.getItem("quranFontSize") || 25);
let originalOpenSurah = window.openSurah;

function saveQuranBookmarks(){
  localStorage.setItem("quranBookmarks", JSON.stringify(quranBookmarks));
}

function toggleDark(){
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("quranDarkMode", document.body.classList.contains("dark-mode") ? "1" : "0");
}

function changeFont(amount){
  quranFontSize += amount;
  if(quranFontSize < 18) quranFontSize = 18;
  if(quranFontSize > 40) quranFontSize = 40;
  localStorage.setItem("quranFontSize", quranFontSize);
  document.querySelectorAll(".arabic-text").forEach(function(x){ x.style.fontSize = quranFontSize + "px"; });
}

function toggleQuranBookmark(surah, ayah, text){
  let i = quranBookmarks.findIndex(function(x){ return x.surah === surah && x.ayah === ayah; });
  if(i >= 0) quranBookmarks.splice(i, 1);
  else quranBookmarks.push({surah:surah, ayah:ayah, text:text});
  saveQuranBookmarks();
  if(window.renderQuranExtra) window.renderQuranExtra();
}

function showQuranBookmarks(){
  if(!quranBookmarks.length){ alert("কোনো Bookmark নেই ❤️"); return; }
  let text = "❤️ Bookmarked Ayahs\\n\\n";
  quranBookmarks.forEach(function(x,i){ text += (i+1)+". সূরা "+x.surah+" — আয়াত "+x.ayah+"\\n"+x.text+"\\n\\n"; });
  alert(text);
}

function saveLastReading(surah, ayah){
  localStorage.setItem("quranLastReading", JSON.stringify({surah:surah, ayah:ayah}));
}

function getLastReading(){
  try{return JSON.parse(localStorage.getItem("quranLastReading") || "null");}
  catch(e){return null;}
}

function applyQuranExtraStyle(){
  let s=document.createElement("style");
  s.innerHTML="body.dark-mode{background:#111827!important;color:#f3f4f6!important} body.dark-mode .surah-card,body.dark-mode .verse-box{background:#1f2937!important;color:#f3f4f6!important} body.dark-mode .bangla-text{color:#d1d5db!important} body.dark-mode .search-extra{background:#1f2937;color:white;border-color:#4b5563} .extra-toolbar{display:flex;gap:6px;padding:8px;background:white;position:sticky;top:0;z-index:50} .extra-toolbar button{flex:1;padding:9px;border:0;border-radius:7px;background:#0f766e;color:white} .search-extra{display:block;width:calc(100% - 24px);margin:10px 12px;padding:11px;border:1px solid #ddd;border-radius:8px;font-size:16px}";
  document.head.appendChild(s);
}

function createExtraUI(){
  applyQuranExtraStyle();
  if(localStorage.getItem("quranDarkMode")==="1") document.body.classList.add("dark-mode");
  let toolbar=document.createElement("div");
  toolbar.className="extra-toolbar";
  toolbar.innerHTML='<button onclick="toggleDark()">🌙 Dark</button><button onclick="changeFont(2)">A+</button><button onclick="changeFont(-2)">A−</button><button onclick="showQuranBookmarks()">❤️</button>';
  document.body.insertBefore(toolbar, document.body.firstChild);
  let search=document.createElement("input");
  search.className="search-extra";
  search.placeholder="🔎 সূরা খুঁজুন...";
  search.oninput=function(){
    let q=this.value.toLowerCase().trim();
    document.querySelectorAll(".surah-card").forEach(function(card){ card.style.display=(!q || card.innerText.toLowerCase().includes(q)) ? "flex" : "none"; });
  };
  let list=document.getElementById("surah-list");
  if(list) list.parentNode.insertBefore(search,list);
}

document.addEventListener("DOMContentLoaded", function(){ setTimeout(createExtraUI,500); });
window.renderQuranExtra=function(){
  document.querySelectorAll(".arabic-text").forEach(function(x){ x.style.fontSize=quranFontSize+"px"; });
};
console.log("Quran extra features loaded");
