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

export function getMatchboxSVG() {
    return `<svg class="floating-matchbox" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <!-- Boîte d'allumettes - partie inférieure (fixe) -->
                <rect x="45" y="130" width="110" height="80" rx="2" fill="#c41e3a" stroke="#8b1428" stroke-width="2"/>
                
                <!-- Étiquette sur la boîte -->
                <rect x="50" y="140" width="100" height="45" fill="#f5deb3" stroke="#d4a574" stroke-width="0.5"/>
                
                <!-- Texte de l'étiquette -->
                <text x="100" y="160" font-size="8" fill="#8b1428" text-anchor="middle" font-weight="bold">Conjuratum</text>
                <text x="100" y="172" font-size="8" fill="#8b1428" text-anchor="middle" font-weight="bold">Trias</text>
                <text x="100" y="184" font-size="7" fill="#8b1428" text-anchor="middle">Innocentum</text>
                
                <!-- Tirets de décoration -->
                <line x1="55" y1="137" x2="145" y2="137" stroke="#8b1428" stroke-width="1" opacity="0.5"/>
                <line x1="55" y1="193" x2="145" y2="193" stroke="#8b1428" stroke-width="1" opacity="0.5"/>
                
                <!-- Boîte d'allumettes - partie coulissante (animée) -->
                <g class="matchbox-slide">
                    <rect x="52" y="85" width="96" height="50" rx="1" fill="#c41e3a" stroke="#8b1428" stroke-width="2"/>
                    
                    <!-- Allumettes visibles à l'intérieur -->
                    <line x1="65" y1="90" x2="65" y2="130" stroke="#f4d03f" stroke-width="2.5" opacity="0.9"/>
                    <line x1="77" y1="90" x2="77" y2="128" stroke="#f4d03f" stroke-width="2.5" opacity="0.85"/>
                    <line x1="89" y1="90" x2="89" y2="130" stroke="#f4d03f" stroke-width="2.5" opacity="0.9"/>
                    <line x1="101" y1="90" x2="101" y2="128" stroke="#f4d03f" stroke-width="2.5" opacity="0.85"/>
                    <line x1="113" y1="90" x2="113" y2="129" stroke="#f4d03f" stroke-width="2.5" opacity="0.9"/>
                    <line x1="125" y1="90" x2="125" y2="127" stroke="#f4d03f" stroke-width="2.5" opacity="0.85"/>
                    
                    <!-- Têtes d'allumettes rouges -->
                    <circle cx="65" cy="88" r="2.5" fill="#dc2626" opacity="0.95"/>
                    <circle cx="77" cy="88" r="2.5" fill="#dc2626" opacity="0.9"/>
                    <circle cx="89" cy="88" r="2.5" fill="#dc2626" opacity="0.95"/>
                    <circle cx="101" cy="88" r="2.5" fill="#dc2626" opacity="0.9"/>
                    <circle cx="113" cy="88" r="2.5" fill="#dc2626" opacity="0.95"/>
                    <circle cx="125" cy="88" r="2.5" fill="#dc2626" opacity="0.9"/>
                </g>
                
                <!-- Ombre portée -->
                <ellipse cx="100" cy="215" rx="60" ry="8" fill="#000" opacity="0.2"/>
            </svg>`;
}

