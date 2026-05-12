/* ========== MAJOGA Motion Studio - Help System ========== */

const HELP_CONTENT = {
    en: [
        {
            title: "👋 Welcome!",
            desc: "This tool helps you make cool moving pictures (animations) for your videos. It's like magic for your screen!",
            tip: "Click the big blue PLAY button to see the magic happen!"
        },
        {
            title: "🎬 Lower Thirds",
            desc: "This is a little name tag that pops up at the bottom. It tells people who you are, like a name badge on a shirt.",
            tip: "Use this to show your name and what you do."
        },
        {
            title: "✨ Titles",
            desc: "These are big, beautiful words in the middle of the screen. They tell people what the video is about, like the title of a storybook.",
            tip: "Make them big and colorful so everyone can see!"
        },
        {
            title: "📱 Buttons (CTA)",
            desc: "These are special buttons like 'Like' or 'Subscribe'. They ask people to be your friend and follow your work.",
            tip: "Put these at the end of your video!"
        },
        {
            title: "⏳ Timeline",
            desc: "This is a magic line at the bottom. It shows exactly when things move and when they stop. You can slide the orange pointer to travel in time!",
            tip: "Move the pointer to see different parts of your animation."
        },
        {
            title: "🟢 Green Screen",
            desc: "The big green background is special. In your editing app (like CapCut), you can make the green disappear so only your cool animation stays!",
            tip: "Always use green when you want to put your animation on top of another video."
        },
        {
            title: "⬇️ Export",
            desc: "When you are happy, click 'Export'. It saves your work into a file so you can use it in CapCut forever!",
            tip: "Wait for the progress bar to finish before closing the window."
        }
    ],
    fr: [
        {
            title: "👋 Bienvenue !",
            desc: "Cet outil t'aide à créer de belles images qui bougent (des animations) pour tes vidéos. C'est comme de la magie pour ton écran !",
            tip: "Clique sur le gros bouton bleu LECTURE pour voir la magie opérer !"
        },
        {
            title: "🎬 Bandeaux (Lower Thirds)",
            desc: "C'est comme une petite étiquette avec ton nom qui apparaît en bas. Ça dit aux gens qui tu es, comme un badge sur un t-shirt.",
            tip: "Utilise ça pour montrer ton nom et ce que tu fais."
        },
        {
            title: "✨ Titres",
            desc: "Ce sont de gros mots magnifiques au milieu de l'écran. Ils disent aux gens de quoi parle la vidéo, comme le titre d'un livre.",
            tip: "Fais-les gros et colorés pour que tout le monde les voie !"
        },
        {
            title: "📱 Boutons (CTA)",
            desc: "Ce sont des boutons spéciaux comme 'J'aime' ou 'S'abonner'. Ils demandent aux gens d'être tes amis et de suivre ton travail.",
            tip: "Mets-les à la fin de ta vidéo !"
        },
        {
            title: "⏳ Timeline",
            desc: "C'est une ligne magique en bas. Elle montre exactement quand les choses bougent. Tu peux faire glisser le pointeur orange pour voyager dans le temps !",
            tip: "Déplace le pointeur pour voir différents moments de ton animation."
        },
        {
            title: "🟢 Fond Vert",
            desc: "Le grand fond vert est spécial. Dans ton application de montage (comme CapCut), tu peux faire disparaître le vert pour qu'il ne reste que ton animation !",
            tip: "Utilise toujours le vert pour mettre ton animation par-dessus une autre vidéo."
        },
        {
            title: "⬇️ Exporter",
            desc: "Quand tu es content, clique sur 'Exporter'. Ça enregistre ton travail dans un fichier pour que tu puisses l'utiliser dans CapCut !",
            tip: "Attends que la barre de progression soit finie avant de fermer la fenêtre."
        }
    ]
};

function initHelp() {
    const fab = document.getElementById('help-fab');
    const overlay = document.getElementById('help-modal-overlay');
    const closeBtn = document.getElementById('help-close');
    const body = document.getElementById('help-body');

    fab.addEventListener('click', () => {
        const lang = document.querySelector('.lang-label').textContent.toLowerCase() === 'en' ? 'en' : 'fr';
        renderHelp(lang);
        overlay.classList.add('show');
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('show');
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('show');
    });

    function renderHelp(lang) {
        body.innerHTML = HELP_CONTENT[lang].map(section => `
            <div class="help-section">
                <h3>${section.title}</h3>
                <p>${section.desc}</p>
                <div class="help-tip"><strong>Petit conseil :</strong> ${section.tip}</div>
            </div>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', initHelp);
