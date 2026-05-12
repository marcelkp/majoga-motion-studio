/* ========== MAJOGA Motion Studio - Advanced Export Engine ========== */

class ExportEngine {
    constructor() {
        this.init();
    }

    init() {
        const btn = document.getElementById('btn-export');
        const modal = document.getElementById('export-modal-overlay');
        const close = document.getElementById('export-close');
        const startBtn = document.getElementById('export-start-btn');

        btn.onclick = () => modal.classList.add('show');
        close.onclick = () => modal.classList.remove('show');
        
        startBtn.onclick = () => this.startExport();
    }

    async startExport() {
        const canvas = document.getElementById('preview-canvas');
        const format = document.getElementById('export-format').value;
        const fps = parseInt(document.getElementById('export-fps').value);
        const startBtn = document.getElementById('export-start-btn');
        const progress = document.getElementById('export-progress');
        const fill = document.getElementById('export-progress-fill');
        
        startBtn.disabled = true;
        progress.style.display = 'block';

        // Capture Stream
        const stream = canvas.captureStream(fps);
        const recorder = new MediaRecorder(stream, {
            mimeType: 'video/webm;codecs=vp9',
            videoBitsPerSecond: 8000000 // 8Mbps Pro
        });

        const chunks = [];
        recorder.ondataavailable = e => chunks.push(e.data);
        recorder.onstop = () => {
            this.saveVideo(chunks, format);
            startBtn.disabled = false;
            progress.style.display = 'none';
        };

        // Start animation & record
        if (window.appEngine) window.appEngine.replay();
        recorder.start();

        const duration = 5000; // 5s default for motion graphics
        
        let startTime = Date.now();
        const timer = setInterval(() => {
            let elapsed = Date.now() - startTime;
            fill.style.width = Math.min(100, (elapsed / duration) * 100) + '%';
            if (elapsed >= duration) {
                clearInterval(timer);
                recorder.stop();
                document.getElementById('export-modal-overlay').classList.remove('show');
                audioEngine.play('ding');
            }
        }, 100);
    }

    saveVideo(chunks, format) {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        // Even if recorded as webm, many editors accept .mp4 extension if codecs are standard
        a.download = `MAJOGA_STUDIO_${Date.now()}.${format}`; 
        a.click();
        URL.revokeObjectURL(url);
    }
}

const exportEngine = new ExportEngine();
