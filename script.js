// ===== EchoLand - Main Script =====

// Initialize Lucide icons
lucide.createIcons();

// ===== DATA =====
const signsData = [
    { word: 'Hello', emoji: '👋', description: 'Wave your open hand side to side', gradient: 'from-blue-400 to-indigo-400' },
    { word: 'Thank You', emoji: '🙏', description: 'Touch chin with flat hand, move forward', gradient: 'from-green-400 to-teal-400' },
    { word: 'Please', emoji: '🤲', description: 'Rub flat hand in circle on chest', gradient: 'from-purple-400 to-pink-400' },
    { word: 'Love', emoji: '❤️', description: 'Cross arms over chest, hug yourself', gradient: 'from-pink-400 to-rose-400' },
    { word: 'Yes', emoji: '✨', description: 'Move fist up and down like nodding', gradient: 'from-yellow-400 to-orange-400' },
    { word: 'No', emoji: '🚫', description: 'Snap middle finger to thumb', gradient: 'from-red-400 to-pink-400' },
    { word: 'Friend', emoji: '🤝', description: 'Hook index fingers together', gradient: 'from-teal-400 to-cyan-400' },
    { word: 'Happy', emoji: '😊', description: 'Brush chest upward twice', gradient: 'from-amber-400 to-yellow-400' },
    { word: 'Sorry', emoji: '😔', description: 'Rub fist in circle on chest', gradient: 'from-violet-400 to-purple-400' },
    { word: 'Help', emoji: '💪', description: 'Place fist on flat palm, raise both', gradient: 'from-emerald-400 to-green-400' },
    { word: 'More', emoji: '➕', description: 'Tap fingertips of both hands together', gradient: 'from-sky-400 to-blue-400' },
    { word: 'Learn', emoji: '📚', description: 'Place open book on flat palm', gradient: 'from-indigo-400 to-violet-400' },
];

const emotionsData = [
    { name: 'Happy', emoji: '😊', color: '#FFE066', msg: 'That\'s wonderful! Keep smiling! 🌟' },
    { name: 'Sad', emoji: '😢', color: '#A8D8EA', msg: 'It\'s okay to feel sad. Echo is here for you 💙' },
    { name: 'Angry', emoji: '😠', color: '#FFB5A7', msg: 'Take a deep breath. You\'re doing great 🧡' },
    { name: 'Scared', emoji: '😨', color: '#C3AED6', msg: 'You\'re brave! Echo believes in you 💜' },
    { name: 'Excited', emoji: '🤩', color: '#FFB5A7', msg: 'Woohoo! Your excitement is contagious! 🎉' },
    { name: 'Calm', emoji: '😌', color: '#A8E6CF', msg: 'Peace looks beautiful on you 🌿' },
    { name: 'Love', emoji: '🥰', color: '#FFD3B6', msg: 'Love makes the world go round 💕' },
    { name: 'Confused', emoji: '😕', color: '#C3AED6', msg: 'Let\'s figure it out together! 🤔' },
];

const phrasesData = [
    'Hello! My name is...',
    'I feel happy!',
    'Can you help me?',
    'Thank you so much!',
    'I need a break.',
    'I love this!',
    'Can we play?',
    'I am learning!',
];

const storiesData = [
    { title: 'The Brave Little Star', category: 'Adventure', img: 'nature/640x360/1', emoji: '⭐' },
    { title: 'Echo Finds a Friend', category: 'Friendship', img: 'people/640x360/2', emoji: '🤝' },
    { title: 'Colors of the Wind', category: 'Nature', img: 'nature/640x360/3', emoji: '🍃' },
    { title: 'The Magic Words', category: 'Learning', img: 'education/640x360/4', emoji: '📖' },
];

const badgesData = [
    { emoji: '🌟', name: 'First Step', unlocked: true },
    { emoji: '🤟', name: 'Sign Master', unlocked: true },
    { emoji: '💬', name: 'Voice Hero', unlocked: true },
    { emoji: '😊', name: 'Feelings Pro', unlocked: true },
    { emoji: '📖', name: 'Story Explorer', unlocked: false },
    { emoji: '🏆', name: 'Champion', unlocked: false },
    { emoji: '🎯', name: 'Focused Learner', unlocked: false },
    { emoji: '💎', name: 'Diamond Star', unlocked: false },
];

// ===== WELCOME OVERLAY =====
const welcomeOverlay = document.getElementById('welcomeOverlay');
const enterBtn = document.getElementById('enterBtn');

