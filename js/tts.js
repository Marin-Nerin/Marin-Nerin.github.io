// ─── STATE ───
let ttsEnabled   = false;
let selecting    = false;
let words        = [];
let currentIndex = 0;
let utterance    = null;
let paused       = false;

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
    ttsEnabled = localStorage.getItem('accessibility') === 'true';
});

// ─── ACCESSIBILITY EVENTS ───
document.addEventListener('accessibility:enabled', () => {
    ttsEnabled = true;
});

document.addEventListener('accessibility:disabled', () => {
    ttsEnabled = false;
    stopReading();
    unwrapWords();
});

// ─── TTS CONTROL EVENTS ───
document.addEventListener('tts:select', () => {
    if (!ttsEnabled) return;
    selecting = true;
    document.body.style.cursor = 'crosshair';
    wrapWordsInMain();
});

document.addEventListener('tts:pause', () => {
    if (!utterance) return;
    if (paused) {
        paused = false;
        readNext();
    } else {
        paused = true;
        window.speechSynthesis.cancel();
    }
});

document.addEventListener('tts:stop', () => stopReading());

// ─── WRAP WORDS ───
function wrapWordsInMain() {
    unwrapWords();

    const main = document.querySelector('.main');
    if (!main) return;

    processNode(main);
    words = Array.from(main.querySelectorAll('.tts-word'));

    words.forEach((word, index) => {
        word.addEventListener('click', e => {
            if (!selecting) return;
            e.stopPropagation();
            selecting = false;
            document.body.style.cursor = '';
            startReadingFrom(index);
        });
        word.style.borderRadius  = '2px';
        word.style.transition    = 'background-color 0.15s';
    });
}

// Wraps each word in a <span> so it can be highlighted individually
function processNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text.trim()) return;

        const fragment = document.createDocumentFragment();
        text.split(/(\s+)/).forEach(part => {
            if (/\S/.test(part)) {
                const span       = document.createElement('span');
                span.className   = 'tts-word';
                span.textContent = part;
                fragment.appendChild(span);
            } else {
                fragment.appendChild(document.createTextNode(part));
            }
        });

        node.parentNode.replaceChild(fragment, node);
        return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(processNode);
    }
}

function unwrapWords() {
    document.querySelectorAll('.tts-word').forEach(span => span.replaceWith(span.textContent));
    words = [];
}

// ─── READ ───
function startReadingFrom(index) {
    paused       = false;
    currentIndex = index;
    window.speechSynthesis.cancel();
    readNext();
}

function readNext() {
    if (paused) return;
    if (currentIndex >= words.length) {
        clearHighlight();
        return;
    }

    const word   = words[currentIndex];
    highlightWord(word);

    utterance       = new SpeechSynthesisUtterance(word.textContent);
    utterance.lang  = 'en-US';
    utterance.rate  = 1.4;

    utterance.onend = () => {
        if (paused) return;
        clearHighlight();
        currentIndex++;
        readNext();
    };

    window.speechSynthesis.speak(utterance);
}

// ─── HIGHLIGHT ───
function highlightWord(word) {
    clearHighlight();
    word.style.backgroundColor = 'var(--color-accent)';
    word.style.color           = '#ffffff';
}

function clearHighlight() {
    words.forEach(w => {
        w.style.backgroundColor = '';
        w.style.color           = '';
    });
}

// ─── STOP ───
function stopReading(unwrap = true) {
    window.speechSynthesis.cancel();
    clearHighlight();
    selecting = false;
    paused    = false;
    utterance = null;
    document.body.style.cursor = '';
    if (unwrap) unwrapWords();
}