const envelopeBtn = document.getElementById('envelopeBtn');
const introScreen = document.getElementById('introScreen');
const mainCard = document.getElementById('mainCard');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const confessionState = document.getElementById('confessionState');
const successState = document.getElementById('successState');
const bgMusic = document.getElementById('bgMusic');

const karaokeBox = document.getElementById('karaokeBox');
const nextStoryBtn = document.getElementById('nextStoryBtn');
const storyControls = document.querySelector('.story-controls');
const finalQuestion = document.getElementById('finalQuestion');
const btnContainer = document.getElementById('interactiveBtnBounds');

let currentPageIndex = 0;
let karaokeTimeoutReferences = [];

// Raw Letter Lines Arrays
const letterLines = [
    "I tried to ignore it before, you know. Sabi ko sa sarili ko, “maybe this will pass lang” or “don’t make it a big deal.” Parang ang lakas ko pa mag-deny, pero in reality… hindi pala 😭\n\nKasi the truth is, it didn’t pass. It stayed. And the more I ignored it, the more obvious na hindi na siya simple crush lang—parang naging permanent resident ka na sa utak ko.",
    
    "May mga moments na nahuhuli ko na lang sarili ko na nakangiti because of you… kahit wala ka naman. Like hello?? Ano ‘to, delulu era?? And then may times din na bigla akong malungkot kasi nare-realize ko na baka ako lang ‘tong OA mag-feel, while for you, I’m just… normal person lang sa life mo.\n\nI don’t even know if napansin mo how much I cared, or how I pay attention to little things about you. Maybe I was obvious, maybe I was trying to hide it, or maybe ikaw lang talaga yung hindi aware—okay lang, I understand 😭",
    
    "I never expected you to feel the same anyway… pero weird no? Kahit alam kong hindi expected, tuloy pa rin yung feelings ko like “hi hello, I’m still here” 💀\n\nI've been thinking about this for a long time, and honestly, I kept delaying telling you because I wasn’t sure if I was ready… or if I even deserved to be part of your life yet. I want to fix myself first din, but at the same time, I didn’t want to keep this feeling to myself anymore.",
    
    "So here I am, finally being honest—even if kinakabahan ako like crazy.\n\nI really like you. No—actually, [HIGHLIGHT]I think I really love you.[/HIGHLIGHT] Not in a rushed or temporary way, but in a way that slowly grew on me without me noticing. At first akala ko crush lang or curiosity lang, pero habang tumatagal, it became more real.",
    
    "Patay na patay na talaga ako sa’yo—sa eyes mo, damn. Your hair, your beautiful and cute face, your voice, your smile… I just really love everything about you. Even your vibe, your humor, and the way you treat other people—especially me.\n\nAnd honestly, I think we both already know na may feelings na tayo for each other lately… and I guess I just wanted to finally admit mine fully.\n\nI started looking forward to you—your messages, your presence, even the smallest interactions we had. There’s something about you that made me feel comfortable in a way I can’t explain. You didn’t even have to try hard, yet you still became someone really special to me.\n\nAnd yeah… that’s it. I like you. A lot."
];

// No button labels
const noButtonNotes = [
    "No 😢",
    "No pa rin... 🥺",
    "No pa nga haha 💀",
    "No uli? 😂",
    "Sabi ko No eh 😜",
    "No choice? 😭"
];

// 1. Initial Interface Handshake
envelopeBtn.addEventListener('click', () => {
    introScreen.style.opacity = '0';
    setTimeout(() => {
        introScreen.style.visibility = 'hidden';
        mainCard.classList.add('reveal');
        // Fire up initial page stream
        playKaraokeLine(0);
        setInterval(() => createHeartParticle(false), 300);
    }, 800);
    bgMusic.play().catch(() => console.log("Audio pipeline loaded."));
});