export function getCultistSVG() {
    return `<svg class="floating-cultist" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <!-- Cape flottante (arrière) -->
                <g class="cape-back">
                    <path d="M 60 100 Q 50 150 55 220 Q 100 240 145 220 Q 150 150 140 100" fill="#1a1a2e" stroke="#0f0f1a" stroke-width="1.5" opacity="0.9"/>
                    
                    <!-- Plis de la cape -->
                    <path d="M 75 120 Q 70 160 75 220" fill="none" stroke="#2d2d4a" stroke-width="1" opacity="0.6"/>
                    <path d="M 100 100 Q 95 160 100 220" fill="none" stroke="#2d2d4a" stroke-width="1" opacity="0.6"/>
                    <path d="M 125 120 Q 130 160 125 220" fill="none" stroke="#2d2d4a" stroke-width="1" opacity="0.6"/>
                </g>
                
                <!-- Cape flottante (avant) - avec animation de flottement -->
                <g class="cape-wave">
                    <path d="M 65 110 Q 55 160 60 220 Q 100 235 140 220 Q 145 160 135 110" fill="#0d0d1a" stroke="#1a1a2e" stroke-width="1.5" opacity="0.95"/>
                </g>
                
                <!-- Bordure dorée de la cape -->
                <path class="cape-wave" d="M 60 100 Q 50 150 55 220 Q 100 240 145 220 Q 150 150 140 100" fill="none" stroke="#d4af37" stroke-width="1.5" opacity="0.4"/>
                
                <!-- Corps du cultiste (rectangle sombre) -->
                <rect x="80" y="140" width="40" height="50" fill="#1a1a2e" stroke="#0f0f1a" stroke-width="1"/>
                
                <!-- Capuche - cercle dark -->
                <circle cx="100" cy="120" r="18" fill="#0f0f1a" stroke="#1a1a2e" stroke-width="1.5"/>
                
                <!-- Zone du visage (caché par l'ombre) -->
                <circle cx="100" cy="120" r="15" fill="#000" opacity="0.8"/>
                
                <!-- Yeux mystérieux luisant dans l'ombre -->
                <circle cx="96" cy="118" r="1.5" fill="#a855f7" opacity="0.9"/>
                <circle cx="104" cy="118" r="1.5" fill="#a855f7" opacity="0.9"/>
                
                <!-- Lueur mystérieuse autour des yeux -->
                <circle cx="96" cy="118" r="3.5" fill="#a855f7" opacity="0.2"/>
                <circle cx="104" cy="118" r="3.5" fill="#a855f7" opacity="0.2"/>
                
                <!-- Mains gantées -->
                <circle cx="78" cy="155" r="4" fill="#1a1a2e" stroke="#8b7355" stroke-width="1"/>
                <circle cx="122" cy="155" r="4" fill="#1a1a2e" stroke="#8b7355" stroke-width="1"/>
                
                <!-- Aura mystérieuse autour du cultiste -->
                <circle cx="100" cy="150" r="45" fill="#a855f7" opacity="0.08" filter="url(#auraGlow)"/>
                
                <!-- Particules mystérieuses flottantes -->
                <circle class="mystic-particle" cx="85" cy="130" r="1" fill="#ec489b" opacity="0.6"/>
                <circle class="mystic-particle particle-2" cx="115" cy="145" r="0.8" fill="#a855f7" opacity="0.5"/>
                <circle class="mystic-particle particle-3" cx="90" cy="175" r="0.6" fill="#ec489b" opacity="0.4"/>
                
                <!-- Ombre portée -->
                <ellipse cx="100" cy="195" rx="35" ry="10" fill="#000" opacity="0.25"/>
                
                <!-- Effet de defs pour l'aura -->
                <defs>
                    <filter id="auraGlow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
            </svg>`;
}

