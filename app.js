import { chapitre1 } from './chapters/chapitre1.js';
import { chapitre2 } from './chapters/chapitre2.js';
import { chapitre3 } from './chapters/chapitre3.js';
import { chapitre4 } from './chapters/chapitre4.js';
import { chapitre5 } from './chapters/chapitre5.js';
import { chapitre6 } from './chapters/chapitre6.js';
import { chapitre7 } from './chapters/chapitre7.js';
import { chapitre8 } from './chapters/chapitre8.js';
import { epilogue } from './chapters/epilogue.js';
import { getDecorationSVG } from './chapters/decorations.js';

const chapters = [chapitre1, chapitre2, chapitre3, chapitre4, chapitre5, chapitre6, chapitre7, chapitre8, epilogue];

let currentChapter = 1;
const totalChapters = chapters.length;

function updateDisplay() {
    const chapter = chapters[currentChapter - 1];
    
    // Mettre à jour le contenu
    document.getElementById('chapterContent').innerHTML = chapter.content;
    document.getElementById('chapterTitle').textContent = chapter.title;
    
    // Mettre à jour la décoration
    const decorationWrapper = document.querySelector('.decoration-wrapper');
    decorationWrapper.innerHTML = getDecorationSVG(chapter.decoration);
    
    // Mettre à jour les boutons de navigation
    document.getElementById('prevBtn').disabled = currentChapter === 1;
    document.getElementById('nextBtn').disabled = currentChapter === totalChapters;
    
    // Scroll en haut du contenu
    document.querySelector('.content-wrapper').scrollTop = 0;
}

function nextChapter() {
    if (currentChapter < totalChapters) {
        currentChapter++;
        updateDisplay();
    }
}

function previousChapter() {
    if (currentChapter > 1) {
        currentChapter--;
        updateDisplay();
    }
}

// Initialiser l'affichage
document.addEventListener('DOMContentLoaded', updateDisplay);

// Navigation au clavier
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextChapter();
    if (e.key === 'ArrowLeft') previousChapter();
});

// Attacher les fonctions au contexte global
window.nextChapter = nextChapter;
window.previousChapter = previousChapter;
