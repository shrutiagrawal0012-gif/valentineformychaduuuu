// JavaScript for interactions, QR, sounds, and extras
// EDIT: Change URLs, messages, or behaviors here

document.addEventListener('DOMContentLoaded', function() {
    // Sound toggle
    let soundEnabled = false;
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', function() {
            soundEnabled = !soundEnabled;
            this.textContent = soundEnabled ? '🔊 Sounds On' : '🔇 Sounds Off';
        });
    }
// Handle music unmute on YES page
const unmuteBtn = document.getElementById('unmute-music');
const music = document.getElementById('romantic-music');
if (unmuteBtn && music) {
    unmuteBtn.addEventListener('click', function() {
        music.muted = false;
        music.play();
        this.style.display = 'none'; // Hide button after unmute
    });
}
    // Generate QR code linking to the current site's root
    const qrElement = document.getElementById('qrcode');
    if (qrElement) {
        const qrUrl = window.location.origin + window.location.pathname.replace('/index.html', ''); // EDIT: Adjust if your repo name differs
        QRCode.toCanvas(qrElement, qrUrl, { width: 128, height: 128 }, function (error) {
            if (error) console.error('QR Code error:', error);
        });
    }

    // Envelope click to open
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const buttons = document.getElementById('buttons');
    
    if (envelope && letter && buttons) {
        envelope.addEventListener('click', function() {
            // Animate envelope opening
            envelope.classList.add('open');
            letter.style.display = 'block';
            letter.style.animation = 'slide-out 1s ease-out';
            buttons.style.display = 'flex';
            
            // Play pop sound if enabled
            if (soundEnabled) {
                const popSound = document.getElementById('pop-sound');
                if (popSound) popSound.play();
            }
        });
    }

    // YES button redirect
    const yesBtn = document.getElementById('yes-btn');
    if (yesBtn) {
        yesBtn.addEventListener('click', function() {
            // Play kiss sound if enabled
            if (soundEnabled) {
                const kissSound = document.getElementById('kiss-sound');
                if (kissSound) kissSound.play();
            }
            // Redirect to YES page
            window.location.href = 'yes.html';
        });
    }

    // NO button redirect
    const noBtn = document.getElementById('no-btn');
    if (noBtn) {
        noBtn.addEventListener('click', function() {
            // Redirect to NO page
            window.location.href = 'no.html';
        });
    }

    // Heart burst on click (anywhere on page)
    document.addEventListener('click', function(e) {
        if (e.target !== envelope && !e.target.classList.contains('btn')) { // Avoid interfering with envelope/buttons
            const burst = document.createElement('div');
            burst.textContent = '💖';
            burst.className = 'heart-burst';
            burst.style.left = e.clientX + 'px';
            burst.style.top = e.clientY + 'px';
            document.body.appendChild(burst);
            setTimeout(() => burst.remove(), 1000);
        }
    });

    // Easter egg: Double-click envelope for sparkle shower
    if (envelope) {
        envelope.addEventListener('dblclick', function() {
            for (let i = 0; i < 10; i++) {
                const sparkle = document.createElement('div');
                sparkle.textContent = '✨';
                sparkle.className = 'heart-burst';
                sparkle.style.left = Math.random() * window.innerWidth + 'px';
                sparkle.style.top = Math.random() * window.innerHeight + 'px';
                document.body.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 2000);
                
                // Play sparkle sound if enabled
                if (soundEnabled) {
                    const sparkleSound = document.getElementById('sparkle-sound');
                    if (sparkleSound) sparkleSound.play();
                }
            }
        });
    }

    // Try again button on NO page
    const tryAgainBtn = document.getElementById('try-again-btn');
    if (tryAgainBtn) {
        tryAgainBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
});