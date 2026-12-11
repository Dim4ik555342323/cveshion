const questions = [
    { text: "Чи почали ми зустрічатися 9 жовтня?", icon: "📅" },
    { text: "Чи завжди я тобі докучаю?", icon: "🌍" },
    { text: "Чи ти любиш мене?", icon: "❤️" },
    { text: "Чи вважаєш, що тобі бракує моїх поцілунків?", icon: "✨" },
    { text: "Чи хочеш ти разом дивитися фільми під одіялом і їсти смаколики?", icon: "🍿" },
    { text: "Чи хочеш ти бути зі мною?", icon: "🥰" }
];

const photos = [
    "photos1.jpg",
    "photos2.jpg",
    "photos3.jpg",
    "photos4.jpg",
    "photos5.jpg",
    "photos6.jpg",
    "photos7.jpg"
];

let currentStep = 0;
let escapeCount = 0;
const maxEscapes = 6;

const quizBlock = document.getElementById('quizBlock');
const stepBadge = document.getElementById('stepBadge');
const heartIcon = document.getElementById('heartIcon');
const questionText = document.getElementById('questionText');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const animationStage = document.getElementById('animationStage');
const progressFill = document.getElementById('progressFill');
const finalSection = document.getElementById('finalSection');
const collage = document.getElementById('collage');
const bgHearts = document.getElementById('bgHearts');

const heartSymbols = ["❤️", "💕", "💖", "💗", "✨"];

function spawnFloatingHeart(burst = false) {
    const el = document.createElement('div');
    el.className = 'floating-heart';
    el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (burst ? 22 + Math.random() * 22 : 16 + Math.random() * 16) + 'px';
    const duration = burst ? 2.2 + Math.random() * 1.4 : 4.5 + Math.random() * 3.5;
    el.style.animationDuration = duration + 's';
    bgHearts.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, duration * 1000);
}

setInterval(() => spawnFloatingHeart(false), 550);

function triggerCelebrationBurst() {
    for (let i = 0; i < 28; i++) {
        setTimeout(() => spawnFloatingHeart(true), i * 65);
    }
}

function updateQuestionUI() {
    const q = questions[currentStep];
    stepBadge.textContent = `Питання ${currentStep + 1} з ${questions.length}`;
    heartIcon.textContent = q.icon;
    questionText.textContent = q.text;
}

function renderCollage() {
    collage.innerHTML = '';
    photos.forEach((src, index) => {
        const item = document.createElement('div');
        item.className = 'collage-item';
        item.style.animationDelay = (index * 0.12) + 's';

        const img = document.createElement('img');
        img.src = src;
        img.alt = `Фото ${index + 1}`;
        img.onerror = () => {
            img.remove();
            const fallback = document.createElement('div');
            fallback.className = 'img-fallback';
            fallback.textContent = `Не знайдено: ${src}`;
            item.appendChild(fallback);
        };

        item.appendChild(img);
        collage.appendChild(item);
    });
}

function resetNoButton() {
    escapeCount = 0;
    noBtn.style.position = 'static';
    noBtn.style.left = 'auto';
    noBtn.style.top = 'auto';
    noBtn.textContent = 'Ні';
}

function moveNoButton() {
    if (escapeCount < maxEscapes) {
        escapeCount++;
        noBtn.style.position = 'fixed';

        const padding = 20;
        const maxX = window.innerWidth - noBtn.offsetWidth - padding;
        const maxY = window.innerHeight - noBtn.offsetHeight - padding;

        const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
        const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    }
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    if (escapeCount < maxEscapes) {
        e.preventDefault();
        moveNoButton();
    }
});

noBtn.addEventListener('click', () => {
    if (escapeCount >= maxEscapes) {
        window.close();
        setTimeout(() => {
            window.location.href = 'about:blank';
        }, 100);
    } else {
        moveNoButton();
    }
});

function startTransitionAnimation() {
    quizBlock.style.display = 'none';
    noBtn.style.display = 'none';
    animationStage.style.display = 'block';
    triggerCelebrationBurst();

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            progressFill.style.width = '100%';
        });
    });

    setTimeout(() => {
        animationStage.style.display = 'none';
        renderCollage();
        finalSection.style.display = 'block';
        document.body.style.overflow = 'auto';
        triggerCelebrationBurst();
    }, 2700);
}

yesBtn.addEventListener('click', () => {
    currentStep++;
    if (currentStep < questions.length) {
        updateQuestionUI();
        resetNoButton();
    } else {
        startTransitionAnimation();
    }
});

updateQuestionUI();
