/* ========== MAJOGA Motion Studio - Templates System ========== */

const TEMPLATES = [
    {
        id: 'yt-intro',
        name: { en: 'YouTube Pro Intro', fr: 'Intro YouTube Pro' },
        desc: { en: 'Clean logo reveal for high-end channels', fr: 'Révélation de logo propre' },
        category: 'intros',
        style: 'logo',
        config: { text: 'MAJOGA', subtitle: 'CREATIVE STUDIO', color: '#F97316', duration: 4 },
        tags: ['YouTube', 'Branding']
    },
    {
        id: 'tt-viral',
        name: { en: 'TikTok Viral Title', fr: 'Titre Viral TikTok' },
        desc: { en: 'Bold text with energetic motion', fr: 'Texte gras avec mouvement' },
        category: 'lower-thirds',
        style: 'bold',
        config: { name: 'TOP 5 EDITS', title: 'WATCH UNTIL THE END', color: '#F97316', duration: 2 },
        tags: ['TikTok', 'Impact']
    },
    {
        id: 'edu-check',
        name: { en: 'Training Checklist', fr: 'Liste Formation' },
        desc: { en: 'Animated steps for educational videos', fr: 'Étapes animées pour formation' },
        category: 'counters',
        style: 'checklist',
        config: { items: 'Planning, Recording, Editing, Exporting', color: '#3B82F6', duration: 5 },
        tags: ['Education', 'Learning']
    },
    {
        id: 'motion-text-pro',
        name: { en: 'Pro Motion Text', fr: 'Texte Motion Pro' },
        desc: { en: 'Advanced typography animation', fr: 'Animation typographique avancée' },
        category: 'motion-graphics',
        style: 'motion-text',
        config: { text: 'MAJOGA MOTION STUDIO v2.0', color: '#F97316', font: 'Archivo Black', duration: 4 },
        tags: ['Professional', 'Motion']
    }
];

function loadTemplates() {
    const list = document.getElementById('style-list');
    if (!list) return;

    list.innerHTML = `<div class="templates-grid">
        ${TEMPLATES.map(t => `
            <div class="template-card" onclick="applyTemplate('${t.id}')">
                <div class="template-name">${t.name[currentLang || 'en']}</div>
                <div class="template-desc">${t.desc[currentLang || 'en']}</div>
                <div class="template-tags">
                    ${t.tags.map(tag => `<span class="template-tag">${tag}</span>`).join('')}
                </div>
            </div>
        `).join('')}
    </div>`;
}

function applyTemplate(id) {
    const t = TEMPLATES.find(x => x.id === id);
    if (!t) return;

    // 1. Select Category
    const navItem = document.querySelector(`.nav-item[data-category="${t.category}"]`);
    if (navItem) navItem.click();

    // 2. Select Style
    setTimeout(() => {
        const styleItem = document.querySelector(`.style-item[data-style="${t.style}"]`);
        if (styleItem) styleItem.click();

        // 3. Fill Fields
        Object.keys(t.config).forEach(key => {
            const el = document.getElementById('field-' + key);
            if (el) {
                el.value = t.config[key];
                // Trigger input event for ranges/previews
                el.dispatchEvent(new Event('input'));
            }
        });

        // 4. Play
        document.getElementById('btn-play').click();
        audioEngine.play('ding');
    }, 100);
}