enterBtn.addEventListener('click', () => {
    welcomeOverlay.style.opacity = '0';
    welcomeOverlay.style.pointerEvents = 'none';
    setTimeout(() => {
        welcomeOverlay.style.display = 'none';
    }, 1000);
    // Init music on user gesture
    if (ambientMusic && !ambientMusic.ctx) {
        ambientMusic.init();
    }
});

// ===== DARK MODE =====
const darkModeToggle = document.getElementById('darkModeToggle');
let isDark = localStorage.getItem('echoland-dark') === 'true';

function applyDarkMode() {
    if (isDark) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    updateDarkModeIcon();
    localStorage.setItem('echoland-dark', isDark);
}

function updateDarkModeIcon() {
    const icon = darkModeToggle.querySelector('i');
    if (icon) {
        icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
        lucide.createIcons();
    }
}

darkModeToggle.addEventListener('click', () => {
    isDark = !isDark;
    applyDarkMode();
});

applyDarkMode();

// ===== AMBIENT MUSIC =====
class AmbientMusic {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.isMuted = true;
        this.isPlaying = false;
    }

    async init() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();

            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = 0;
            this.masterGain.connect(this.ctx.destination);

            // Reverb-like delay
            const delay = this.ctx.createDelay();
            delay.delayTime.value = 0.4;
            const feedback = this.ctx.createGain();
            feedback.gain.value = 0.25;
            const delayFilter = this.ctx.createBiquadFilter();
            delayFilter.type = 'lowpass';
            delayFilter.frequency.value = 1000;
            delay.connect(delayFilter);
            delayFilter.connect(feedback);
            feedback.connect(delay);
            delay.connect(this.masterGain);

            // Warm pad - C major chord
            const notes = [130.81, 164.81, 196.00, 261.63];
            const volumes = [0.04, 0.035, 0.035, 0.02];

            notes.forEach((freq, i) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                const filter = this.ctx.createBiquadFilter();

                osc.type = 'sine';
                osc.frequency.value = freq;

                // Slight detune for warmth
                const osc2 = this.ctx.createOscillator();
                osc2.type = 'sine';
                osc2.frequency.value = freq + 0.7;
                const gain2 = this.ctx.createGain();
                gain2.gain.value = volumes[i] * 0.5;

                filter.type = 'lowpass';
                filter.frequency.value = 500;
                filter.Q.value = 0.7;

                gain.gain.value = volumes[i];

                osc.connect(gain);
                osc2.connect(gain2);
                gain2.connect(filter);
                gain.connect(filter);
                filter.connect(this.masterGain);
                filter.connect(delay);

                osc.start();
                osc2.start();

                // Gentle LFO for movement
                const lfo = this.ctx.createOscillator();
                const lfoGain = this.ctx.createGain();
                lfo.type = 'sine';
                lfo.frequency.value = 0.1 + i * 0.05;
                lfoGain.gain.value = 0.5;
                lfo.connect(lfoGain);
                lfoGain.connect(osc.frequency);
                lfo.start();
            });

            // Nature ambience (filtered noise)
            this.createNoise();

            this.isPlaying = true;
        } catch (e) {
            console.log('Audio not supported', e);
        }
    }

    createNoise() {
        const bufferSize = 2 * this.ctx.sampleRate;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * 0.5;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const noiseFilter = this.ctx.createBiquadFilter();
        noiseFilter.type = 'lowpass';
        noiseFilter.frequency.value = 180;

        const noiseGain = this.ctx.createGain();
        noiseGain.gain.value = 0.012;

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.masterGain);

        noise.start();
    }

    toggleMute() {
        if (!this.ctx) {
            this.init();
            this.isMuted = false;
            this.masterGain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + 2);
            updateMusicIcon();
            return;
        }

        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        if (this.isMuted) {
            this.masterGain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + 1.5);
            this.isMuted = false;
        } else {
            this.masterGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1);
            this.isMuted = true;
        }
        updateMusicIcon();
    }
}

const ambientMusic = new AmbientMusic();

const musicToggle = document.getElementById('musicToggle');

function updateMusicIcon() {
    const icon = musicToggle.querySelector('i');
    if (icon) {
        icon.setAttribute('data-lucide', ambientMusic.isMuted ? 'volume-x' : 'volume-2');
        lucide.createIcons();
    }
}

musicToggle.addEventListener('click', () => {
    ambientMusic.toggleMute();
});

