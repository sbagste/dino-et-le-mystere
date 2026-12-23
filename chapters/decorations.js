export function getCoffeeSVG() {
    return `<svg class="floating-coffee" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <!-- Tasse body -->
                <ellipse cx="100" cy="150" rx="50" ry="10" fill="none" stroke="#c084fc" stroke-width="2.5"/>
                <path d="M 50 150 Q 50 180 55 210 Q 55 220 65 220 L 135 220 Q 145 220 145 210 Q 150 180 150 150" fill="none" stroke="#c084fc" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                
                <!-- Anse kawaii -->
                <path d="M 150 170 Q 180 170 185 190 Q 185 210 150 210" fill="none" stroke="#c084fc" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                
                <!-- Petit cœur sur la tasse -->
                <path d="M 100 165 L 103 170 L 100 173 L 97 170 Z" fill="#ec489b" opacity="0.8"/>
                
                <!-- Vapeur flottante 1 -->
                <path class="steam" d="M 70 130 Q 68 110 70 85" fill="none" stroke="#a855f7" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
                
                <!-- Vapeur flottante 2 -->
                <path class="steam steam-2" d="M 100 125 Q 98 100 102 70" fill="none" stroke="#c084fc" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
                
                <!-- Vapeur flottante 3 -->
                <path class="steam steam-3" d="M 130 130 Q 132 110 130 85" fill="none" stroke="#ec489b" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
            </svg>`;
}

export function getPipeSVG() {
    return `<svg class="floating-pipe" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <!-- Tuyau principal -->
                <path d="M 60 150 L 85 150 L 85 180 L 140 180" fill="none" stroke="#8b7355" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                
                <!-- Tuyau courbé supérieur -->
                <path d="M 85 150 Q 100 130 120 130 Q 135 130 140 145" fill="none" stroke="#8b7355" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                
                <!-- Embouchure -->
                <circle cx="60" cy="150" r="6" fill="#8b7355"/>
                <circle cx="60" cy="150" r="4" fill="none" stroke="#6b5344" stroke-width="1.5"/>
                
                <!-- Fissure de sang -->
                <path d="M 100 165 L 105 175 M 102 168 L 110 180" stroke="#dc2626" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
                <path d="M 115 177 L 118 185" stroke="#991b1b" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
                
                <!-- Flammes mystérieuses 1 -->
                <path class="flame" d="M 140 180 Q 142 165 140 150 Q 138 160 140 180" fill="#f97316" opacity="0.4"/>
                
                <!-- Flammes mystérieuses 2 -->
                <path class="flame flame-2" d="M 150 175 Q 155 160 150 140 Q 148 155 150 175" fill="#ea580c" opacity="0.5"/>
                
                <!-- Flammes mystérieuses 3 -->
                <path class="flame flame-3" d="M 130 185 Q 128 165 130 150 Q 132 165 130 185" fill="#fb923c" opacity="0.3"/>
                
                <!-- Effet de crachat/braise -->
                <circle cx="135" cy="145" r="2" fill="#f97316" opacity="0.6"/>
                <circle cx="145" cy="175" r="1.5" fill="#ea580c" opacity="0.5"/>
            </svg>`;
}

export function getLetterSVG() {
    return `<svg class="floating-letter" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <!-- Enveloppe (arrière) -->
                <rect x="30" y="140" width="140" height="90" rx="2" fill="#f5e6d3" stroke="#c4a780" stroke-width="2"/>
                
                <!-- Rabat de l'enveloppe -->
                <path d="M 30 140 L 100 90 L 170 140" fill="none" stroke="#c4a780" stroke-width="2" stroke-linejoin="round"/>
                
                <!-- Ligne centrale du rabat -->
                <line x1="30" y1="140" x2="170" y2="140" stroke="#d4b896" stroke-width="1" opacity="0.6"/>
                
                <!-- Sceau/cachet rouge -->
                <circle cx="150" cy="155" r="8" fill="#dc2626" opacity="0.8"/>
                <circle cx="150" cy="155" r="6" fill="none" stroke="#991b1b" stroke-width="1"/>
                <text x="150" y="159" font-size="10" fill="#fff" text-anchor="middle" font-weight="bold">S</text>
                
                <!-- Lettre qui sort (en haut) -->
                <g class="letter-pop">
                    <rect x="40" y="60" width="120" height="85" rx="1" fill="#f0ebe0" stroke="#a39275" stroke-width="1.5"/>
                    
                    <!-- Lignes d'écriture -->
                    <line x1="50" y1="75" x2="150" y2="75" stroke="#4b3621" stroke-width="0.8" opacity="0.6"/>
                    <line x1="50" y1="85" x2="140" y2="85" stroke="#4b3621" stroke-width="0.8" opacity="0.6"/>
                    <line x1="50" y1="95" x2="145" y2="95" stroke="#4b3621" stroke-width="0.8" opacity="0.6"/>
                    <line x1="50" y1="105" x2="130" y2="105" stroke="#4b3621" stroke-width="0.8" opacity="0.6"/>
                    <line x1="50" y1="115" x2="135" y2="115" stroke="#4b3621" stroke-width="0.8" opacity="0.6"/>
                    <line x1="50" y1="125" x2="140" y2="125" stroke="#4b3621" stroke-width="0.8" opacity="0.6"/>
                    
                    <!-- En-tête mystérieux -->
                    <text x="100" y="70" font-size="8" fill="#8b6f47" text-anchor="middle" font-weight="bold" opacity="0.7">J.-P. Juraski</text>
                </g>
                
                <!-- Ombre portée pour le relief -->
                <ellipse cx="100" cy="230" rx="70" ry="8" fill="#000" opacity="0.15"/>
            </svg>`;
}

export function getDecorationSVG(type) {
    if (type === 'coffee') {
        return getCoffeeSVG();
    } else if (type === 'pipe') {
        return getPipeSVG();
    } else if (type === 'letter') {
        return getLetterSVG();
    }
    return '';
}
