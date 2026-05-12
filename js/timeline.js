/* ========== MAJOGA Motion Studio - Timeline System ========== */

class Timeline {
    constructor() {
        this.container = document.getElementById('timeline-track-area');
        this.playhead = document.getElementById('timeline-playhead');
        this.timeDisplay = document.getElementById('timeline-time');
        this.duration = 3; // Default
        this.currentTime = 0;
        this.isDragging = false;
        
        this.init();
    }

    init() {
        this.container.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.updatePlayhead(e);
        });

        window.addEventListener('mousemove', (e) => {
            if (this.isDragging) this.updatePlayhead(e);
        });

        window.addEventListener('mouseup', () => {
            this.isDragging = false;
        });

        this.updateRuler();
    }

    updateDuration(seconds) {
        this.duration = seconds;
        this.updateRuler();
        this.updateTimeDisplay();
    }

    updatePlayhead(e) {
        const rect = this.container.getBoundingClientRect();
        let x = e.clientX - rect.left - 60; // Offset for track label
        const width = rect.width - 60;
        
        x = Math.max(0, Math.min(x, width));
        this.currentTime = (x / width) * this.duration;
        
        this.playhead.style.left = (x + 60) + 'px';
        this.updateTimeDisplay();
        
        // Broadcast time update to engine
        if (window.appEngine) window.appEngine.seek(this.currentTime);
    }

    updateTimeDisplay() {
        this.timeDisplay.textContent = `${this.currentTime.toFixed(2)}s / ${this.duration.toFixed(2)}s`;
    }

    updateRuler() {
        const ruler = document.getElementById('timeline-ruler');
        ruler.innerHTML = '';
        const rect = this.container.getBoundingClientRect();
        const width = rect.width - 60;

        for (let i = 0; i <= this.duration; i++) {
            const mark = document.createElement('div');
            mark.className = 'ruler-mark';
            mark.style.left = (60 + (i / this.duration) * width) + 'px';
            mark.innerHTML = `<span>${i}s</span>`;
            ruler.appendChild(mark);
        }
    }

    addKeyframe() {
        const track = document.getElementById('track-main');
        const marker = document.createElement('div');
        marker.className = 'keyframe-marker';
        const rect = this.container.getBoundingClientRect();
        const width = rect.width - 60;
        const x = (this.currentTime / this.duration) * width;
        
        marker.style.left = x + 'px';
        track.appendChild(marker);
        
        audioEngine.play('click');
    }
}

const timeline = new Timeline();

document.getElementById('btn-add-keyframe').addEventListener('click', () => {
    timeline.addKeyframe();
});