export function getBraveDinoSVG() {
    return `<svg class="floating-dino" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <!-- Ombre portée -->
                <ellipse cx="100" cy="230" rx="50" ry="12" fill="#000" opacity="0.2"/>
                
                <!-- Corps du dinosaure -->
                <ellipse cx="100" cy="140" rx="45" ry="38" fill="#4ade80" stroke="#22c55e" stroke-width="2"/>
                
                <!-- Dos arrondi -->
                <path d="M 70 115 Q 60 95 70 70 Q 100 55 130 70 Q 140 95 130 115" fill="#4ade80" stroke="#22c55e" stroke-width="2"/>
                
                <!-- Petites épines dorsales mignons -->
                <circle cx="80" cy="80" r="3" fill="#16a34a"/>
                <circle cx="100" cy="65" r="3.5" fill="#16a34a"/>
                <circle cx="120" cy="78" r="3" fill="#16a34a"/>
                
                <!-- Cou -->
                <rect x="92" y="105" width="16" height="20" rx="8" fill="#4ade80" stroke="#22c55e" stroke-width="1.5"/>
                
                <!-- Tête - cercle kawaii -->
                <circle cx="100" cy="90" r="22" fill="#4ade80" stroke="#22c55e" stroke-width="2"/>
                
                <!-- Museau arrondi -->
                <ellipse cx="115" cy="95" rx="12" ry="10" fill="#5edc7e" stroke="#22c55e" stroke-width="1.5"/>
                
                <!-- Nez mignon -->
                <circle cx="124" cy="95" r="2" fill="#000"/>
                
                <!-- Yeux grands et brillants (kawaii) -->
                <circle cx="96" cy="85" r="5" fill="#fff" stroke="#000" stroke-width="1"/>
                <circle cx="104" cy="85" r="5" fill="#fff" stroke="#000" stroke-width="1"/>
                
                <!-- Pupilles expressifs -->
                <circle cx="96" cy="85" r="2.5" fill="#000"/>
                <circle cx="104" cy="85" r="2.5" fill="#000"/>
                
                <!-- Petit reflet dans les yeux (mignon) -->
                <circle cx="97" cy="83" r="1" fill="#fff"/>
                <circle cx="105" cy="83" r="1" fill="#fff"/>
                
                <!-- Sourcils expressifs -->
                <path d="M 92 80 Q 96 78 100 79" fill="none" stroke="#16a34a" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M 100 79 Q 104 78 108 80" fill="none" stroke="#16a34a" stroke-width="1.5" stroke-linecap="round"/>
                
                <!-- Bouche souriante et courageuse -->
                <path d="M 104 92 Q 110 98 112 94" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round"/>
                
                <!-- Petites dents mignons -->
                <line x1="106" y1="94" x2="106" y2="96" stroke="#000" stroke-width="0.8"/>
                <line x1="109" y1="95" x2="109" y2="97" stroke="#000" stroke-width="0.8"/>
                
                <!-- Pattes avant (petites et mignons) -->
                <rect x="70" y="165" width="8" height="30" rx="4" fill="#4ade80" stroke="#22c55e" stroke-width="1.5"/>
                <rect x="122" y="165" width="8" height="30" rx="4" fill="#4ade80" stroke="#22c55e" stroke-width="1.5"/>
                
                <!-- Petits pieds -->
                <ellipse cx="74" cy="197" rx="6" ry="4" fill="#16a34a" stroke="#22c55e" stroke-width="1"/>
                <ellipse cx="126" cy="197" rx="6" ry="4" fill="#16a34a" stroke="#22c55e" stroke-width="1"/>
                
                <!-- Queue courageuse pointant vers le haut -->
                <g class="dino-tail">
                    <path d="M 55 140 Q 35 120 30 90 Q 28 70 35 60" fill="none" stroke="#4ade80" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
                    <path d="M 55 140 Q 35 120 30 90 Q 28 70 35 60" fill="none" stroke="#22c55e" stroke-width="2" opacity="0.6"/>
                </g>
                
                <!-- Petit cœur de courage près du cœur -->
                <g class="courage-heart" transform="translate(100, 130)">
                    <path d="M 0 -2 L -2 0 L 0 2 L 2 0 Z" fill="#ec489b" opacity="0.8"/>
                </g>
                
                <!-- Aura de courage (légère lueur jaune/vert) -->
                <circle cx="100" cy="140" r="52" fill="#86efac" opacity="0.1"/>
                
                <!-- Lueur d'yeux courageux -->
                <circle cx="96" cy="85" r="6" fill="#87ceeb" opacity="0.3"/>
                <circle cx="104" cy="85" r="6" fill="#87ceeb" opacity="0.3"/>
            </svg>`;
}

