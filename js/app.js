/* ========== MAJOGA Motion Studio - App Controller v3.0 (STUDIO PRO) ========== */

let currentLang = 'en';
let currentCategory = 'lower-thirds';
let currentStyle = 'modern';
let activeLayer = null;

(function () {
    'use strict';

    function init() {
        window.appEngine = new AnimationEngine(document.getElementById('animation-stage'));
        window.timeline = timeline; 

        setupNavigation();
        setupResolution();
        setupBackground();
        setupLanguage();
        setupPlayback();
        setupImport();
        setupAIPrompt();
        setupDraggableSystem();
        setupTextTool();
        
        loadCategory('lower-thirds');
    }

    /* ===== NAVIGATION & CATEGORIES ===== */
    function setupNavigation() {
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.id === 'nav-import' || btn.id === 'nav-add-text') return; // Handled separately

                document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const aiPanel = document.getElementById('ai-motion-panel');
                if (btn.dataset.category === 'motion-graphics') {
                    aiPanel.style.display = 'block';
                    loadCategory(btn.dataset.category);
                } else if (btn.dataset.category === 'templates') {
                    aiPanel.style.display = 'none';
                    loadTemplatesTab();
                } else {
                    aiPanel.style.display = 'none';
                    loadCategory(btn.dataset.category);
                }
            });
        });
    }

    function loadCategory(category) {
        currentCategory = category;
        const preset = PRESETS[category];
        if (!preset) return;

        const list = document.getElementById('style-list');
        list.innerHTML = '';
        preset.styles.forEach((s, i) => {
            const btn = document.createElement('button');
            btn.className = 'style-item' + (i === 0 ? ' active' : '');
            btn.dataset.style = s.id;
            // PREVIEW IMAGES LOGIC
            btn.innerHTML = `
                <div class="style-preview" style="background:${s.dot}22; border:1px solid ${s.dot}">
                    <span class="style-dot" style="background:${s.dot}"></span>
                </div>
                <span>${s.label[currentLang]}</span>`;
            
            btn.onclick = () => {
                list.querySelectorAll('.style-item').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentStyle = s.id;
                window.appEngine.clear();
                audioEngine.play('click');
            };
            list.appendChild(btn);
        });
        currentStyle = preset.styles[0].id;
        loadPanel(category);
    }

    /* ===== IMPORT SYSTEM ===== */
    function setupImport() {
        const importBtn = document.getElementById('nav-import');
        const mediaInput = document.getElementById('media-input');

        importBtn.onclick = () => mediaInput.click();

        mediaInput.onchange = (e) => {
            const files = e.target.files;
            for (let file of files) {
                const url = URL.createObjectURL(file);
                addLayer(file.type.startsWith('video') ? 'video' : (file.type.startsWith('audio') ? 'audio' : 'image'), url, file.name);
            }
            audioEngine.play('pop');
        };
    }

    function addLayer(type, src, name) {
        const stage = document.getElementById('animation-stage');
        const layer = document.createElement('div');
        layer.className = 'layer-item active';
        layer.dataset.type = type;
        
        if (type === 'video') {
            layer.innerHTML = `<video src="${src}" autoplay loop muted></video>`;
            layer.style.width = '300px';
        } else if (type === 'image') {
            layer.innerHTML = `<img src="${src}" alt="Imported">`;
            layer.style.width = '200px';
        } else if (type === 'audio') {
            const audio = new Audio(src);
            audio.loop = true;
            layer.style.display = 'none'; // Hidden but active
            window.audioEngine.currentMusic = audio;
            return; // Don't add to stage
        } else if (type === 'text') {
            layer.innerHTML = `<div class="editable-text" contenteditable="true" style="font-family:'Montserrat'; font-weight:700; font-size:32px; color:white;">NOUVEAU TEXTE</div>`;
        }

        stage.appendChild(layer);
        selectLayer(layer);
        
        // Add to Timeline
        addTimelineTrack(name || type, type);
    }

    /* ===== DRAGGABLE SYSTEM ===== */
    function setupDraggableSystem() {
        document.getElementById('animation-stage').addEventListener('mousedown', (e) => {
            const layer = e.target.closest('.layer-item');
            if (layer) {
                selectLayer(layer);
                startDrag(layer, e);
            } else {
                deselectAll();
            }
        });
    }

    function selectLayer(el) {
        deselectAll();
        activeLayer = el;
        el.classList.add('active');
        // Update panel for this specific layer (position, size, font...)
    }

    function deselectAll() {
        document.querySelectorAll('.layer-item').forEach(l => l.classList.remove('active'));
        activeLayer = null;
    }

    function startDrag(el, e) {
        const startX = e.clientX - el.offsetLeft;
        const startY = e.clientY - el.offsetTop;

        function move(e) {
            el.style.left = (e.clientX - startX) + 'px';
            el.style.top = (e.clientY - startY) + 'px';
        }

        function stop() {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseup', stop);
        }

        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', stop);
    }

    /* ===== TEXT TOOL ===== */
    function setupTextTool() {
        document.getElementById('nav-add-text').onclick = () => {
            addLayer('text', null, 'Texte');
            audioEngine.play('pop');
        };
    }

    /* ===== AI PROMPT SYSTEM ===== */
    function setupAIPrompt() {
        const btnVal = document.getElementById('btn-ai-validate');
        const btnMod = document.getElementById('btn-ai-modify');
        const prompt = document.getElementById('ai-prompt');

        btnVal.onclick = () => {
            const text = prompt.value;
            if (!text) return;
            
            // AI Simulation Logic
            processAIPrompt(text);
            btnMod.style.display = 'inline-block';
            audioEngine.play('ding');
        };

        btnMod.onclick = () => {
            // Logic to refine the last generation
            processAIPrompt(prompt.value + " (improved)");
        };
    }

    function processAIPrompt(description) {
        let style = 'motion-text';
        let color = '#F97316';
        
        if (description.toLowerCase().includes('néon') || description.toLowerCase().includes('neon')) style = 'neon';
        if (description.toLowerCase().includes('particule')) style = 'particles';
        if (description.toLowerCase().includes('cinétique') || description.toLowerCase().includes('kinetic')) style = 'kinetic';
        
        if (description.toLowerCase().includes('bleu')) color = '#3B82F6';
        if (description.toLowerCase().includes('rouge')) color = '#FF0000';
        if (description.toLowerCase().includes('vert')) color = '#10B981';

        const config = {
            text: description.substring(0, 30).toUpperCase(),
            color: color,
            font: 'Archivo Black',
            duration: 5
        };
        
        window.appEngine.play('motion-graphics', style, config);
    }

    /* ===== TIMELINE TRACKS ===== */
    function addTimelineTrack(name, type) {
        const tracks = document.getElementById('timeline-tracks');
        const track = document.createElement('div');
        track.className = 'timeline-track';
        track.innerHTML = `
            <div class="track-label">${name.substring(0, 10)}</div>
            <div class="track-content">
                <div class="track-clip timeline-clip" style="width: 100px; background:${getTrackColor(type)}">Clip</div>
            </div>
        `;
        tracks.prepend(track);
    }

    function getTrackColor(type) {
        if (type === 'video') return 'rgba(59,130,246,0.6)';
        if (type === 'image') return 'rgba(16,185,129,0.6)';
        if (type === 'audio') return 'rgba(249,115,22,0.6)';
        return 'rgba(139,92,246,0.6)';
    }

    /* ===== OTHERS (from v2) ===== */
    function loadPanel(category) {
        const preset = PRESETS[category];
        const panel = document.getElementById('panel-content');
        panel.innerHTML = '';
        preset.fields.forEach(field => {
            const group = document.createElement('div');
            group.className = 'form-group';
            group.innerHTML = `<label class="form-label">${field.label[currentLang]}</label>`;
            let input;
            if (field.type === 'textarea') { input = document.createElement('textarea'); input.className = 'form-textarea'; }
            else if (field.type === 'select') { input = document.createElement('select'); input.className = 'form-select'; field.options.forEach(o => input.innerHTML += `<option value="${o}">${o}</option>`); }
            else if (field.type === 'range') { input = document.createElement('input'); input.type = 'range'; input.className = 'form-range'; input.min = field.min; input.max = field.max; input.step = field.step; }
            else if (field.type === 'color') { input = document.createElement('input'); input.type = 'color'; input.className = 'color-input'; }
            else { input = document.createElement('input'); input.type = 'text'; input.className = 'form-input'; }
            input.id = 'field-' + field.id;
            input.value = field.default;
            group.appendChild(input);
            panel.appendChild(group);
        });
    }

    function setupPlayback() {
        document.getElementById('btn-play').onclick = () => {
            const config = {};
            if (PRESETS[currentCategory]) {
                PRESETS[currentCategory].fields.forEach(f => { config[f.id] = document.getElementById('field-' + f.id).value; });
                window.appEngine.play(currentCategory, currentStyle, config);
            }
            if (window.audioEngine.currentMusic) window.audioEngine.currentMusic.play();
        };
        document.getElementById('btn-sound').onclick = (e) => { e.currentTarget.classList.toggle('active', audioEngine.toggle()); };
    }

    function setupLanguage() {
        document.getElementById('lang-toggle').onclick = () => {
            currentLang = currentLang === 'en' ? 'fr' : 'en';
            document.querySelector('.lang-label').textContent = currentLang.toUpperCase();
            loadCategory(currentCategory);
        };
    }

    function setupResolution() {
        document.querySelectorAll('.res-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.res-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('preview-canvas').dataset.ratio = btn.dataset.ratio;
            };
        });
    }

    function setupBackground() {
        document.querySelectorAll('.bg-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('preview-canvas').className = 'preview-canvas ' + btn.dataset.bg + '-bg';
            };
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
