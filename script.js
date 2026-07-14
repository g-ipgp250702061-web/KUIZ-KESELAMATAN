// ==========================================
// 1. DATA ASAL & STRUKTUR PEMAIN
// ==========================================
const DEFAULT_DATA = {
    name: "",
    avatar: "🦸‍♂️",
    level: 1,
    levelName: "Pencari Rima",
    coins: 0,
    xp: 0,
    hearts: 3,
    isFirstTime: true
};

let playerData = {};

// ==========================================
// 2. FUNGSI UTAMA PERMULAAN (INIT)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    loadPlayerData();
    setupEventListeners();
});

// Memuatkan data dari storan pelayar atau set baru
function loadPlayerData() {
    const savedData = localStorage.getItem("pantunKingdomData");
    
    if (savedData) {
        try {
            playerData = JSON.parse(savedData);
        } catch (e) {
            // Jika data dalam storan rosak, set semula
            playerData = JSON.parse(JSON.stringify(DEFAULT_DATA));
        }
    } else {
        playerData = JSON.parse(JSON.stringify(DEFAULT_DATA));
    }

    // Tentukan skrin mana yang patut muncul
    if (playerData.isFirstTime || playerData.name === "") {
        showScreen("start-screen");
    } else {
        updateUI();
        showScreen("map-screen");
    }
}

// ==========================================
// 3. PENGURUSAN PAPARAN SKRIN
// ==========================================
function showScreen(screenId) {
    // Sembunyikan semua skrin dahulu
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("map-screen").classList.add("hidden");

    // Tunjukkan skrin yang diminta
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove("hidden");
    }
}

// ==========================================
// 4. MENENTUKAN KUNCI PETA (URUTAN LEVEL)
// ==========================================
function unlockNodesBasedOnLevel() {
    // 1. Tetap kemas kini nama pangkat mengikut mata XP untuk kepuasan murid
    if (playerData.xp >= 100 && playerData.xp < 300) {
        playerData.level = 2;
        playerData.levelName = "Pujangga Sakti";
    } else if (playerData.xp >= 300 && playerData.xp < 600) {
        playerData.level = 3;
        playerData.levelName = "Pendekar Bahasa";
    } else if (playerData.xp >= 600) {
        playerData.level = 4;
        playerData.levelName = "Raja Pantun 👑";
    }

    // 2. BUKA KUNCI SEMUA GAME SECARA TOTAL (Tiada lagi sekatan level)
    setNodeUnlocked("node-quiz");
    setNodeUnlocked("node-susun");
    setNodeUnlocked("node-karaoke");
    setNodeUnlocked("node-escape");
    setNodeUnlocked("node-battle");
}

function setNodeUnlocked(nodeId) {
    const node = document.getElementById(nodeId);
    if (node) {
        node.style.pointerEvents = "auto";
        node.style.opacity = "1";
        
        // Kemas kini teks status di dalam butang
        const statusSpan = node.querySelector(".node-status");
        if (statusSpan) {
            if (nodeId === "node-battle") {
                statusSpan.innerText = "Zon Akhir 🔓";
            } else {
                statusSpan.innerText = "Terbuka 🔓";
            }
        }
    }
}

// ==========================================
// 5. KEMAS KINI PAPARAN INFO (UI)
// ==========================================
function updateUI() {
    document.getElementById("display-name").innerText = playerData.name;
    document.getElementById("display-avatar").innerText = playerData.avatar;
    document.getElementById("display-level-name").innerText = `Tahap ${playerData.level}: ${playerData.levelName}`;
    document.getElementById("player-coins").innerText = playerData.coins;
    document.getElementById("player-xp").innerText = playerData.xp;
    document.getElementById("player-hearts").innerText = playerData.hearts;

    // Jalankan sistem semakan kunci peta
    unlockNodesBasedOnLevel();
}

// ==========================================
// 6. PENGURUSAN INTERAKSI (EVENT LISTENERS)
// ==========================================
function setupEventListeners() {
    // Pengendali pilihan avatar
    const avatarOptions = document.querySelectorAll(".avatar-option");
    avatarOptions.forEach(option => {
        option.addEventListener("click", (e) => {
            avatarOptions.forEach(opt => opt.classList.remove("selected"));
            const target = e.currentTarget;
            target.classList.add("selected");
            playerData.avatar = target.getAttribute("data-avatar");
        });
    });

    // Pengendali butang mula permainan
    const btnStart = document.getElementById("btn-start");
    if (btnStart) {
        btnStart.addEventListener("click", () => {
            const nameInput = document.getElementById("player-name").value.trim();
            
            if (nameInput === "") {
                alert("Sila masukkan nama pendekar anda dahulu!");
                return;
            }

            playerData.name = nameInput;
            playerData.isFirstTime = false;

            // Simpan ke storan pelayar
            localStorage.setItem("pantunKingdomData", JSON.stringify(playerData));
            
            // Kemas kini dan tukar skrin
            updateUI();
            showScreen("map-screen");
        });
    }

    // Pengendali butang mula semula (Reset)
    const btnReset = document.getElementById("btn-reset");
    if (btnReset) {
        btnReset.addEventListener("click", () => {
            if (confirm("Adakah anda pasti mahu memadam semua rekod dan mula dari awal?")) {
                localStorage.removeItem("pantunKingdomData");
                playerData = JSON.parse(JSON.stringify(DEFAULT_DATA));
                
                // Set semula input teks nama
                document.getElementById("player-name").value = "";
                
                // Set semula pilihan avatar visual ke yang pertama
                const avatarOptions = document.querySelectorAll(".avatar-option");
                avatarOptions.forEach(opt => opt.classList.remove("selected"));
                if (avatarOptions[0]) avatarOptions[0].classList.add("selected");

                showScreen("start-screen");
            }
        });
    }
}