export function getBilliardBallSVG() {
    return `<svg class="floating-ball" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="ballGradient" cx="35%" cy="35%">
                        <stop offset="0%" style="stop-color:#ffffff; stop-opacity:0.8"/>
                        <stop offset="50%" style="stop-color:#1a1a1a; stop-opacity:1"/>
                        <stop offset="100%" style="stop-color:#000000; stop-opacity:1"/>
                    </radialGradient>
                    <filter id="ballShadow">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="2"/>
                    </filter>
                </defs>
                
                <!-- Ombre portée sous la bille -->
                <ellipse cx="100" cy="250" rx="40" ry="8" fill="#000" opacity="0.25"/>
                
                <!-- Table de billard (rectangle vert) -->
                <rect x="30" y="180" width="140" height="8" fill="#165d44" stroke="#0f4c35" stroke-width="1" rx="2"/>
                
                <!-- Bille roulante (groupe avec animation) -->
                <g class="rolling-ball">
                    <!-- Corps principal de la bille -->
                    <circle cx="100" cy="120" r="30" fill="url(#ballGradient)" filter="url(#ballShadow)"/>
                    
                    <!-- Bande numérotée (numéro 8) -->
                    <circle cx="100" cy="120" r="26" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.3"/>
                    
                    <!-- Numéro 8 blanc sur bande noire -->
                    <circle cx="100" cy="120" r="12" fill="#000000"/>
                    <text x="100" y="128" font-size="16" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="Arial">8</text>
                    
                    <!-- Reflet brillant principal -->
                    <ellipse cx="85" cy="100" rx="12" ry="8" fill="#ffffff" opacity="0.6"/>
                    
                    <!-- Petit reflet secondaire pour plus de brillance -->
                    <circle cx="92" cy="105" r="4" fill="#ffffff" opacity="0.4"/>
                </g>
                
                <!-- Traces de roulement sous la bille -->
                <g class="rolling-traces" opacity="0.4">
                    <line x1="40" y1="183" x2="90" y2="183" stroke="#999999" stroke-width="1" stroke-dasharray="3,3"/>
                </g>
                
                <!-- Queueue de billard légèrement visible -->
                <g opacity="0.3">
                    <rect x="5" y="150" width="8" height="50" fill="#8b4513" stroke="#654321" stroke-width="1" rx="4"/>
                    <circle cx="9" cy="145" r="5" fill="#e8d4b0" stroke="#d4a574" stroke-width="1"/>
                </g>
            </svg>`;
}

