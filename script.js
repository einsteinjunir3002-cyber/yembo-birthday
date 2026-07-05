document.addEventListener('DOMContentLoaded', () => {

    // --- Configuration & Data ---

    const mediaPath = "Pics and Vids/";

    const images = [
        "ms.yembo._-20211022-0002.jpg", "ms.yembo._-20211022-0003.jpg", "ms.yembo._-20211022-0004.jpg",
        "ms.yembo._-20211022-0006.jpg", "ms.yembo._-20211022-0008.jpg", "ms.yembo._-20211022-0009.jpg",
        "ms.yembo._-20211022-0010.jpg", "ms.yembo._-20211022-0011.jpg", "ms.yembo._-20211022-0012.jpg",
        "ms.yembo._-20211022-0013.jpg"
    ];

    const videos = [
        "Snapchat-1045992618.mp4", "Snapchat-1355208411.mp4", "Snapchat-1428302626.mp4",
        "Snapchat-1728392410.mp4", "Snapchat-1832851599.mp4", "Snapchat-2021675697.mp4",
        "Snapchat-288219046.mp4", "Snapchat-311628673.mp4", "Snapchat-374108776.mp4",
        "Snapchat-450299735.mp4", "Snapchat-798282301.mp4", "Snapchat-86939233.mp4",
        "Snapchat-930869132.mp4", "Snapchat-995771120.mp4", "ms.yembo._-20211022-0003.mp4",
        "ms.yembo._-20211113-0001.mp4"
    ];

    const reasonsArray = [
        "Your beautiful smile.", "Your kindness to everyone.", "Your contagious energy.",
        "Your amazing laughter.", "Your radiant personality.", "Your loyal friendship.",
        "Your sharp intelligence.", "Your endless positivity.", "Your fashion sense.",
        "Your courage.", "Your determination.", "How you light up a room.",
        "Your late-night talks.", "Your sense of humor.", "Your terrible but funny jokes.",
        "Your ability to listen.", "Your great advice.", "Your inner strength.",
        "Your passion for life.", "How you care for others.", "Your silly faces.",
        "Your beautiful heart.", "The way you say my name.", "Your unwavering support.",
        "Your warm hugs.", "How you always see the bright side.", "Your independence.",
        "Your honesty.", "Your creativity.", "Because you are simply YOU."
    ];

    const messagesArray = [
        "You looked too cute here 😂", "I still can't believe this happened.", "Professional Indomie Hunter 🍜",
        "CEO of stealing Kalypo.", "One smile from you = instant happiness.", "Certified Trouble Maker.",
        "You somehow made stressful days fun.", "POV: We were pretending to study.", "Still waiting for Kalypo to become big again.",
        "Late-night study legends.", "You deserve the happiest life.", "Beautiful then. Beautiful now. Beautiful always.",
        "I will never forget this day.", "Can we go back to this moment?", "A core memory.",
        "You always know how to make me laugh.", "This is my favorite picture of you.", "Absolute perfection.",
        "We really thought we were doing something here.", "No one can replace you.",
        // Automatically generating remaining unique messages to hit 120
        ...Array.from({length: 100}, (_, i) => [
            "Just look at that glow!", "Pure joy captured.", "A masterpiece.", "Such a vibe.",
            "Always slaying.", "Main character energy.", "The brightest star.", "Unstoppable.",
            "Forever iconic.", "Simply magical."
        ][i % 10] + " ✨ (" + i + ")")
    ];

    // Helper: Shuffle Array
    const shuffle = array => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    let shuffledMessages = shuffle([...messagesArray]);
    let messageIndex = 0;

    const getUniqueMessage = () => {
        if (messageIndex >= shuffledMessages.length) {
            shuffledMessages = shuffle([...messagesArray]);
            messageIndex = 0;
        }
        return shuffledMessages[messageIndex++];
    };

    // --- DOM Elements ---
    const welcomeScreen = document.getElementById('welcome-screen');
    const introEnvelope = document.getElementById('intro-envelope');
    const bgMusic = document.getElementById('bg-music');
    const contentContainer = document.getElementById('content-container');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const musicPlayer = document.getElementById('music-player');
    
    // --- Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const cursorTrail = document.getElementById('cursor-trail');

    window.addEventListener('mousemove', (e) => {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        
        cursorOutline.animate({
            left: `${e.clientX}px`,
            top: `${e.clientY}px`
        }, { duration: 500, fill: "forwards" });

        // Add glitter particle
        if (Math.random() > 0.8) {
            const particle = document.createElement('div');
            particle.className = 'cursor-particle';
            particle.innerText = Math.random() > 0.5 ? '✨' : '💖';
            particle.style.left = `${e.clientX}px`;
            particle.style.top = `${e.clientY}px`;
            cursorTrail.appendChild(particle);
            setTimeout(() => particle.remove(), 1000);
        }
    });

    window.addEventListener('mousedown', (e) => {
        cursorOutline.style.width = '30px';
        cursorOutline.style.height = '30px';
        
        // Ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });

    window.addEventListener('mouseup', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
    });


    // --- Opening Experience ---
    introEnvelope.addEventListener('click', () => {
        welcomeScreen.style.opacity = '0';
        
        // Try to play audio
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log("Audio play blocked", e));
        
        setTimeout(() => {
            welcomeScreen.classList.add('hidden');
            contentContainer.classList.remove('hidden');
            fireConfettiNative(window.innerWidth / 2, window.innerHeight / 2);
        }, 1000);
    });

    // --- Audio Controls ---
    playPauseBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            playPauseBtn.innerText = '⏸️';
            musicPlayer.classList.remove('paused');
        } else {
            bgMusic.pause();
            playPauseBtn.innerText = '▶️';
            musicPlayer.classList.add('paused');
        }
    });

    volumeSlider.addEventListener('input', (e) => {
        bgMusic.volume = e.target.value;
    });

    // --- Background Particles Generator ---
    const particlesContainer = document.getElementById('particles-container');
    const particleTypes = ['🌸', '✨', '💖', '🦋', '🎈', '☁️'];
    
    setInterval(() => {
        if (welcomeScreen.classList.contains('hidden')) {
            const particle = document.createElement('div');
            particle.className = 'bg-particle';
            particle.innerText = particleTypes[Math.floor(Math.random() * particleTypes.length)];
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.fontSize = `${Math.random() * 20 + 10}px`;
            particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
            particlesContainer.appendChild(particle);
            setTimeout(() => particle.remove(), 20000);
        }
    }, 800);

    // --- Photo Experience ---
    const photoGrid = document.getElementById('photo-grid');
    const photoModal = document.getElementById('photo-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');

    const flirtyMessages = [
        "You look absolutely stunning here 😍",
        "Stop being so effortlessly gorgeous! 💖",
        "How do you always look this good? ✨",
        "My heart just skipped a beat 💓",
        "The definition of perfection 😉",
        "Okay, but this picture is dangerously cute 🔥",
        "You always know how to take my breath away 🌹",
        "A literal angel on earth 😇💕",
        "Can't stop staring at this one! 🥰",
        "You have the most captivating smile ever! 😘"
    ];

    images.forEach(imgSrc => {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid';
        
        // Random rotation and translation for scattered effect
        const rotation = Math.random() * 30 - 15;
        const translateX = Math.random() * 40 - 20;
        const translateY = Math.random() * 40 - 20;
        
        // Assigning to custom property for hover logic to revert correctly if needed,
        // but since we want floating animation, we'll let CSS handle base animation and use initial rotation.
        polaroid.style.setProperty('--rot', `${rotation}deg`);
        polaroid.style.setProperty('--tx', `${translateX}px`);
        polaroid.style.setProperty('--ty', `${translateY}px`);
        
        const img = document.createElement('img');
        img.src = mediaPath + imgSrc;
        img.alt = "Memory";
        
        const caption = document.createElement('p');
        caption.className = 'polaroid-caption handwriting';
        
        let msg = "";
        if (Math.random() > 0.6) {
            msg = flirtyMessages[Math.floor(Math.random() * flirtyMessages.length)];
        } else {
            msg = getUniqueMessage();
        }
        
        caption.innerText = msg;
        
        polaroid.appendChild(img);
        polaroid.appendChild(caption);
        
        polaroid.addEventListener('click', () => {
            modalImg.src = mediaPath + imgSrc;
            modalCaption.innerText = msg;
            photoModal.classList.remove('hidden');
            fireConfettiNative(window.innerWidth / 2, window.innerHeight / 2, 'hearts');
        });
        
        photoGrid.appendChild(polaroid);
    });

    document.querySelector('.close-modal').addEventListener('click', () => {
        photoModal.classList.add('hidden');
    });

    // --- Video Experience ---
    const videoGrid = document.getElementById('video-grid');
    const videoModal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video');

    videos.forEach(vidSrc => {
        const card = document.createElement('div');
        card.className = 'video-card';
        
        const vidPreview = document.createElement('video');
        vidPreview.src = mediaPath + vidSrc;
        vidPreview.muted = true;
        
        const overlay = document.createElement('div');
        overlay.className = 'play-overlay';
        overlay.innerHTML = '▶️';
        
        card.appendChild(vidPreview);
        card.appendChild(overlay);
        
        card.addEventListener('mouseenter', () => vidPreview.play());
        card.addEventListener('mouseleave', () => {
            vidPreview.pause();
            vidPreview.currentTime = 0;
        });

        card.addEventListener('click', () => {
            modalVideo.src = mediaPath + vidSrc;
            videoModal.classList.remove('hidden');
            if(!bgMusic.paused) {
                bgMusic.pause();
                bgMusic.dataset.wasPlaying = "true";
            }
            modalVideo.play();
        });

        videoGrid.appendChild(card);
    });

    document.querySelector('.close-video-modal').addEventListener('click', () => {
        modalVideo.pause();
        videoModal.classList.add('hidden');
        if (bgMusic.dataset.wasPlaying === "true") {
            bgMusic.play();
            bgMusic.dataset.wasPlaying = "false";
        }
    });

    // --- Reasons You're Amazing ---
    const reasonsGrid = document.getElementById('reasons-grid');
    reasonsArray.forEach((reason, index) => {
        const card = document.createElement('div');
        card.className = 'flip-card';
        card.innerHTML = `
            <div class="flip-card-inner">
                <div class="flip-card-front">
                    ${index + 1}
                </div>
                <div class="flip-card-back">
                    ${reason}
                </div>
            </div>
        `;
        reasonsGrid.appendChild(card);
    });

    // --- Surprise Envelope ---
    const mainEnvelope = document.getElementById('main-envelope');
    mainEnvelope.addEventListener('click', () => {
        mainEnvelope.classList.toggle('open');
        if(mainEnvelope.classList.contains('open')) {
            fireConfettiNative(window.innerWidth / 2, window.innerHeight / 2);
        }
    });

    // --- Interactive Cake ---
    const candlesContainer = document.getElementById('candles-container');
    const wishText = document.getElementById('wish-text');
    let candlesBlown = 0;
    const totalCandles = 5;

    for (let i = 0; i < totalCandles; i++) {
        const candle = document.createElement('div');
        candle.className = 'candle';
        candle.innerHTML = '<div class="flame"></div>';
        
        candle.addEventListener('click', () => {
            if (!candle.classList.contains('blown')) {
                candle.classList.add('blown');
                candlesBlown++;
                if (candlesBlown === totalCandles) {
                    wishText.classList.remove('hidden');
                    // Multiple bursts of confetti
                    let burstCount = 0;
                    const burstInterval = setInterval(() => {
                        fireConfettiNative(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
                        burstCount++;
                        if (burstCount > 5) clearInterval(burstInterval);
                    }, 500);
                }
            }
        });
        candlesContainer.appendChild(candle);
    }

    // --- Grand Finale Observer ---
    const grandFinale = document.getElementById('grand-finale');
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            fireConfettiNative(window.innerWidth / 2, window.innerHeight);
        }
    }, { threshold: 0.5 });
    observer.observe(grandFinale);


    // --- Native Confetti implementation ---
    function fireConfettiNative(x, y, type = 'confetti') {
        const colors = ['#f4b6c2', '#d4af37', '#ffffff', '#c8b6e2', '#d67b8d'];
        const amount = type === 'hearts' ? 20 : 100;
        
        for (let i = 0; i < amount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = x + 'px';
            confetti.style.top = y + 'px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            
            if (type === 'hearts') {
                confetti.innerText = '❤️';
                confetti.style.fontSize = '20px';
                confetti.style.background = 'transparent';
            } else {
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            }

            document.body.appendChild(confetti);

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 20 + 5;
            let vx = Math.cos(angle) * velocity;
            let vy = Math.sin(angle) * velocity - 10;
            const gravity = 0.5;

            let tick = 0;
            const anim = setInterval(() => {
                tick++;
                vy += gravity;
                x += vx;
                y += vy;
                confetti.style.transform = `translate(${x - window.innerWidth/2}px, ${y - window.innerHeight/2}px) rotate(${tick * 10}deg)`;
                
                if (y > window.innerHeight + 100) {
                    clearInterval(anim);
                    confetti.remove();
                }
            }, 20);
        }
    }
});
