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

window.loadPrayerTimes = function () {
    var locationBox = document.getElementById("prayer-location");
    var prayerBox = document.getElementById("next-prayer");

    if (locationBox) locationBox.innerText = "📍 Location নেওয়া হচ্ছে...";

    if (!navigator.geolocation) {
        if (prayerBox) prayerBox.innerText = "এই ফোনে Location পাওয়া যাচ্ছে না।";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function (position) {
            var lat = position.coords.latitude;
            var lon = position.coords.longitude;

            if (locationBox) {
                locationBox.innerText =
                    "📍 Latitude: " + lat.toFixed(3) +
                    " | Longitude: " + lon.toFixed(3);
            }

            var today = new Date();
            var date =
                String(today.getDate()).padStart(2, "0") +
                "-" +
                String(today.getMonth() + 1).padStart(2, "0") +
                "-" +
                today.getFullYear();

            var url =
                "https://api.aladhan.com/v1/timings/" +
                date +
                "?latitude=" + lat +
                "&longitude=" + lon +
                "&method=2";

            fetch(url)
                .then(function (response) {
                    return response.json();
                })
                .then(function (result) {
                    if (!result.data) throw new Error("Prayer time error");

                    var t = result.data.timings;

                    var html =
                        "🌅 ফজর: " + t.Fajr +
                        "<br>☀️ যোহর: " + t.Dhuhr +
                        "<br>🌇 আসর: " + t.Asr +
                        "<br>🌆 মাগরিব: " + t.Maghrib +
                        "<br>🌙 এশা: " + t.Isha;

                    if (prayerBox) prayerBox.innerHTML = html;
                })
                .catch(function () {
                    if (prayerBox) {
                        prayerBox.innerText =
                            "নামাজের সময় পাওয়া যায়নি। ইন্টারনেট পরীক্ষা করুন।";
                    }
                });
        },
        function () {
            if (locationBox) {
                locationBox.innerText =
                    "⚠️ Location permission প্রয়োজন।";
            }

            if (prayerBox) {
                prayerBox.innerText =
                    "Location permission দিলে নামাজের সময় দেখা যাবে।";
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000
        }
    );
};window.startQibla = function () {
    var result = document.getElementById("qibla-result");
    var arrow = document.getElementById("qibla-arrow");

    if (result) {
        result.innerText = "📍 Location নেওয়া হচ্ছে...";
    }

    if (!navigator.geolocation) {
        if (result) result.innerText = "এই ফোনে Location পাওয়া যাচ্ছে না।";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function (position) {
            var lat = position.coords.latitude;
            var lon = position.coords.longitude;

            var kaabaLat = 21.422487;
            var kaabaLon = 39.826206;

            var lat1 = lat * Math.PI / 180;
            var lat2 = kaabaLat * Math.PI / 180;
            var dLon = (kaabaLon - lon) * Math.PI / 180;

            var y = Math.sin(dLon) * Math.cos(lat2);

            var x =
                Math.cos(lat1) * Math.sin(lat2) -
                Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);

            var bearing =
                Math.atan2(y, x) * 180 / Math.PI;

            bearing = (bearing + 360) % 360;

            window.qiblaBearing = bearing;

            if (result) {
                result.innerHTML =
                    "🕋 কিবলার দিক: <b>" +
                    Math.round(bearing) +
                    "°</b><br>" +
                    "এখন ফোনটি ঘুরিয়ে কিবলার দিকে নিন।";
            }

            startCompass();
        },
        function () {
            if (result) {
                result.innerText =
                    "⚠️ Qibla-এর জন্য Location permission প্রয়োজন।";
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000
        }
    );
};

function startCompass() {
    var result = document.getElementById("qibla-result");
    var arrow = document.getElementById("qibla-arrow");

    if (!window.DeviceOrientationEvent) {
        if (result) {
            result.innerText =
                "এই ফোনে Compass sensor পাওয়া যাচ্ছে না।";
        }
        return;
    }

    function handleOrientation(event) {
        var heading = null;

        if (typeof event.webkitCompassHeading === "number") {
            heading = event.webkitCompassHeading;
        } else if (typeof event.alpha === "number") {
            heading = 360 - event.alpha;
        }

        if (heading === null) return;

        var direction =
            (window.qiblaBearing - heading + 360) % 360;

        if (arrow) {
            arrow.style.transform =
                "rotate(" + direction + "deg)";
        }

        if (result) {
            result.innerHTML =
                "🕋 কিবলা: <b>" +
                Math.round(window.qiblaBearing) +
                "°</b><br>" +
                "কম্পাস: " +
                Math.round(heading) +
                "°";
        }
    }

    window.addEventListener(
        "deviceorientation",
        handleOrientation,
        true
    );
}console.log("Home/Qibla features started");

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
