// Liste separate per obblighi e verità - OLIMPIADI GOLIARDICHE 🔥
const obblighi = [
    "🎩 Chiedi a uno sconosciuto di farti insegnare un passo di ballo e fallo insieme in mezzo alla piazza",
    "📸 Fatti fare una foto con qualcuno che è in piazza (non al bar)",
    "📣 Fai un discorso motivazionale in stile allenatore prima di una finale… a un gruppo di turisti",
    "✋ Gioca a bim bum bam con uno sconosciuto",
    "🎤 Racconta una barzelletta al tavolo affianco e riprenditi in video",
    "💋 Simula una scena di film romantico con un amico (musica inclusa… cantata da voi)",
    "😘 Dai un bacino a chi vuoi tu, dove vuoi tu (ma non a un compagno di squadra!)",
    "📲 Pubblica sui social una storia imbarazzante e tagga le Olimpiadi Goliardiche",
    "💘 Fai una dichiarazione d'amore esagerata a un oggetto inanimato",
    "💃 Balla senza musica come se fossi in discoteca",
    "👜 Scambia un capo d'abbigliamento con qualcuno per 5 minuti (solo se consenziente)",
    "🥶 Tieni in mano un bicchiere di ghiaccio fino a quando non si scioglie",
    "🔄 Vai in bagno e ritorna al tavolo con i vestiti al contrario",
    "🚶‍♂️ Cammina per 10 passi come se fossi in una sfilata di moda",
    "Canta una canzone a squarciagola per 30 secondi",
    "Fai 10 flessioni",
    "Imita un animale per 1 minuto",
    "Balla per 30 secondi senza musica",
    "Parla con accento straniero per 2 minuti",
    "Fai il verso di 5 animali diversi"
];

const verita = [
    "🌌 Sesso in spiaggia romantico sotto le stelle o occasionale in aereo?",
    "👀 Preferiresti essere beccato dai tuoi genitori o beccare loro?",
    "💔 Preferiresti essere scoperto a tradire o scoprire di essere tradito?",
    "🔊 Far partire per errore un video hot a volume massimo o mandare un vocale sexy alla chat di famiglia?",
    "😳 Preferiresti essere sorpreso mentre ti masturbi dal tuo migliore amico o da un genitore?",
    "😅 Racconta la tua esperienza più imbarazzante durante un appuntamento",
    "🏃‍♂️ Qual è la scusa peggiore che hai mai usato per evitare un'uscita",
    "🧠 Qual è la bugia più assurda che hai detto?",
    "📱 Hai mai spiato il telefono di qualcuno? Chi e perché?",
    "💥 Qual è stata la figuraccia più grande che hai fatto davanti a una persona che ti piaceva?",
    "🎯 Se dovessi tatuarti subito una frase assurda, cosa scriveresti?",
    "🍑 Qual è il messaggio più 'spinto' che hai mai inviato?",
    "🚫 Con chi della tua vita attuale non passeresti mai una vacanza, e perché?",
    "📍 Hai mai detto di essere da un'altra parte per coprire quello che stavi facendo?",
    "🍷 Hai mai fatto qualcosa di cui ti sei pentito solo la mattina dopo?",
    "Qual è la cosa più imbarazzante che hai mai fatto?",
    "Chi è stata la tua prima cotta?",
    "Qual è il tuo segreto più grande?",
    "Hai mai mentito ai tuoi genitori? Su cosa?",
    "Qual è la cosa più stupida che hai fatto per amore?"
];

// Elementi del DOM
const welcomeScreen = document.getElementById('welcome-screen');
const gameScreen = document.getElementById('game-screen');
const blockedScreen = document.getElementById('blocked-screen');
const startBtn = document.getElementById('start-btn');
const penaltiesList = document.getElementById('penalties-list');
const completedCount = document.getElementById('completed-count');
const finishBtn = document.getElementById('finish-btn');

// Chiavi per localStorage
const USED_APP_KEY = 'obbligo_verita_used';

// Variabile globale per tracciare le sfide completate
let completedChallenges = 0;

// Funzione per controllare se l'app è già stata utilizzata
function checkIfUsed() {
    return localStorage.getItem(USED_APP_KEY) === 'true';
}

// Funzione per marcare l'app come utilizzata
function markAsUsed() {
    localStorage.setItem(USED_APP_KEY, 'true');
}

