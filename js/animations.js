/* ========== MAJOGA Motion Studio - Updated Animation Engine ========== */

class AnimationEngine {
    constructor(stage) {
        this.stage = stage;
        this.currentAnimation = null;
        this.isPlaying = false;
        this.isLooping = false;
        this.loopTimer = null;
        this.motionTextEngine = new MotionTextEngine(stage);
    }

    clear() {
        this.stop();
        this.stage.innerHTML = '';
        this.isPlaying = false;
    }

    stop() {
        if (this.loopTimer) { clearTimeout(this.loopTimer); this.loopTimer = null; }
    }

    play(category, style, config) {
        this.clear();
        this.currentAnimation = { category, style, config };
        this.isPlaying = true;
        
        // Update timeline duration
        if (window.timeline) window.timeline.updateDuration(config.duration || 3);

        if (category === 'motion-graphics') {
            this.motionTextEngine.generate(style, config);
        } else {
            this.buildAnimation(category, style, config);
        }
    }

    replay() {
        if (this.currentAnimation) {
            const { category, style, config } = this.currentAnimation;
            this.play(category, style, config);
        }
    }

    buildAnimation(category, style, config) {
        const builders = {
            'lower-thirds': this.buildLowerThird,
            'titles': this.buildTitle,
            'cta': this.buildCTA,
            'counters': this.buildCounter,
            'intros': this.buildIntro,
            'callouts': this.buildCallout
        };
        const builder = builders[category];
        if (builder) {
            builder.call(this, style, config);
            audioEngine.play('swoosh');
        }
    }

    // (Les méthodes buildLowerThird, buildTitle, etc. restent identiques à la v1, mais avec support des polices v2)
    buildLowerThird(style, c) {
        const el = document.createElement('div');
        el.className = `lt-${style}`;
        if (style === 'modern') {
            el.innerHTML = `
                <div class="lt-line" style="background:linear-gradient(90deg,${c.color},transparent)"></div>
                <div class="lt-name" style="font-family:'${c.font}'">${c.name}</div>
                <div class="lt-title" style="font-family:'${c.font}'">${c.title}</div>`;
        } else if (style === 'bold') {
            el.innerHTML = `
                <div class="lt-name" style="font-family:'${c.font}'; color:${c.color}">${c.name}</div>
                <div class="lt-title" style="font-family:'${c.font}'; background:${c.color}">${c.title}</div>`;
        }
        // ... (autres styles simplifiés pour la démo)
        this.stage.appendChild(el);
        requestAnimationFrame(() => el.classList.add('animate'));
        this.scheduleLoop(c.duration);
    }

    buildTitle(style, c) {
        const el = document.createElement('div');
        el.className = `title-${style}`;
        el.innerHTML = `<div class="title-text" style="font-family:'${c.font}'; font-size:${c.size}px; color:${c.color}">${c.text}</div>`;
        this.stage.appendChild(el);
        requestAnimationFrame(() => el.classList.add('animate'));
        this.scheduleLoop(c.duration);
    }

    scheduleLoop(duration) {
        if (this.isLooping && this.currentAnimation) {
            this.loopTimer = setTimeout(() => this.replay(), (duration * 1000) + 500);
        }
    }

    toggleLoop() {
        this.isLooping = !this.isLooping;
        return this.isLooping;
    }

    seek(time) {
        // Optionnel : permettrait de caler l'animation sur une frame précise
    }
}