// ===== PARTICLE SYSTEM =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 4 + 1;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.3 + 0.05;
        this.hue = Math.random() * 60 + 200; // Blue to purple range
        this.shape = Math.random() > 0.7 ? 'circle' : (Math.random() > 0.5 ? 'diamond' : 'star');
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.01;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotSpeed;

        if (this.x < -20) this.x = canvas.width + 20;
        if (this.x > canvas.width + 20) this.x = -20;
        if (this.y < -20) this.y = canvas.height + 20;
        if (this.y > canvas.height + 20) this.y = -20;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;

        const color = isDark
            ? `hsla(${this.hue}, 70%, 70%, ${this.opacity})`
            : `hsla(${this.hue}, 60%, 75%, ${this.opacity})`;

        ctx.fillStyle = color;

        if (this.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.shape === 'diamond') {
            ctx.beginPath();
            ctx.moveTo(0, -this.size * 1.5);
            ctx.lineTo(this.size, 0);
            ctx.lineTo(0, this.size * 1.5);
            ctx.lineTo(-this.size, 0);
            ctx.closePath();
            ctx.fill();
        } else {
            // Simple star
            const s = this.size;
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                const method = i === 0 ? 'moveTo' : 'lineTo';
                ctx[method](Math.cos(angle) * s * 1.5, Math.sin(angle) * s * 1.5);
            }
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }
}

