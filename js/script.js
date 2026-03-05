document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-invitation');
    const btnOpen = document.getElementById('open-invitation');
    const bgMusic = document.getElementById('bg-music');
    const musicControl = document.getElementById('music-control');
    const musicBtn = document.getElementById('music-btn');
    const musicIcon = document.getElementById('music-icon');

    let isPlaying = false;

    // Function to play/pause music
    function toggleMusic() {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
            musicIcon.textContent = '🔇';
        } else {
            bgMusic.play();
            musicBtn.classList.add('playing');
            musicIcon.textContent = '🎵';
        }
        isPlaying = !isPlaying;
    }

    // 1. Open Invitation Logic
    btnOpen.addEventListener('click', () => {
        // Play music
        bgMusic.play().then(() => {
            isPlaying = true;
            musicBtn.classList.add('playing');
        }).catch(error => {
            console.log("Auto-play prevented. User needs to interact with the music button.");
        });

        // Add class to animate splash screen out
        splashScreen.classList.add('opened');
        
        // Show main content & music control
        mainContent.classList.remove('hidden');
        musicControl.classList.remove('hidden');

        // Allow scrolling after splash is gone
        document.body.style.overflow = 'auto';

        // Trigger initial animations
        triggerScrollAnimations();
    });

    // 2. Music Toggle Button Click
    musicBtn.addEventListener('click', toggleMusic);

    // 3. Scroll Animation Logic (Intersection Observer)
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, observerOptions);

    function triggerScrollAnimations() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => observer.observe(el));
    }

    // Lock scrolling until invitation is opened
    document.body.style.overflow = 'hidden';
});
