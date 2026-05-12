/* ========== MAJOGA Motion Studio - Motion Text Engine ========== */

class MotionTextEngine {
    constructor(stage) {
        this.stage = stage;
    }

    generate(style, config) {
        this.stage.innerHTML = '';
        const container = document.createElement('div');
        container.className = `mt-container mt-${style}`;
        
        switch (style) {
            case 'motion-text':
                this.renderMotionText(container, config);
                break;
            case 'kinetic':
                this.renderKinetic(container, config);
                break;
            case 'neon':
                this.renderNeon(container, config);
                break;
            case 'particles':
                this.renderParticles(container, config);
                break;
        }

        this.stage.appendChild(container);
        requestAnimationFrame(() => container.classList.add('animate'));
        
        // Play sound automatically for professional feel
        audioEngine.play('whoosh');
    }

    renderMotionText(el, c) {
        const words = c.text.split(' ');
        el.innerHTML = words.map((word, i) => 
            `<span class="mt-word" style="font-family:'${c.font}'; color:${c.color}; animation-delay: ${i * 0.1}s">${word}</span>`
        ).join(' ');
    }

    renderKinetic(el, c) {
        const words = c.text.split(' ');
        el.innerHTML = words.map((word, i) => 
            `<div class="mt-kinetic-word" style="font-family:'${c.font}'; background:${c.color}; animation-delay: ${i * 0.2}s">${word}</div>`
        ).join('');
    }

    renderNeon(el, c) {
        el.innerHTML = `<div class="mt-neon-text" style="font-family:'${c.font}'; color: white; text-shadow: 0 0 10px ${c.color}, 0 0 20px ${c.color}">${c.text}</div>`;
    }

    renderParticles(el, c) {
        el.innerHTML = `<div class="mt-particle-text" style="font-family:'${c.font}'; color: ${c.color}">${c.text}</div>`;
        // Particle background effect
        for(let i=0; i<20; i++) {
            const p = document.createElement('div');
            p.className = 'mt-particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = Math.random() * 100 + '%';
            p.style.backgroundColor = c.color;
            p.style.animationDelay = Math.random() * 2 + 's';
            el.appendChild(p);
        }
    }
}