// Karaoke Engine Processor
function playKaraokeLine(index) {
    // Clear any previous async printing loops safely
    karaokeTimeoutReferences.forEach(clearTimeout);
    karaokeTimeoutReferences = [];
    karaokeBox.innerHTML = '';
    
    // Disable navigation safely while the phrase sings/types out
    nextStoryBtn.disabled = true;
    
    const rawText = letterLines[index];
    
    // Parse out text segments and break them down into words
    const tokens = [];
    const regex = /(\[HIGHLIGHT\][\s\S]*?\[\/HIGHLIGHT\]|\s+|\n|[^\s\[]+)/g;
    let match;
    
    while ((match = regex.exec(rawText)) !== null) {
        tokens.push(match[0]);
    }
    
    let delayAccumulator = 0;
    // Word dynamic speed setting (140ms per normal token jump)
    const typingSpeed = 140; 

    tokens.forEach((token) => {
        if (token === '\n') {
            const brTimeout = setTimeout(() => {
                karaokeBox.appendChild(document.createElement('br'));
            }, delayAccumulator);
            karaokeTimeoutReferences.push(brTimeout);
            return;
        }
        
        if (token.trim() === '') {
            const spaceTimeout = setTimeout(() => {
                karaokeBox.appendChild(document.createTextNode(token));
            }, delayAccumulator);
            karaokeTimeoutReferences.push(spaceTimeout);
            return;
        }

        // Handle parsing highlight tokens
        if (token.startsWith('[HIGHLIGHT]') && token.endsWith('[/HIGHLIGHT]')) {
            const innerContent = token.replace('[HIGHLIGHT]', '').replace('[/HIGHLIGHT]', '');
            const innerWords = innerContent.split(/(\s+)/);
            
            innerWords.forEach((innerToken) => {
                if (innerToken.trim() === '') {
                    const spaceTimeout = setTimeout(() => {
                        karaokeBox.appendChild(document.createTextNode(innerToken));
                    }, delayAccumulator);
                    karaokeTimeoutReferences.push(spaceTimeout);
                    return;
                }
                
                delayAccumulator += typingSpeed;
                const wordTimeout = setTimeout(() => {
                    const span = document.createElement('span');
                    span.className = 'word-pop highlight';
                    span.innerText = innerToken;
                    karaokeBox.appendChild(span);
                }, delayAccumulator);
                karaokeTimeoutReferences.push(wordTimeout);
            });
            return;
        }

        // Standard Karaoke word rendering path
        delayAccumulator += typingSpeed;
        const wordTimeout = setTimeout(() => {
            const span = document.createElement('span');
            span.className = 'word-pop';
            span.innerText = token;
            karaokeBox.appendChild(span);
            
            // Auto scroll card content if it expands dynamically on mobile layouts
            karaokeBox.scrollTop = karaokeBox.scrollHeight;
        }, delayAccumulator);
        karaokeTimeoutReferences.push(wordTimeout);
    });

    // Re-enable control buttons safely right after line compilation completes
    const absoluteEndTimeout = setTimeout(() => {
        nextStoryBtn.disabled = false;
        if (currentPageIndex === letterLines.length - 1) {
            nextStoryBtn.innerText = "Finish reading... 🥺❤️";
        }
    }, delayAccumulator + 200);
    karaokeTimeoutReferences.push(absoluteEndTimeout);
}

// Controller Steps
nextStoryBtn.addEventListener('click', () => {
    currentPageIndex++;
    if (currentPageIndex < letterLines.length) {
        playKaraokeLine(currentPageIndex);
    } else {
        storyControls.style.display = 'none';
        karaokeBox.style.display = 'none';
        finalQuestion.style.display = 'block';
        
        // Pin Yes button position
        yesBtn.style.position = 'absolute';
        yesBtn.style.left = 'calc(50% - ' + (yesBtn.offsetWidth + 15) + 'px)';
        yesBtn.style.top = '50%';
        yesBtn.style.transform = 'translateY(-50%)';
    }
});

// 2. Anti-Overlap Middle Relocation Logic
function hopAroundMiddle() {
    const containerWidth = btnContainer.offsetWidth;
    const containerHeight = btnContainer.offsetHeight;

    const paddingX = 15;
    const paddingY = 10;
    
    const yesLeft = yesBtn.offsetLeft;
    const yesTop = yesBtn.offsetTop;
    const yesWidth = yesBtn.offsetWidth;
    const yesHeight = yesBtn.offsetHeight;

    let localX = 0;
    let localY = 0;
    let overlapping = true;
    let safetyCounter = 0;

    while (overlapping && safetyCounter < 100) {
        const maxX = containerWidth - noBtn.offsetWidth - paddingX;
        const maxY = containerHeight - noBtn.offsetHeight - paddingY;

        localX = Math.max(paddingX, Math.floor(Math.random() * maxX));
        localY = Math.max(paddingY, Math.floor(Math.random() * maxY));

        const hitX = (localX + noBtn.offsetWidth > yesLeft - 10) && (localX < yesLeft + yesWidth + 10);
        const hitY = (localY + noBtn.offsetHeight > yesTop - 10) && (localY < yesTop + yesHeight + 10);

        if (!(hitX && hitY)) {
            overlapping = false;
        }
        safetyCounter++;
    }

    noBtn.style.transform = 'none';
    noBtn.style.left = localX + 'px';
    noBtn.style.top = localY + 'px';

    noBtn.innerText = noButtonNotes[Math.floor(Math.random() * noButtonNotes.length)];
    noBtn.style.backgroundColor = '#ef4444';
}

noBtn.addEventListener('click', () => {
    hopAroundMiddle();
});

yesBtn.addEventListener('click', () => {
    triggerSuccessState();
});

// 4. Final Scene Controller
function triggerSuccessState() {
    confessionState.style.display = 'none';
    successState.style.display = 'block';
    if(noBtn) noBtn.remove();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setInterval(() => createHeartParticle(true), 60);
    bgMusic.play(); 
}

// 5. Background Particle Effect Engine
function createHeartParticle(isCelebration) {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    
    const standardPool = ['❤️', '💖', '🌸', '💕', '✨'];
    const celebrationPool = ['💖', '💝', '❤️', '🎉', '🥰', '✨'];
    const activePool = isCelebration ? celebrationPool : standardPool;
    
    heart.innerText = activePool[Math.floor(Math.random() * activePool.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = isCelebration ? (Math.random() * 2 + 1) + 'rem' : (Math.random() * 1.4 + 0.8) + 'rem';
    heart.style.setProperty('--randomX', (Math.random() * 300 - 150) + 'px');
    heart.style.animationDuration = isCelebration ? (Math.random() * 2 + 2) + 's' : (Math.random() * 3 + 3) + 's';
    
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 4500);
}