export function getOpeningBookSVG() {
    return `<svg class="floating-book" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="bookSpineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style="stop-color:#8b0000; stop-opacity:1"/>
                        <stop offset="50%" style="stop-color:#a52a2a; stop-opacity:1"/>
                        <stop offset="100%" style="stop-color:#8b0000; stop-opacity:1"/>
                    </linearGradient>
                    <filter id="bookGlow">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="1.5"/>
                    </filter>
                </defs>
                
                <!-- Ombre portée -->
                <ellipse cx="100" cy="250" rx="45" ry="10" fill="#000" opacity="0.2"/>
                
                <!-- Livre fermé/ouvert (groupe avec animation) -->
                <g class="book-container">
                    <!-- Dos du livre (au centre) -->
                    <rect x="95" y="80" width="10" height="140" fill="#6b0000" stroke="#4a0000" stroke-width="1"/>
                    
                    <!-- Page gauche -->
                    <g class="page-left">
                        <path d="M 95 80 L 50 80 L 48 90 L 50 220 L 95 220 Z" fill="#f5f1de" stroke="#8b7355" stroke-width="1.5"/>
                        <!-- Lignes d'écriture mystérieuse -->
                        <line x1="55" y1="100" x2="85" y2="100" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="55" y1="110" x2="85" y2="110" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="55" y1="120" x2="85" y2="120" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="55" y1="140" x2="80" y2="140" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="55" y1="150" x2="85" y2="150" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="55" y1="170" x2="85" y2="170" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="55" y1="180" x2="80" y2="180" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="55" y1="200" x2="85" y2="200" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                    </g>
                    
                    <!-- Page droite -->
                    <g class="page-right">
                        <path d="M 105 80 L 150 80 L 152 90 L 150 220 L 105 220 Z" fill="#f5f1de" stroke="#8b7355" stroke-width="1.5"/>
                        <!-- Lignes d'écriture mystérieuse -->
                        <line x1="115" y1="100" x2="145" y2="100" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="115" y1="110" x2="145" y2="110" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="115" y1="120" x2="145" y2="120" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="115" y1="140" x2="140" y2="140" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="115" y1="150" x2="145" y2="150" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="115" y1="170" x2="145" y2="170" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="115" y1="180" x2="140" y2="180" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                        <line x1="115" y1="200" x2="145" y2="200" stroke="#333" stroke-width="0.5" opacity="0.6"/>
                    </g>
                    
                    <!-- Couverture du livre (étui externe) -->
                    <g class="book-cover">
                        <rect x="48" y="78" width="104" height="144" fill="#8b0000" stroke="#4a0000" stroke-width="2" rx="2"/>
                        <!-- Titre mystérieux -->
                        <text x="100" y="130" font-size="10" font-weight="bold" fill="#d4af37" text-anchor="middle" opacity="0.9">SNARGAVUTZ</text>
                        <!-- Symbole mystique -->
                        <circle cx="100" cy="155" r="8" fill="none" stroke="#d4af37" stroke-width="1" opacity="0.7"/>
                        <line x1="100" y1="147" x2="100" y2="163" stroke="#d4af37" stroke-width="1" opacity="0.7"/>
                        <line x1="92" y1="155" x2="108" y2="155" stroke="#d4af37" stroke-width="1" opacity="0.7"/>
                    </g>
                    
                    <!-- Lueur mystérieuse autour du livre -->
                    <circle cx="100" cy="150" r="62" fill="#9966cc" opacity="0.08" filter="url(#bookGlow)"/>
                </g>
                
                <!-- Particules de magie qui s'échappent -->
                <g class="magic-sparkles" opacity="0.6">
                    <circle cx="60" cy="140" r="2" fill="#9966cc" opacity="0.3">
                        <animate attributeName="cy" from="140" to="80" dur="1.5s" repeatCount="indefinite"/>
                        <animate attributeName="opacity" from="0.6" to="0" dur="1.5s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="140" cy="140" r="2" fill="#9966cc" opacity="0.3">
                        <animate attributeName="cy" from="140" to="80" dur="1.5s" repeatCount="indefinite"/>
                        <animate attributeName="opacity" from="0.6" to="0" dur="1.5s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="80" cy="150" r="1.5" fill="#d4af37" opacity="0.4">
                        <animate attributeName="cy" from="150" to="90" dur="2s" repeatCount="indefinite"/>
                        <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="120" cy="150" r="1.5" fill="#d4af37" opacity="0.4">
                        <animate attributeName="cy" from="150" to="90" dur="2s" repeatCount="indefinite"/>
                        <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite"/>
                    </circle>
                </g>
            </svg>`;
}