// Funzione per estrarre 2 obblighi, 2 verità e 1 random
function extractRandomPenalties() {
    const selectedPenalties = [];
    
    // Estrai 2 obblighi casuali
    const shuffledObblighi = [...obblighi].sort(() => 0.5 - Math.random());
    selectedPenalties.push(
        { type: 'obbligo', text: shuffledObblighi[0] },
        { type: 'obbligo', text: shuffledObblighi[1] }
    );
    
    // Estrai 2 verità casuali
    const shuffledVerita = [...verita].sort(() => 0.5 - Math.random());
    selectedPenalties.push(
        { type: 'verita', text: shuffledVerita[0] },
        { type: 'verita', text: shuffledVerita[1] }
    );
    
    // Estrai 1 random (da entrambe le liste)
    const allPenalties = [
        ...obblighi.map(text => ({ type: 'obbligo', text })),
        ...verita.map(text => ({ type: 'verita', text }))
    ];
    const shuffledAll = [...allPenalties].sort(() => 0.5 - Math.random());
    selectedPenalties.push({ type: 'random', text: shuffledAll[0].text, originalType: shuffledAll[0].type });
    
    // Mescola l'ordine finale
    return selectedPenalties.sort(() => 0.5 - Math.random());
}

// Funzione per mostrare le penitenze
function displayPenalties(selectedPenalties) {
    penaltiesList.innerHTML = '';
    
    selectedPenalties.forEach((penalty, index) => {
        const penaltyElement = document.createElement('div');
        penaltyElement.className = 'penalty-item';
        
        let typeLabel = '';
        let typeClass = '';
        
        if (penalty.type === 'obbligo') {
            typeLabel = '⚔️ SFIDA DI ARES';
            typeClass = 'obbligo';
        } else if (penalty.type === 'verita') {
            typeLabel = '🔱 SAGGEZZA DI ATENA';
            typeClass = 'verita';
        } else if (penalty.type === 'random') {
            typeLabel = '⚡ VOLERE DI ZEUS';
            typeClass = 'random';
        }
        
        penaltyElement.innerHTML = `
            <div class="penalty-header">
                <span class="penalty-number">${index + 1}.</span>
                <span class="penalty-type ${typeClass}">${typeLabel}</span>
            </div>
            <div class="penalty-text">${penalty.text}</div>
            <div class="penalty-checkbox">
                <label class="checkbox-container">
                    <input type="checkbox" class="challenge-checkbox" data-index="${index}">
                    <span class="checkmark">✅ Completata</span>
                </label>
            </div>
        `;
        penaltiesList.appendChild(penaltyElement);
    });
    
    // Aggiungi event listeners per le checkbox
    document.querySelectorAll('.challenge-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', updateCompletedCount);
    });
}

// Funzione per aggiornare il contatore delle sfide completate
function updateCompletedCount() {
    completedChallenges = document.querySelectorAll('.challenge-checkbox:checked').length;
    completedCount.textContent = completedChallenges;
    
    // Abilita il pulsante se almeno 2 sfide sono completate
    if (completedChallenges >= 2) {
        finishBtn.disabled = false;
        finishBtn.textContent = '🏆 Ricevi la Benedizione (Invia Sigillo su Telegram)';
        finishBtn.classList.add('enabled');
    } else {
        finishBtn.disabled = true;
        finishBtn.textContent = `🏛️ Completa almeno 2 prove divine (${completedChallenges}/2)`;
        finishBtn.classList.remove('enabled');
    }
}

// Funzione per completare il gioco
function finishGame() {
    if (completedChallenges >= 2) {
        // Mostra messaggio di successo
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <div class="laurel-crown">🏆</div>
            <h3>⚡ BENEDIZIONE DIVINA RICEVUTA! ⚡</h3>
            <p><strong>🏛️ Hai superato ${completedChallenges} prove divine! 🏛️</strong></p>
            <p>📹 <strong>Ora invia il sigillo video su Telegram</strong></p>
            <p><em>Gli dèi dell'Olimpo ti riconoscono come degno campione!</em></p>
            <p>🚫 Il tempio si chiuderà tra pochi secondi...</p>
            <div class="divine-particles">✨ ⭐ ✨ ⭐ ✨</div>
        `;
        
        // Sostituisci il contenuto della sezione completion
        const completionSection = document.querySelector('.completion-section');
        completionSection.innerHTML = '';
        completionSection.appendChild(successMessage);
        
        // Dopo 5 secondi, marca come usato e blocca l'app
        setTimeout(() => {
            markAsUsed();
            showScreen(blockedScreen);
        }, 5000);
    }
}

// Funzione per cambiare schermata
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

// Funzione principale del gioco
function startGame() {
    // Estrai 5 penitenze casuali
    const selectedPenalties = extractRandomPenalties();
    
    // Mostra le penitenze
    displayPenalties(selectedPenalties);
    
    // Marca l'app come utilizzata
    markAsUsed();
    
    // Cambia alla schermata del gioco
    showScreen(gameScreen);
}

// Inizializzazione dell'app
function initApp() {
    if (checkIfUsed()) {
        showScreen(blockedScreen);
    } else {
        showScreen(welcomeScreen);
    }
}

// Event listeners
startBtn.addEventListener('click', startGame);
finishBtn.addEventListener('click', finishGame);

// Inizializza l'app quando la pagina è caricata
document.addEventListener('DOMContentLoaded', initApp);