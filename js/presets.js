/* ========== MAJOGA Motion Studio - Presets & i18n v2.0 ========== */

const FONTS = [
    'Montserrat', 'Poppins', 'Bebas Neue', 'Inter', 'Oswald', 
    'Playfair Display', 'Raleway', 'Roboto', 'Outfit', 'Space Grotesk', 
    'Permanent Marker', 'Russo One', 'Orbitron', 'Archivo Black', 'Dancing Script'
];

const PRESETS = {
    'lower-thirds': {
        label: { en: 'Lower Thirds', fr: 'Bandeaux' },
        styles: [
            { id: 'modern',  label: { en: 'Modern', fr: 'Moderne' }, dot: '#F97316' },
            { id: 'glass',   label: { en: 'Glass', fr: 'Verre' }, dot: '#3B82F6' },
            { id: 'minimal', label: { en: 'Minimal', fr: 'Minimal' }, dot: '#9CA3AF' },
            { id: 'bold',    label: { en: 'Bold / TikTok', fr: 'Gras / TikTok' }, dot: '#F97316' }
        ],
        fields: [
            { id: 'name', type: 'text', label: { en: 'Name', fr: 'Nom' }, default: 'Marcel KPANOU' },
            { id: 'title', type: 'text', label: { en: 'Title / Role', fr: 'Titre / Rôle' }, default: 'Video Editor & Motion Designer' },
            { id: 'color', type: 'color', label: { en: 'Accent Color', fr: 'Couleur accent' }, default: '#F97316' },
            { id: 'font', type: 'select', label: { en: 'Font', fr: 'Police' }, options: FONTS, default: 'Montserrat' },
            { id: 'duration', type: 'range', label: { en: 'Duration (s)', fr: 'Durée (s)' }, min: 0.5, max: 10, step: 0.1, default: 3 }
        ]
    },
    'titles': {
        label: { en: 'Titles', fr: 'Titres' },
        styles: [
            { id: 'typewriter', label: { en: 'Typewriter', fr: 'Machine à écrire' }, dot: '#F97316' },
            { id: 'glitch',    label: { en: 'Glitch', fr: 'Glitch' }, dot: '#ff0040' },
            { id: 'reveal',    label: { en: 'Reveal', fr: 'Révélation' }, dot: '#3B82F6' },
            { id: 'bounce',    label: { en: 'Bounce', fr: 'Rebond' }, dot: '#10B981' },
            { id: 'cinematic', label: { en: 'Cinematic', fr: 'Cinématique' }, dot: '#9CA3AF' }
        ],
        fields: [
            { id: 'text', type: 'text', label: { en: 'Title Text', fr: 'Texte du titre' }, default: 'MAJOGA STUDIO' },
            { id: 'color', type: 'color', label: { en: 'Text Color', fr: 'Couleur texte' }, default: '#FFFFFF' },
            { id: 'font', type: 'select', label: { en: 'Font', fr: 'Police' }, options: FONTS, default: 'Bebas Neue' },
            { id: 'size', type: 'range', label: { en: 'Size', fr: 'Taille' }, min: 20, max: 150, step: 2, default: 72 },
            { id: 'duration', type: 'range', label: { en: 'Duration (s)', fr: 'Durée (s)' }, min: 0.5, max: 10, step: 0.1, default: 3 }
        ]
    },
    'motion-graphics': {
        label: { en: 'Motion Graphics', fr: 'Animation Graphique' },
        styles: [
            { id: 'motion-text', label: { en: 'Text in Motion', fr: 'Texte en Motion' }, dot: '#F97316' },
            { id: 'kinetic', label: { en: 'Kinetic Type', fr: 'Typo Kinétique' }, dot: '#3B82F6' },
            { id: 'neon', label: { en: 'Neon Glow', fr: 'Éclat Néon' }, dot: '#ff00ff' },
            { id: 'particles', label: { en: 'Particles', fr: 'Particules' }, dot: '#ffffff' }
        ],
        fields: [
            { id: 'text', type: 'textarea', label: { en: 'Your Text', fr: 'Votre Texte' }, default: 'TRANSFORM YOUR VIDEOS' },
            { id: 'color', type: 'color', label: { en: 'Primary Color', fr: 'Couleur' }, default: '#F97316' },
            { id: 'font', type: 'select', label: { en: 'Font', fr: 'Police' }, options: FONTS, default: 'Archivo Black' },
            { id: 'speed', type: 'range', label: { en: 'Animation Speed', fr: 'Vitesse' }, min: 0.1, max: 3, step: 0.1, default: 1 },
            { id: 'duration', type: 'range', label: { en: 'Duration (s)', fr: 'Durée (s)' }, min: 1, max: 20, step: 1, default: 5 }
        ]
    }
    // (D'autres catégories seront ajoutées ou conservées ici lors de l'intégration finale)
};

const I18N = {
    en: {
        'nav.lowerThirds': 'Lower Thirds',
        'nav.titles': 'Titles',
        'nav.cta': 'Call To Action',
        'nav.counters': 'Counters',
        'nav.intros': 'Intros & Outros',
        'nav.callouts': 'Callouts',
        'nav.motionGraphics': 'Motion Graphics',
        'nav.templates': 'Templates',
        'sidebar.animations': 'ANIMATIONS',
        'sidebar.tools': 'TOOLS',
        'sidebar.styles': 'Styles',
        'panel.customize': 'Customize',
        'btn.export': 'Export',
        'help.title': '📖 How to use MAJOGA MOTION STUDIO',
        'timeline.title': 'Timeline',
        'timeline.keyframe': 'Keyframe',
        'timeline.mask': 'Mask',
        'export.title': '⬇ Export Animation',
        'export.format': 'Format',
        'export.fps': 'Frame Rate',
        'export.start': '🎬 Start Export'
    },
    fr: {
        'nav.lowerThirds': 'Bandeaux',
        'nav.titles': 'Titres',
        'nav.cta': 'Appel à l\'action',
        'nav.counters': 'Compteurs',
        'nav.intros': 'Intros & Outros',
        'nav.callouts': 'Annotations',
        'nav.motionGraphics': 'Animation Graphique',
        'nav.templates': 'Modèles',
        'sidebar.animations': 'ANIMATIONS',
        'sidebar.tools': 'OUTILS',
        'sidebar.styles': 'Styles',
        'panel.customize': 'Personnaliser',
        'btn.export': 'Exporter',
        'help.title': '📖 Comment utiliser MAJOGA MOTION STUDIO',
        'timeline.title': 'Timeline',
        'timeline.keyframe': 'Image-clé',
        'timeline.mask': 'Masque',
        'export.title': '⬇ Exporter l\'animation',
        'export.format': 'Format',
        'export.fps': 'Images par seconde',
        'export.start': '🎬 Lancer l\'export'
    }
};
