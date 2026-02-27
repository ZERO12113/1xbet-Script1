// 1. Matrix Background
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
const drops = Array(Math.floor(canvas.width/18)).fill(1);
function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.1)"; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#f00"; ctx.font = "15px monospace";
    drops.forEach((y,i)=>{
        ctx.fillText("01✈️"[Math.floor(Math.random()*4)], i*18, y*18);
        if(y*18 > canvas.height && Math.random() > 0.98) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(draw, 50);

// 2. الأكواد والحرق
const C10 = Array.from({length: 100}, (_, i) => `FAST-${1000 + i}`);
const C30 = Array.from({length: 100}, (_, i) => `MED-${2000 + i}`);
const C60 = Array.from({length: 100}, (_, i) => `PRO-${3000 + i}`);

document.getElementById("verifyCodeBtn").onclick = () => {
    const code = document.getElementById("accessCode").value.trim().toUpperCase();
    let burned = JSON.parse(localStorage.getItem("isaf_v8_burned") || "[]");

    if (burned.includes(code)) {
        alert("❌ الكود محروق نهائياً يمعلم!"); return;
    }

    let time = 0;
    if (C10.includes(code)) time = 600;
    else if (C30.includes(code)) time = 1800;
    else if (C60.includes(code)) time = 3600;

    if (time > 0) {
        burned.push(code);
        localStorage.setItem("isaf_v8_burned", JSON.stringify(burned));
        document.getElementById("codeScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
        startTimer(time);
    } else { alert("كود غلط! تواصل مع التليجرام للشراء."); }
};

// 3. توقع الطيارة
document.getElementById("startHackBtn").onclick = function() {
    this.style.display = "none";
    document.getElementById("loading").style.display = "block";
    setTimeout(() => {
        document.getElementById("loading").style.display = "none";
        document.getElementById("predictBtn").style.display = "block";
        generatePrediction();
    }, 2000);
};

function generatePrediction() {
    const pred = (Math.random() * (8.5 - 1.1) + 1.1).toFixed(2);
    document.getElementById("predictionValue").innerText = `x${pred}`;
}
document.getElementById("predictBtn").onclick = generatePrediction;

function startTimer(t) {
    const d = document.getElementById("timerDisplay");
    setInterval(() => {
        let h = Math.floor(t/3600), m = Math.floor((t%3600)/60), s = t%60;
        d.innerText = `${h<10?'0'+h:h}:${m<10?'0'+m:m}:${s<10?'0'+s:s}`;
        if(--t < 0) location.reload();
    }, 1000);
}
