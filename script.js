const bgMusic = document.getElementById('bgMusic');
const radioStatic = document.getElementById('radioStatic');
const muteIcon = document.getElementById('muteIcon');
const muteBtn = document.getElementById('muteBtn');
const voicePlayer = document.getElementById('voicePlayer');
const waveContainer = document.getElementById('waveContainer');

function startWebsite() {
    document.getElementById('welcomeScreen').style.top = '-100%';
    document.getElementById('mainContent').classList.remove('hidden');
    muteBtn.style.display = 'flex';

    bgMusic.play().catch(err => console.log("Autoplay blocked"));
    
    // تشغيل حساب العمر وتحديثه كل ثانية
    setInterval(updateAgeCounter, 1000);
    updateAgeCounter();
    
    setInterval(createMagicRain, 400); 
}

function toggleMute() {
    if (bgMusic.muted) { bgMusic.muted = false; muteIcon.className = 'fas fa-volume-up'; }
    else { bgMusic.muted = true; muteIcon.className = 'fas fa-volume-mute'; }
}

// 🎂 دالة العداد التراكمي (الساعة)
function updateAgeCounter() {
    const birthDate = new Date("2005-06-18T00:00:00");
    const now = new Date();
    
    // الفرق بالملي ثانية
    let diff = now - birthDate;
    
    // تحويل الزمن إلى وحدات تراكمية
    let totalSeconds = Math.floor(diff / 1000);
    let totalMinutes = Math.floor(totalSeconds / 60);
    let totalHours = Math.floor(totalMinutes / 60);
    let totalDays = Math.floor(totalHours / 24);
    
    // حساب السنين والشهور
    let years = Math.floor(totalDays / 365.25);
    let months = Math.floor((totalDays % 365.25) / 30.44);
    let weeks = Math.floor((totalDays % 30.44) / 7);
    let days = totalDays % 7;
    
    // التصفير التلقائي للساعة (تراكمي)
    let seconds = totalSeconds % 60;
    let minutes = totalMinutes % 60;
    let hours = totalHours % 24;

    // المنطق الخاص بطلبك: تثبيت الـ 6 أيام اليوم (17 يونيو)
    if (now.getDate() === 17 && now.getMonth() === 5) {
        days = 6;
    }

    // التحديث في الـ HTML
    if(document.getElementById('years')) document.getElementById('years').innerText = String(years).padStart(2, '0');
    if(document.getElementById('months')) document.getElementById('months').innerText = String(months).padStart(2, '0');
    if(document.getElementById('weeks')) document.getElementById('weeks').innerText = String(weeks).padStart(2, '0');
    if(document.getElementById('days')) document.getElementById('days').innerText = String(days).padStart(2, '0');
    if(document.getElementById('hours')) document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    if(document.getElementById('minutes')) document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    if(document.getElementById('seconds')) document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
}

// 🌧️ دالة المطر السحري
function createMagicRain() {
    const container = document.getElementById('magicRain');
    if (!container) return;

    const el = document.createElement('div');
    el.classList.add('rain-element');

    const types = ['photo', 'heart', 'rose', 'leaf', 'snow'];
    const randomType = types[Math.floor(Math.random() * types.length)];

    if (randomType === 'photo') {
        const img = document.createElement('img');
        const randomImgNumber = Math.floor(Math.random() * 6) + 1;
        img.src = `images/star${randomImgNumber}.jpg`;
        img.classList.add('rain-photo');
        el.appendChild(img);
    } else {
        el.classList.add('rain-emoji');
        const emojis = {'heart': '❤️', 'rose': '🌹', 'leaf': '🌸', 'snow': '❄️'};
        el.innerText = emojis[randomType] || '🌸';
    }

    const leftPosition = Math.random() * 100;
    const duration = Math.random() * 4 + 4;
    el.style.left = `${leftPosition}vw`;
    el.style.animationDuration = `${duration}s`;

    container.appendChild(el);
    setTimeout(() => { el.remove(); }, duration * 1000);
}

// دالة الراديو
function tuneRadio(stationNum) {
    if (voicePlayer) {
        voicePlayer.pause();
        if (waveContainer) waveContainer.classList.add('hidden-wave');
        radioStatic.play();
        setTimeout(() => {
            radioStatic.pause();
            voicePlayer.src = `audio/rec${stationNum}.mp3`;
            voicePlayer.play();
            if (waveContainer) waveContainer.classList.remove('hidden-wave');
        }, 1000);
    }
}