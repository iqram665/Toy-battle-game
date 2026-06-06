// Web Audio API setup for generating sound effects in the toy battle game
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Function for generating audio tones (PlayTone)
const playTone = (freq, type, duration, vol = 0.1, slideFreq = null) => {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    if (slideFreq) {
        osc.frequency.exponentialRampToValueAtTime(slideFreq, audioCtx.currentTime + duration);
    }
    
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
};

// Mouse click logic for attacking with the sword and playing sound
const weapon = document.getElementById('weapon');

window.addEventListener('click', () => {
    // 1. Create the sword swinging sound (using Web Audio API)
    // Frequency slide 150Hz to 600Hz (swishing sound effect)
    playTone(150, 'triangle', 0.2, 0.3, 600);

    // 2. Animate the sword swing (CSS/JS Animation)
    weapon.setAttribute('animation', {
        property: 'rotation',
        to: '30 -90 40',
        dur: 80,
        dir: 'alternate',
        loop: 2
    });

    // 3. Reset the sword position after animation
    setTimeout(() => {
        weapon.removeAttribute('animation');
        weapon.setAttribute('rotation', '0 -90 0');
    }, 160);
});