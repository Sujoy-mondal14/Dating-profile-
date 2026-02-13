// Technical Rizz Database
const rizzLines = [
    "Are you my CSS? Because you have class and style.",
    "Are you a 404 error? Because I've been looking for you everywhere.",
    "I promise not to treat you like a side project.",
    "My love for you has no bugs, only features.",
    "Are you a div? Because I'd love to wrap you in my arms.",
    "I'd never git push --force anything on you.",
    "You must be WiFi, because I'm feeling a connection.",
    "Let's merge our branches.",
    "Are you a semicolon? Because you complete me."
];

// Gift Box Logic
function openGift() {
    const giftBox = document.querySelector('.gift-box');
    const rizzOutput = document.getElementById('rizz-output');
    const randomLine = rizzLines[Math.floor(Math.random() * rizzLines.length)];

    // Hide the box (visually)
    giftBox.style.opacity = '0';
    giftBox.style.pointerEvents = 'none';

    // Show the message
    rizzOutput.classList.remove('hidden');
    rizzOutput.innerText = `"${randomLine}"`;

    // Add a little pop effect
    rizzOutput.style.transform = "scale(0.5)";
    rizzOutput.style.transition = "transform 0.5s ease";
    setTimeout(() => {
        rizzOutput.style.transform = "scale(1)";
    }, 50);
}

// Proposal Logic (Deploy)
function handleResponse(isYes) {
    if (isYes) {
        document.getElementById('modal-yes').classList.remove('hidden');
        document.getElementById('modal-yes').style.display = 'flex';
    } else {
        document.getElementById('modal-no').classList.remove('hidden');
        document.getElementById('modal-no').style.display = 'flex';
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
    document.getElementById(modalId).style.display = 'none';
}

function submitName() {
    const name = document.getElementById('partner-name').value;
    if (name.trim() === "") {
        alert("Please enter a name!");
        return;
    }

    // Redirect to Instagram
    const instagramUrl = "https://www.instagram.com/suju_mondal?igsh=MWw3dWV6MHJuMG83Yw==";
    alert(`Initiating handshake with ${name}... Redirecting to secure channel.`);
    window.location.href = instagramUrl;
}

// Compatibility Compiler Logic (Tech Stack)
function compileLove() {
    const name = document.getElementById('user-name').value;
    const stack = document.getElementById('user-stack').value;
    const output = document.getElementById('compiler-output');

    output.classList.remove('hidden');
    output.style.color = "#ffff";
    output.innerHTML = "Installing dependencies...";

    setTimeout(() => {
        const score = Math.floor(Math.random() * 5) + 95; // 95-100%
        let message = "";

        if (stack === 'html') {
            message = `Warning: HTML strictly speaking isn't a language... but you're speaking my language! <br> Compatibility: ${score}%`;
        } else if (stack === 'python') {
            message = `Indentation matched. No syntax errors. <br> Compatibility: ${score}%`;
        } else {
            message = `Build Successful! 0 Vulnerabilities found. <br> Compatibility: ${score}%`;
        }

        output.innerHTML = message;
        output.style.color = "#4caf50";
    }, 1500);
}

// Terminal Logic
const terminalBody = document.getElementById('terminal-body');

function handleTerminal(e) {
    if (e.key === 'Enter') {
        const input = e.target.value.toLowerCase().trim();
        addToTerminal(`user@heart:~$ ${input}`);

        let response = "";
        switch (input) {
            case 'help':
                response = "Available commands: <br> - date (Schedule a meeting) <br> - status (Check uptime) <br> - sudo love (Admin privileges)";
                break;
            case 'date':
                response = "Error: Missing arguments. Please specify [time] and [place].";
                break;
            case 'status':
                response = "System Operational. Heart Rate: 120bpm (Reason: You).";
                break;
            case 'sudo love':
                response = "Access Granted. Root privileges enabled. Welcome home.";
                break;
            default:
                response = `Command not found: ${input}. Try 'help'.`;
        }

        addToTerminal(response);
        e.target.value = "";
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
}

function addToTerminal(text) {
    const div = document.createElement('div');
    div.classList.add('terminal-line');
    div.innerHTML = text;
    terminalBody.appendChild(div);
}

// Dark Mode Twist Logic
function toggleTheme() {
    alert("Error: Cannot switch to Dark Mode. \nReason: You light up my world too much! ✨");
}

// Squeeze Feature (Window Resize)
const heroTitle = document.getElementById('hero-title');
const originalTitleText = heroTitle.innerText;

window.addEventListener('resize', () => {
    if (window.innerWidth < 600) {
        heroTitle.innerText = "Hey! Stop squeezing me! I need space for our love!";
        heroTitle.style.fontSize = "1.5rem";
    } else {
        heroTitle.innerText = originalTitleText;
        heroTitle.style.fontSize = ""; // Revert to CSS default
    }
});

// Clingy Tab Title
const originalDocTitle = document.title;
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = "Wait, come back! 🥺 | 404 Partner Not Found";
    } else {
        document.title = originalDocTitle;
    }
});

// Console Love Letter
console.log(
    "%cHello there! Looking for bugs? The only bug here is me bugging you for a date. ❤️",
    "color: #ff69b4; font-size: 16px; font-weight: bold;"
);

// Secret Cheat Code "love" -> Heart Flush
let secretCode = [];
const loveCode = ['l', 'o', 'v', 'e'];

document.addEventListener('keydown', (e) => {
    secretCode.push(e.key.toLowerCase());

    if (secretCode.length > loveCode.length) {
        secretCode.shift();
    }

    if (JSON.stringify(secretCode) === JSON.stringify(loveCode)) {
        // Trigger Heart Flush
        flushHearts();
        secretCode = [];
    }
});

function flushHearts() {
    // Spawn 100 hearts rapidly
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createBgHeart(true); // true = random position
        }, i * 30);
    }
}

// Background Hearts Animation
function createBgHeart(randomPos = false) {
    const heart = document.createElement('div');
    heart.classList.add('bg-heart');
    heart.innerHTML = '❤️';

    if (randomPos) {
        // Random Position anywhere on screen
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.animation = "none"; // Disable floatUp
        heart.style.transition = "all 2s ease-out";

        // Random spread
        setTimeout(() => {
            heart.style.opacity = '0';
            heart.style.transform = `scale(${Math.random() * 2 + 1}) rotate(${Math.random() * 360}deg)`;
        }, 50);

    } else {
        // Default floating from bottom
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5-10s
        heart.style.opacity = Math.random() * 0.3 + 0.1;
    }

    // Random Size
    const size = Math.random() * 20 + 10;
    heart.style.fontSize = size + 'px';

    document.getElementById('bg-hearts').appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// Constant background hearts (background noise)
setInterval(() => {
    createBgHeart(false);
}, 300);

// Initial verify for squeeze on load
if (window.innerWidth < 600) {
    heroTitle.innerText = "Hey! Stop squeezing me! I need space for our love!";
    heroTitle.style.fontSize = "1.5rem";
}

// Scroll Animations (Load/De-load)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible'); // De-load: Fade out when scrolling away
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .hero').forEach(el => {
    observer.observe(el);
});

