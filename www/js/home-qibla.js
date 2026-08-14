(function () {
"use strict";

var fontSize = parseInt(
    localStorage.getItem("quranFontSize") || "25",
    10
);

function applyFontSize() {
    document.querySelectorAll(".arabic-text").forEach(function (el) {
        el.style.fontSize = fontSize + "px";
    });
}

window.changeQuranFont = function (amount) {
    fontSize += amount;

    if (fontSize < 18) fontSize = 18;
    if (fontSize > 42) fontSize = 42;

    localStorage.setItem("quranFontSize", fontSize);
    applyFontSize();
};

window.resetQuranFont = function () {
    fontSize = 25;
    localStorage.setItem("quranFontSize", fontSize);
    applyFontSize();
};

console.log("Home/Qibla features started");

function createHome() {
    if (document.getElementById("quran-home")) return;

    var list = document.getElementById("surah-list");
    if (!list) return;

    var home = document.createElement("div");
    home.id = "quran-home";

    home.innerHTML = `
        <div class="home-title">📖 আল কুরআন</div>
        <div class="home-subtitle">
            পবিত্র কুরআন পড়ুন ও শুনুন
        </div>

        <div class="home-card">
            <h3>📚 কুরআন</h3>
            <p>১১৪টি সূরা আরবি আয়াতসহ</p>

            <button class="home-btn" onclick="openQuranList()">
                📖 সূরা তালিকা
            </button>
        </div>

        <div class="home-card">
            <h3>🔤 আরবি ফন্ট সাইজ</h3>

            <div class="feature-row">
                <button onclick="changeQuranFont(-2)">
                    A− ছোট
                </button>

                <button onclick="resetQuranFont()">
                    A মাঝারি
                </button>

                <button onclick="changeQuranFont(2)">
                    A+ বড়
                </button>
            </div>
        </div>

        <div class="home-card">
            <h3>🕌 নামাজের সময়</h3>

            <div id="prayer-location">
                সময় জানতে Location প্রয়োজন
            </div>

            <div id="next-prayer">
                নামাজের সময় লোড হচ্ছে...
            </div>

            <button class="home-btn" onclick="loadPrayerTimes()">
                🔄 সময় আপডেট
            </button>
        </div>

        <div class="home-card">
            <h3>🕋 কিবলা ডিটেক্টর</h3>

            <div id="qibla-arrow">🧭</div>

            <div id="qibla-result">
                কিবলার দিক নির্ণয় করুন
            </div>

            <button class="home-btn" onclick="startQibla()">
                🕋 কিবলা খুঁজুন
            </button>
        </div>
    `;

    list.parentNode.insertBefore(home, list);
}

window.openQuranList = function () {
    var list = document.getElementById("surah-list");

    if (list) {
        list.scrollIntoView({
            behavior: "smooth"
        });
    }
};

document.addEventListener("DOMContentLoaded", function () {
    setTimeout(createHome, 700);
    setTimeout(applyFontSize, 800);
});})();