export function getRollingCarSVG() {
    return `<svg class="floating-car" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="carPaint" cx="30%" cy="30%">
                        <stop offset="0%" style="stop-color:#ff4444; stop-opacity:1"/>
                        <stop offset="100%" style="stop-color:#cc0000; stop-opacity:1"/>
                    </radialGradient>
                    <filter id="carShadow">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="2"/>
                    </filter>
                </defs>
                
                <!-- Route grise -->
                <rect x="0" y="200" width="200" height="40" fill="#888888" stroke="#666" stroke-width="1"/>
                <!-- Marquage routier pointillé -->
                <line x1="0" y1="220" x2="200" y2="220" stroke="#ffff00" stroke-width="2" stroke-dasharray="10,10"/>
                
                <!-- Ombre portée de la voiture -->
                <ellipse cx="100" cy="215" rx="35" ry="8" fill="#000" opacity="0.2"/>
                
                <!-- Voiture (groupe avec animation) -->
                <g class="car-body">
                    <!-- Chassis de la voiture -->
                    <rect x="40" y="140" width="120" height="35" rx="8" fill="url(#carPaint)" filter="url(#carShadow)" stroke="#8b0000" stroke-width="1.5"/>
                    
                    <!-- Pare-brise avant (fenêtre supérieure) -->
                    <path d="M 60 140 L 90 120 L 100 120 L 90 140 Z" fill="#87ceeb" stroke="#4a7a99" stroke-width="1" opacity="0.7"/>
                    
                    <!-- Pare-brise arrière -->
                    <path d="M 100 120 L 110 120 L 140 140 L 130 140 Z" fill="#87ceeb" stroke="#4a7a99" stroke-width="1" opacity="0.6"/>
                    
                    <!-- Fenêtre latérale -->
                    <ellipse cx="85" cy="135" rx="12" ry="8" fill="#87ceeb" stroke="#4a7a99" stroke-width="0.8" opacity="0.6"/>
                    <ellipse cx="115" cy="135" rx="12" ry="8" fill="#87ceeb" stroke="#4a7a99" stroke-width="0.8" opacity="0.6"/>
                    
                    <!-- Phare avant -->
                    <circle cx="45" cy="145" r="4" fill="#ffff99" stroke="#ffcc00" stroke-width="1" opacity="0.8"/>
                    
                    <!-- Feu arrière -->
                    <circle cx="155" cy="145" r="4" fill="#ff6666" stroke="#cc0000" stroke-width="1" opacity="0.7"/>
                    
                    <!-- Pare-chocs avant -->
                    <rect x="38" y="168" width="10" height="6" fill="#333" stroke="#000" stroke-width="0.5" rx="1"/>
                    
                    <!-- Pare-chocs arrière -->
                    <rect x="152" y="168" width="10" height="6" fill="#333" stroke="#000" stroke-width="0.5" rx="1"/>
                    
                    <!-- Poignée de porte -->
                    <rect x="100" y="142" width="6" height="4" fill="#222" rx="1"/>
                </g>
                
                <!-- Roue gauche (groupe avec animation de rotation) -->
                <g class="wheel-left" transform="translate(70, 185)">
                    <circle cx="0" cy="0" r="12" fill="#333" stroke="#111" stroke-width="1"/>
                    <circle cx="0" cy="0" r="8" fill="#444"/>
                    <!-- Enjoliveur -->
                    <circle cx="0" cy="0" r="6" fill="none" stroke="#888" stroke-width="1"/>
                    <line x1="-6" y1="0" x2="6" y2="0" stroke="#888" stroke-width="0.8"/>
                    <line x1="0" y1="-6" x2="0" y2="6" stroke="#888" stroke-width="0.8"/>
                </g>
                
                <!-- Roue droite (groupe avec animation de rotation) -->
                <g class="wheel-right" transform="translate(130, 185)">
                    <circle cx="0" cy="0" r="12" fill="#333" stroke="#111" stroke-width="1"/>
                    <circle cx="0" cy="0" r="8" fill="#444"/>
                    <!-- Enjoliveur -->
                    <circle cx="0" cy="0" r="6" fill="none" stroke="#888" stroke-width="1"/>
                    <line x1="-6" y1="0" x2="6" y2="0" stroke="#888" stroke-width="0.8"/>
                    <line x1="0" y1="-6" x2="0" y2="6" stroke="#888" stroke-width="0.8"/>
                </g>
                
                <!-- Nuage de poussière/vitesse -->
                <g class="speed-dust" opacity="0.3">
                    <circle cx="30" cy="175" r="4" fill="#999"/>
                    <circle cx="20" cy="180" r="3" fill="#999"/>
                    <circle cx="25" cy="185" r="2.5" fill="#999"/>
                </g>
            </svg>`;
}

export function getDecorationSVG(type) {
    if (type === 'coffee') {
        return getCoffeeSVG();
    } else if (type === 'pipe') {
        return getPipeSVG();
    } else if (type === 'letter') {
        return getLetterSVG();
    } else if (type === 'matchbox') {
        return getMatchboxSVG();
    } else if (type === 'cultist') {
        return getCultistSVG();
    } else if (type === 'brave-dino') {
        return getBraveDinoSVG();
    } else if (type === 'rolling-ball') {
        return getBilliardBallSVG();
    } else if (type === 'opening-book') {
        return getOpeningBookSVG();
    } else if (type === 'rolling-car') {
        return getRollingCarSVG();
    }
    return '';
}