function initParticles() {
    const count = window.innerWidth < 768 ? 30 : 60;
    particles = [];
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    animFrame = requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    if (scrollY > 500) {
        backToTop.classList.remove('opacity-0', 'pointer-events-none');
        backToTop.classList.add('opacity-100');
    } else {
        backToTop.classList.add('opacity-0', 'pointer-events-none');
        backToTop.classList.remove('opacity-100');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MOBILE MENU =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuPanel = document.getElementById('mobileMenuPanel');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

function openMobileMenu() {
    mobileMenu.classList.remove('pointer-events-none', 'opacity-0');
    mobileMenu.classList.add('opacity-100');
    mobileMenuPanel.classList.remove('translate-x-full');
}

function closeMobileMenu() {
    mobileMenu.classList.add('pointer-events-none', 'opacity-0');
    mobileMenu.classList.remove('opacity-100');
    mobileMenuPanel.classList.add('translate-x-full');
}

mobileMenuBtn.addEventListener('click', openMobileMenu);
mobileMenuClose.addEventListener('click', closeMobileMenu);
mobileMenuOverlay.addEventListener('click', closeMobileMenu);

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal-up');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== SIGN LANGUAGE GRID =====
const signGrid = document.getElementById('signGrid');

signsData.forEach((sign, i) => {
    const card = document.createElement('div');
    card.className = `sign-card glass-card p-5 rounded-2xl text-center reveal-up`;
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
        <div class="text-4xl mb-3">${sign.emoji}</div>
        <h4 class="font-heading text-base text-gray-800 dark:text-gray-100 mb-1">${sign.word}</h4>
        <div class="w-8 h-1 rounded-full bg-gradient-to-r ${sign.gradient} mx-auto"></div>
    `;
    card.addEventListener('click', () => openSignModal(sign));
    signGrid.appendChild(card);
});

// Re-observe new elements
document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

// Sign Modal
const signModal = document.getElementById('signModal');
const signModalOverlay = document.getElementById('signModalOverlay');
const signModalClose = document.getElementById('signModalClose');
const signModalContent = document.getElementById('signModalContent');

function openSignModal(sign) {
    document.getElementById('signModalEmoji').textContent = sign.emoji;
    document.getElementById('signModalWord').textContent = sign.word;
    document.getElementById('signModalDesc').textContent = sign.description;
    document.getElementById('signModalVisual').innerHTML = `<span class="text-6xl">${sign.emoji}</span>`;

    signModal.classList.remove('pointer-events-none', 'opacity-0');
    signModal.classList.add('opacity-100');
    signModalContent.classList.remove('scale-90');
    signModalContent.classList.add('scale-100');
    lucide.createIcons();
}

function closeSignModal() {
    signModal.classList.add('pointer-events-none', 'opacity-0');
    signModal.classList.remove('opacity-100');
    signModalContent.classList.add('scale-90');
    signModalContent.classList.remove('scale-100');
}

signModalClose.addEventListener('click', closeSignModal);
signModalOverlay.addEventListener('click', closeSignModal);

// ===== EMOTION GRID =====
const emotionGrid = document.getElementById('emotionGrid');
const emotionDisplay = document.getElementById('emotionDisplay');

emotionsData.forEach(emotion => {
    const card = document.createElement('div');
    card.className = 'emotion-card glass-card p-3 rounded-2xl text-center';
    card.innerHTML = `
        <span class="text-3xl block mb-1">${emotion.emoji}</span>
        <span class="text-xs font-bold text-gray-600 dark:text-gray-300">${emotion.name}</span>
    `;
    card.addEventListener('click', () => selectEmotion(emotion, card));
    emotionGrid.appendChild(card);
});

function selectEmotion(emotion, card) {
    // Remove previous selection
    document.querySelectorAll('.emotion-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    document.getElementById('emotionDisplayEmoji').textContent = emotion.emoji;
    document.getElementById('emotionDisplayText').textContent = `I feel ${emotion.name.toLowerCase()}`;
    document.getElementById('emotionDisplayMsg').textContent = emotion.msg;
    emotionDisplay.style.opacity = '1';
    emotionDisplay.style.background = `${emotion.color}20`;

    // Speak the emotion
    speak(`I feel ${emotion.name.toLowerCase()}`);
}

// ===== PHRASE GRID =====
const phraseGrid = document.getElementById('phraseGrid');

phrasesData.forEach(phrase => {
    const btn = document.createElement('button');
    btn.className = 'phrase-btn glass-card px-4 py-3 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-white/30 dark:hover:bg-white/10 transition-all';
    btn.textContent = phrase;
    btn.addEventListener('click', () => {
        speak(phrase);
        btn.style.background = 'rgba(124, 156, 255, 0.2)';
        setTimeout(() => {
            btn.style.background = '';
        }, 500);
    });
    phraseGrid.appendChild(btn);
});

// Custom phrase input
const customPhrase = document.getElementById('customPhrase');
const speakCustomBtn = document.getElementById('speakCustomBtn');

speakCustomBtn.addEventListener('click', () => {
    const text = customPhrase.value.trim();
    if (text) {
        speak(text);
    }
});

customPhrase.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const text = customPhrase.value.trim();
        if (text) speak(text);
    }
});

// ===== TEXT TO SPEECH =====
function speak(text) {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1.2;
    utterance.volume = 1;

    // Try to find a good English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female'))
        || voices.find(v => v.lang.startsWith('en'))
        || voices[0];
    if (englishVoice) utterance.voice = englishVoice;

    // Show wave visualizer
    const waveVis = document.getElementById('waveVisualizer');
    waveVis.style.opacity = '1';

    utterance.onend = () => {
        setTimeout(() => {
            waveVis.style.opacity = '0';
        }, 500);
    };

    utterance.onerror = () => {
        waveVis.style.opacity = '0';
    };

    window.speechSynthesis.speak(utterance);
}

// Load voices
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {};
}

// ===== STORY GRID =====
const storyGrid = document.getElementById('storyGrid');

storiesData.forEach((story, i) => {
    const card = document.createElement('div');
    card.className = 'story-card glass-card rounded-3xl overflow-hidden reveal-up';
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
        <div class="relative h-44 overflow-hidden">
            <img src="http://static.photos/${story.img}" alt="${story.title}" class="story-img w-full h-full object-cover">
            <div class="absolute top-3 left-3 glass-badge px-3 py-1 rounded-full text-xs font-bold text-gray-700 dark:text-gray-200">
                ${story.emoji} ${story.category}
            </div>
        </div>
        <div class="p-5">
            <h4 class="font-heading text-base text-gray-800 dark:text-gray-100">${story.title}</h4>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-1">Tap to read this story</p>
        </div>
    `;
    card.addEventListener('click', () => {
        card.style.animation = 'gentlePulse 0.6s ease';
        setTimeout(() => card.style.animation = '', 600);
    });
    storyGrid.appendChild(card);
});

// Re-observe
document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

// ===== BADGE GRID =====
const badgeGrid = document.getElementById('badgeGrid');

badgesData.forEach(badge => {
    const item = document.createElement('div');
    item.className = `badge-item flex flex-col items-center gap-2 p-4 rounded-2xl glass-card ${badge.unlocked ? '' : 'locked'}`;
    item.innerHTML = `
        <span class="text-4xl">${badge.emoji}</span>
        <span class="text-xs font-bold text-gray-600 dark:text-gray-300">${badge.name}</span>
    `;
    if (badge.unlocked) {
        item.addEventListener('click', () => {
            item.style.animation = 'gentlePulse 0.6s ease';
            setTimeout(() => item.style.animation = '', 600);
        });
    }
    badgeGrid.appendChild(item);
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== RE-CREATE ICONS AFTER DYNAMIC CONTENT =====
setTimeout(() => lucide.createIcons(), 100);
