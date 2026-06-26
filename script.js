// ==================== 1. ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ СОСТОЯНИЯ ====================
let score = 0;
let clickPower = 1;
let autoIncome = 0;
let currentEvolution = 0;
let customSkin = null; 
let clickCount = 0;
let isFeverActive = false;
let ysdkInstance = null;

// ==================== 2. БАЗЫ ДАННЫХ И НАСТРОЙКИ (ТЕПЕРЬ НАВЕРХУ!) ====================
// ==================== 2. БАЗЫ ДАННЫХ И НАСТРОЙКИ ====================
const evolutions = [
    { threshold: 0, img: 'img/cheremsha_1.png', name: 'Вялая черемша' },
    { threshold: 10000, img: 'img/cheremsha_2.png', name: 'Свежая черемша' },
    { threshold: 100000, img: 'img/cheremsha_3.png', name: 'Отборная черемша' },
    { threshold: 1000000, img: 'img/cheremsha_67.png', name: 'Легендарная 67 Черемша' },
    { threshold: 50000000, img: 'img/bratuxa_42.png', name: 'Аура 42 Братухи' }
];

const clickUpgrades = [
    { id: 'wood_pick', name: 'Картошка фри мал.', cost: 15, effect: 1, image: 'img/wood_pick.png' },
    { id: 'iron_pick', name: 'Конверсы', cost: 100, effect: 2, image: 'img/iron_pick.png' },
    { id: 'diamond_pick', name: 'Стекловата', cost: 400, effect: 5, image: 'img/diamond_pick.png' },
    { id: 'netherite_pick', name: 'Ньюроки', cost: 1200, effect: 12, image: 'img/netherite_pick.png' },
    { id: 'enchant_eff', name: 'Свидание с альтушкой', cost: 4500, effect: 30, image: 'img/enchant.png' },
    { id: 'vip_status', name: '10000 ммр', cost: 15000, effect: 75, image: 'img/vip.png' },
    { id: 'premium_status', name: 'вступить в сквад 42', cost: 45000, effect: 150, image: 'img/premium.png' },
    { id: 'creative_mode', name: 'Тонированный Жигуль', cost: 120000, effect: 350, image: 'img/creative.png' },
    { id: 'admin_rights', name: 'Тикток залетел', cost: 350000, effect: 800, image: 'img/admin.png' },
    { id: 'op_command', name: 'Создать 42 сквад', cost: 950000, effect: 2000, image: 'img/op.png' },
    { id: 'console_owner', name: 'Фит с боссом', cost: 2500000, effect: 5000, image: 'img/console.png' }
];

const autoUpgrades = [
    { id: 'free_host', name: 'Узнать про 67', cost: 40, effect: 1, image: 'img/free_host.png' },
    { id: 'home_pc', name: 'Пошутить при друзьях 67', cost: 250, effect: 4, image: 'img/home_pc.png' },
    { id: 'plugin_auth', name: 'Заорать на улице сикс севен', cost: 1000, effect: 12, image: 'img/auth.png' },
    { id: 'spawn_build', name: 'Купить одежду с 67', cost: 3500, effect: 35, image: 'img/spawn.png' },
    { id: 'vk_group', name: 'Начать изучать культуру 67', cost: 12000, effect: 90, image: 'img/vk.png' },
    { id: 'tiktok_promo', name: 'Читать книжки про 67', cost: 38000, effect: 220, image: 'img/tiktok.png' },
    { id: 'paid_host', name: 'Ходить на курсы про 67', cost: 95000, effect: 450, image: 'img/vds.png' },
    { id: 'mode_survival', name: 'Победить в региональном 67 конкурсе', cost: 250000, effect: 1000, image: 'img/survival.png' },
    { id: 'mode_skyblock', name: 'Репост от популярных артистов в тиктоке', cost: 650000, effect: 2500, image: 'img/skyblock.png' },
    { id: 'mode_anarchy', name: 'Открыть свои курсы по 67', cost: 1800000, effect: 6000, image: 'img/anarchy.png' },
    { id: 'anti_cheat', name: 'Открыть магазин с мерчом 67', cost: 4500000, effect: 14000, image: 'img/anticheat.png' },
    { id: 'youtube_ad', name: 'Сделать трек про 67', cost: 12000000, effect: 35000, image: 'img/youtube.png' },
    { id: 'server_hub', name: 'Снять тикток с создателем 67', cost: 35000000, effect: 90000, image: 'img/hub.png' },
    { id: 'own_launcher', name: 'Создание своего лучшего мема', cost: 100000000, effect: 250000, image: 'img/launcher.png' }
];

const achievements = [
    { id: 'money_1k', title: 'Тихо', desc: 'Накопи 1 000 черемши', type: 'money', threshold: 1000, reward: 500, unlocked: false, icon: '🌿' },
    { id: 'money_10k', title: 'Не спеша', desc: 'Накопи 10 000 черемши', type: 'money', threshold: 10000, reward: 3000, unlocked: false, icon: '😎' },
    { id: 'money_100k', title: 'Не шурша', desc: 'Накопи 100 000 черемши', type: 'money', threshold: 100000, reward: 25000, unlocked: false, icon: '💪' },
    { id: 'money_1m', title: '4 карандаша', desc: 'Накопи 1 000 000 черемши', type: 'money', threshold: 1000000, reward: 200000, unlocked: false, icon: '👑' },
    { id: 'buy_smell', title: 'Начало пути', desc: 'Сходи на фудкорт', type: 'buy', item: 'wood_pick', reward: 50, unlocked: false, icon: '🔪' },
    { id: 'buy_tint', title: 'Стиль', desc: 'Выпроси денег на ньюроки', type: 'buy', item: 'netherite_pick', reward: 200, unlocked: false, icon: '🦋' },
    { id: 'buy_diff', title: 'Не учи ученного', desc: 'Открой курсы по 67', type: 'buy', item: 'mode_anarchy', reward: 5000, unlocked: false, icon: '🏢' },
    { id: 'buy_audio', title: 'Бизнесмен', desc: 'Открой точку с продукцией 67', type: 'buy', item: 'anti_cheat', reward: 15000, unlocked: false, icon: '🛡️' },
    { id: 'buy_engine16', title: 'Фрешмен', desc: 'Запиши трек года про 67', type: 'buy', item: 'youtube_ad', reward: 40000, unlocked: false, icon: '📱' },
    { id: 'buy_turboengine', title: 'Легенда', desc: 'Создай свой мем', type: 'buy', item: 'own_launcher', reward: 250000, unlocked: false, icon: '🏆' }
];

const skins = [
    { id: 'skin_base', name: 'Обычная черемша', cost: 0, img: 'base', unlocked: true },
    { id: 'skin_tnt', name: '42', cost: 50000, img: 'img/skin_tnt.png', unlocked: false },
    { id: 'skin_chest', name: 'сикс севен', cost: 250000, img: 'img/skin_ender.png', unlocked: false },
    { id: 'skin_dragon', name: 'БРДЫЩ', cost: 1000000, img: 'img/skin_dragon.png', unlocked: false }
];
    // ==================== 3. НАСТРОЙКИ ЗВУКА И ОСТАЛЬНОЙ КОД ====================
const bgMusic = new Audio('sound/bg_music.mp3');
// ... и так далее, весь твой остальной код скрипта идет ниже без изменений
bgMusic.loop = true;
bgMusic.volume = 0.3; // Громкость музыки по умолчанию

const sfxPaths = {
    click: 'sound/click.mp3',
    buy: 'sound/buy.mp3',
    achievement: 'sound/achievement.mp3'
};

let sfxVolume = 0.7; // Громкость эффектов по умолчанию
let isMusicPlaying = false;
function formatNumber(num) {
    if (num >= 1000000000) return (num / 1000000000).toFixed(2) + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return Math.floor(num).toString();
}
function startMusic() {
    if (!isMusicPlaying) {
        bgMusic.play().catch(err => console.log("Ждем клика пользователя"));
        isMusicPlaying = true;
    }
}

function playSFX(type) {
    const soundPath = sfxPaths[type];
    if (!soundPath) return;

    const audioClone = new Audio(soundPath);
    audioClone.volume = sfxVolume;
    audioClone.play().catch(err => {});
    
    audioClone.onended = function() {
        this.remove();
    };
}

// --- ЛОГИКА ПОЛЗУНКОВ (НАСТРОЙКИ) ---
document.getElementById('volume-music').addEventListener('input', (e) => {
    const val = e.target.value;
    bgMusic.volume = val;
    document.getElementById('music-vol-txt').innerText = Math.round(val * 100) + '%';
    saveGame(); // Добавлено
});

document.getElementById('volume-sfx').addEventListener('input', (e) => {
    const val = e.target.value;
    sfxVolume = val;
    document.getElementById('sfx-vol-txt').innerText = Math.round(val * 100) + '%';
    playSFX('click'); 
    saveGame(); // Добавлено
});



function updateRewardAmount() {
    const bonus = Math.max(1000, clickPower * 800);
    const bonusEl = document.getElementById('reward-bonus-amount');
    if (bonusEl) bonusEl.innerText = formatNumber(bonus);
    return bonus;
}



function checkAchievements() {
    achievements.forEach(ach => {
        if (ach.unlocked) return;
        if (ach.type === 'money' && score >= ach.threshold) {
            unlockAchievement(ach);
        }
    });
}



function unlockAchievement(ach) {
    ach.unlocked = true;
    score += ach.reward; 
    playSFX('achievement');
    
    updateUI();
    renderAchievements();
    saveGame();

    const toast = document.getElementById('achievement-toast');
    document.getElementById('toast-desc').innerText = `${ach.icon} ${ach.title} (+${ach.reward} $)`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function renderAchievements() {
    const container = document.getElementById('achievements-list');
    if (!container) return;
    container.innerHTML = '';

    achievements.forEach(ach => {
        const item = document.createElement('div');
        item.className = `achievement-item ${ach.unlocked ? 'unlocked' : ''}`;
        item.innerHTML = `
            <div class="ach-icon">${ach.unlocked ? ach.icon : '🔒'}</div>
            <div class="ach-info">
                <div class="ach-title">${ach.title}</div>
                <div class="ach-desc">${ach.desc}</div>
                <div class="ach-reward">Награда: +${ach.reward} $ ${ach.unlocked ? '(Получено)' : ''}</div>
            </div>
        `;
        container.appendChild(item);
    });
}

// --- УПРАВЛЕНИЕ ОКНАМИ ---
function openModal(modalId) { 
    document.getElementById(modalId).style.display = 'flex'; //
    if(modalId === 'achievements-modal') renderAchievements(); //
    if(modalId === 'skins-modal') renderSkins(); //
    
    // ДОБАВЛЯЕМ ПРОВЕРКУ КНОПКИ ПРИ ОТКРЫТИИ НАСТРОЕК
    if(modalId === 'settings-modal') checkRateButtonStatus();
}


window.onclick = function(event) {
    if (event.target.classList.contains('modal')) event.target.style.display = 'none';
}

// Единая базовая функция обновления интерфейса
function updateUI() {
    document.getElementById('score').innerText = formatNumber(score);
    document.getElementById('click-power-display').innerText = clickPower;
    document.getElementById('auto-rate-display').innerText = autoIncome;
    
    // Сразу подтягиваем зависимые системы
    updateRewardAmount();
    if (typeof checkEvolution === 'function') checkEvolution();
    
}

// --- МАГАЗИНЫ АПГРЕЙДОВ ---
function renderShop(upgradesArray, containerId, isAuto) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    upgradesArray.forEach((upgrade) => {
        const item = document.createElement('div');
        item.className = 'upgrade-item';
        item.innerHTML = `
            <img src="${upgrade.image}" class="upgrade-icon" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCI+PHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjMmQyZDRmIi8+PC9zdmc+'" alt="icon">
            <div class="upgrade-info">
                <div class="upgrade-name">${upgrade.name}</div>
                <div class="upgrade-cost">
                    <img src="img/coin.png" alt="coin" class="shop-coin-icon">
                    <span>${formatNumber(upgrade.cost)}</span>
                </div>
                <div style="font-size: 0.75rem; color: #00ffcc; margin-top: 2px;">
                    +${upgrade.effect} ${isAuto ? '/сек' : 'за клик'}
                </div>
            </div>
       ` ;
        
        item.onclick = () => {
            if (score >= upgrade.cost) {
                score -= upgrade.cost;
                playSFX('buy');
                
                if (isAuto) {
                    autoIncome += upgrade.effect;
                } else {
                    clickPower += upgrade.effect;
                }
                
                const relatedAch = achievements.find(ach => ach.type === 'buy' && ach.item === upgrade.id);
                if (relatedAch) unlockAchievement(relatedAch);
                upgrade.cost = Math.floor(upgrade.cost * 1.45); 
                renderShop(upgradesArray, containerId, isAuto);
                updateUI();
                saveGame();
            }
        };
        container.appendChild(item);
    });
}

// --- СОХРАНЕНИЯ ---
// --- ОБНОВЛЕННЫЕ СОХРАНЕНИЯ (СОХРАНЯЮТ ВСЁ) ---
function saveGame() {
    const gameState = {
        score: score,
        clickPower: clickPower,
        autoIncome: autoIncome,
        clickCosts: clickUpgrades.map(u => ({ id: u.id, cost: u.cost })),
        autoCosts: autoUpgrades.map(u => ({ id: u.id, cost: u.cost })),
        unlockedAchievements: achievements.filter(a => a.unlocked).map(a => a.id),
        musicVolume: bgMusic.volume,
        sfxVolume: sfxVolume,
        customSkin: customSkin,
        unlockedSkins: skins.filter(s => s.unlocked).map(s => s.id),
        // ИСПРАВЛЕНИЕ: берем значение напрямую из localStorage или сохраняем текущее, если таймер запущен
        lastRouletteSpin: localStorage.getItem('last_roulette_spin') 
    };
    localStorage.setItem('zhiga_clicker_save', JSON.stringify(gameState));
}

function loadGame() {
    const savedData = localStorage.getItem('zhiga_clicker_save');
    if (savedData) {
        const gameState = JSON.parse(savedData);
        score = gameState.score || 0;
        clickPower = gameState.clickPower || 1;
        autoIncome = gameState.autoIncome || 0;

        if (gameState.clickCosts) {
            gameState.clickCosts.forEach(sd => {
                const u = clickUpgrades.find(x => x.id === sd.id);
                if (u) u.cost = sd.cost;
            });
        }
        if (gameState.autoCosts) {
            gameState.autoCosts.forEach(sd => {
                const u = autoUpgrades.find(x => x.id === sd.id);
                if (u) u.cost = sd.cost;
            });
        }
        if (gameState.unlockedAchievements) {
            gameState.unlockedAchievements.forEach(id => {
                const ach = achievements.find(a => a.id === id);
                if (ach) ach.unlocked = true;
            });
        }

        // 1. Загрузка настроек звука
        if (gameState.musicVolume !== undefined) {
            bgMusic.volume = gameState.musicVolume;
            const volMusicInput = document.getElementById('volume-music');
            if (volMusicInput) volMusicInput.value = gameState.musicVolume;
            const volMusicTxt = document.getElementById('music-vol-txt');
            if (volMusicTxt) volMusicTxt.innerText = Math.round(gameState.musicVolume * 100) + '%';
        }
        if (gameState.sfxVolume !== undefined) {
            sfxVolume = gameState.sfxVolume;
            const volSfxInput = document.getElementById('volume-sfx');
            if (volSfxInput) volSfxInput.value = gameState.sfxVolume;
            const volSfxTxt = document.getElementById('sfx-vol-txt');
            if (volSfxTxt) volSfxTxt.innerText = Math.round(gameState.sfxVolume * 100) + '%';
        }

        // 2. Загрузка купленных скинов и надетого скина
        // 2. Загрузка купленных скинов и надетого скина
        if (gameState.unlockedSkins) {
            gameState.unlockedSkins.forEach(id => {
                const skin = skins.find(s => s.id === id);
                if (skin) skin.unlocked = true;
            });
        }
        
        // Восстанавливаем внешний вид главного блока
        customSkin = gameState.customSkin || null;
        const imgEl = document.getElementById('car-img');
        if (imgEl) {
            if (customSkin) {
                imgEl.src = customSkin;
            } else {
                // Если кастомного скина нет, рассчитываем текущую эволюцию по балансу
                let newEvo = 0;
                for (let i = evolutions.length - 1; i >= 0; i--) {
                    if (score >= evolutions[i].threshold) { newEvo = i; break; }
                }
                currentEvolution = newEvo;
                imgEl.src = evolutions[currentEvolution].img;
            }
        }

        // 3. Восстановление таймера колеса
       if (gameState.lastRouletteSpin) {
    localStorage.setItem('last_roulette_spin', gameState.lastRouletteSpin);
} else {
    localStorage.removeItem('last_roulette_spin'); // Если в сохранении пусто — удаляем старый ключ
}
        if (typeof initRouletteTimer === 'function') initRouletteTimer();
    }
}

function activateFeverMode() {
    isFeverActive = true;
    document.getElementById('score').style.color = '#ff5555'; 
    document.getElementById('background-overlay').style.filter = 'brightness(0.8) sepia(0.3) saturate(2)'; 
    
    setTimeout(() => {
        isFeverActive = false;
        clickCount = 0;
        document.getElementById('score').style.color = '#55ffff';
        document.getElementById('background-overlay').style.filter = 'brightness(0.6)';
    }, 5000);
}

setInterval(() => { if (clickCount > 0) clickCount--; }, 300);

// --- ИНИЦИАЛИЗАЦИЯ И СТАРТ ДВИЖКА ---
// --- ИНИЦИАЛИЗАЦИЯ И СТАРТ ДВИЖКА ---
loadGame();
renderShop(clickUpgrades, 'click-upgrades', false);
renderShop(autoUpgrades, 'auto-upgrades', true);
renderAchievements();
updateUI(); 
checkEvolution(); // Принудительно проверяем и ставим нужную черемшу при старте!


// --- ОБРАБОТКА КЛИКА ПО ГЛАВНОМУ БЛОКУ ---
const carButton = document.getElementById('car-button'); 
if (carButton) {
    carButton.addEventListener('pointerdown', (event) => {
        startMusic(); 
        playSFX('click'); 

        if (typeof createParticles === 'function') createParticles(event.clientX, event.clientY);

        clickCount++;
        if (clickCount > 15 && !isFeverActive) {
            activateFeverMode();
        }

        score += clickPower;
        updateUI();
        checkAchievements(); 

        const floatText = document.createElement('div');
        floatText.className = 'floating-text';
        floatText.innerText = `+${clickPower}`;
        floatText.style.left = `${event.clientX - 20}px`; 
        floatText.style.top = `${event.clientY - 20}px`;
        document.body.appendChild(floatText);

        setTimeout(() => { floatText.remove(); }, 800);
    });
}

// Пассивный доход
setInterval(() => {
    if (autoIncome > 0) {
        score += autoIncome / 10;
        updateUI();
        checkAchievements(); 
    }
}, 100);

setInterval(() => { saveGame(); }, 5000);

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        bgMusic.pause();
    } else {
        if (isMusicPlaying) {
            bgMusic.play().catch(err => {});
        }
    }
});

// ==================== ОБНОВЛЕННЫЙ БЛОК ЯНДЕКС SDK С ЗАЩИТОЙ ОТ ОШИБОК LOCALHOST ====================
function initVKGame() {
    if (typeof vkBridge !== 'undefined') {
        vkBridge.send('VKWebAppInit')
            .then((data) => {
                if (data.result) {
                    console.log('VK Bridge успешно инициализирован');
                    // Сразу показываем рекламу при старте (опционально)
                    showVKFullscreenAd();
                    // Запускаем интервал межстраничной рекламы раз в пару минут
                    setInterval(showVKFullscreenAd, 180000);
                }
            })
            .catch((error) => console.error('Ошибка инициализации VK:', error));
    } else {
        console.log('Игра запущена локально, VK Bridge не найден.');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    initVKGame();
    // Остальной твой рендеринг
    renderShop(clickUpgrades, 'click-upgrades', false);
    renderShop(autoUpgrades, 'auto-upgrades', true);
    renderAchievements();
    updateUI(); 
    checkEvolution();
});


function showVKFullscreenAd() {
    if (typeof vkBridge === 'undefined') {
        console.log("Локальный режим: Полноэкранная реклама пропущена.");
        return;
    }
    
    bgMusic.pause();
    vkBridge.send('VKWebAppShowNativeAds', { ad_format: 'interstitial' })
        .then((data) => {
            if (data.result) console.log('Межстраничная реклама показана');
        })
        .catch((error) => console.error('Ошибка полноэкранной рекламы:', error))
        .finally(() => {
            if (isMusicPlaying) bgMusic.play().catch(err => {});
        });
}

function showRewardedAd() {
    // Если тестируем локально — сразу даем награду
    if (typeof vkBridge === 'undefined') {
        const testBonus = updateRewardAmount();
        score += testBonus;
        updateUI();
        playSFX('achievement');
        showEventToast(`Тест: получено ${formatNumber(testBonus)} монет!`);
        return;
    }

    bgMusic.pause();
    vkBridge.send('VKWebAppShowNativeAds', { ad_format: 'reward' })
        .then((data) => {
            if (data.result) {
                // Реклама просмотрена полностью — выдаем бонус!
                const currentBonus = updateRewardAmount();
                score += currentBonus;
                updateUI();
                playSFX('achievement');
                saveGame();
                showEventToast(`Получено ${formatNumber(currentBonus)} $ за рекламу!`);
            } else {
                showEventToast("Реклама не досмотрена.");
            }
        })
        .catch((error) => {
            console.error("Ошибка Rewarded рекламы ВК:", error);
            // Защитный хардкод на случай сбоя сети
            const currentBonus = updateRewardAmount();
            score += currentBonus;
            updateUI();
            saveGame();
        })
        .finally(() => {
            if (isMusicPlaying) bgMusic.play().catch(err => {});
        });
}



// --- МИНИ-ИГРА FLAPPY CRAFT ---
const canvas = document.getElementById('flappyCanvas');
const ctx = canvas.getContext('2d');

const flappyCarImg = new Image();
flappyCarImg.src = 'img/flappy_bee.png'; 

let flappyScore = 0;
let gameLoopId = null;
let isFlappyRunning = false; 

let zhiga = {
    x: 60,
    y: 80,
    width: 70,   
    height: 58,
    gravity: 0.22, 
    velocity: 0,
    jump: -4.3
};

let pipes = [];
const pipeWidth = 48; 
const pipeGap = 105;   
const pipeSpeed = 1.5;
const pipeSpawnInterval = 140; 
let distanceTraveled = 0;      

flappyCarImg.onload = function() {
    if (!isFeverActive) { // убедимся, что лихорадка не ломает холст
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(flappyCarImg, zhiga.x, zhiga.y, zhiga.width, zhiga.height); //
    }
};

function flappyJump() {
    if (!isFlappyRunning) return; 
    zhiga.velocity = zhiga.jump;
    playSFX('click');
}

if (canvas) {
    canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        flappyJump();
    });
}

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.keyCode === 32) {
        const modal = document.getElementById('settings-modal');
        if (modal && modal.style.display === 'flex') {
            e.preventDefault(); 
            flappyJump();
        }
    }
});

function restartFlappy() {
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    
    zhiga.y = 80;
    zhiga.velocity = 0;
    pipes = [];
    flappyScore = 0;
    distanceTraveled = 0; 
    document.getElementById('flappy-score').innerText = flappyScore;
    isFlappyRunning = true;

    pipes.push({
        x: canvas.width,
        topHeight: Math.floor(Math.random() * (canvas.height - pipeGap - 60)) + 30,
        passed: false 
    });
    
    updateFlappy();
    const restartBtn = document.getElementById('flappy-restart-btn');
    if (restartBtn) restartBtn.blur();
}

function drawPixelPipe(x, y, width, height, isTop) {
    ctx.fillStyle = '#1c1124';
    ctx.fillRect(x, y, width, height);
    
    ctx.fillStyle = '#3a1f4c';
    for (let offset = 4; offset < height; offset += 16) {
        ctx.fillRect(x + 6, y + offset, 8, 8);
        ctx.fillRect(x + width - 14, y + offset + 8, 6, 6);
    }
    ctx.fillStyle = '#5555ff'; 
    for (let offset = 20; offset < height; offset += 32) {
        ctx.fillRect(x + width / 2 - 2, y + offset, 4, 4);
    }

    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(x, y, 4, height); 
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(x + width - 4, y, 4, height); 

    const blockHeight = 14;
    let blockY = isTop ? (y + height - blockHeight) : y;
    
    ctx.fillStyle = '#866043';
    ctx.fillRect(x, blockY, width, blockHeight);
    
    ctx.fillStyle = '#55ff55';
    if (isTop) {
        ctx.fillRect(x, blockY + blockHeight - 5, width, 5); 
    } else {
        ctx.fillRect(x, blockY, width, 5); 
    }
    
    ctx.fillStyle = '#3bc43b';
    ctx.fillRect(x + 4, isTop ? blockY + 6 : blockY + 4, 6, 4);
    ctx.fillRect(x + width - 12, isTop ? blockY + 7 : blockY + 3, 6, 4);

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, blockY, width, blockHeight);
}

function updateFlappy() {
    if (!isFlappyRunning) return;

    zhiga.velocity += zhiga.gravity;
    zhiga.y += zhiga.velocity;

    if (zhiga.y + zhiga.height > canvas.height || zhiga.y < 0) {
        gameOverFlappy();
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0); 
    distanceTraveled += pipeSpeed;
    if (distanceTraveled >= pipeSpawnInterval) {
        pipes.push({
            x: canvas.width,
            topHeight: Math.floor(Math.random() * (canvas.height - pipeGap - 60)) + 30,
            passed: false
        });
        distanceTraveled = 0; 
    }

    ctx.drawImage(flappyCarImg, zhiga.x, zhiga.y, zhiga.width, zhiga.height);

    for (let i = 0; i < pipes.length; i++) {
        let p = pipes[i];
        p.x -= pipeSpeed; 

        drawPixelPipe(p.x, 0, pipeWidth, p.topHeight, true);
        let bottomPipeY = p.topHeight + pipeGap;
        drawPixelPipe(p.x, bottomPipeY, pipeWidth, canvas.height - bottomPipeY, false);

        if (
            zhiga.x + zhiga.width > p.x && 
            zhiga.x < p.x + pipeWidth && 
            (zhiga.y < p.topHeight || zhiga.y + zhiga.height > bottomPipeY)
        ) {
            gameOverFlappy();
            return;
        }

        if (!p.passed && p.x + pipeWidth < zhiga.x) {
            p.passed = true; 
            flappyScore++;
            document.getElementById('flappy-score').innerText = flappyScore;
            score += (clickPower * 5); 
            updateUI();
        }
    }

    if (pipes.length > 0 && pipes[0].x < -pipeWidth) {
        pipes.shift();
    }

    gameLoopId = requestAnimationFrame(updateFlappy);
}

function gameOverFlappy() {
    isFlappyRunning = false;
    cancelAnimationFrame(gameLoopId);
    
    ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = "#ff5555";
    ctx.font = "bold 18px 'Courier New', Courier, monospace";
    ctx.textAlign = "center";
    ctx.fillText("ВЫ ПОГИБЛИ!", canvas.width / 2, canvas.height / 2 - 10);
    
    ctx.fillStyle = "#ffffff";
    ctx.font = "12px 'Courier New', Courier, monospace";
    ctx.fillText("Нажми кнопку Сброс для возрождения", canvas.width / 2, canvas.height / 2 + 25);
}

function closeModal(modalId) { 
    document.getElementById(modalId).style.display = 'none'; 
    if (modalId === 'settings-modal') {
        isFlappyRunning = false;
        if (gameLoopId) cancelAnimationFrame(gameLoopId);
    }
}

// --- ВИЗУАЛЬНЫЕ ЧАСТИЦЫ КЛИКА ---
function createParticles(x, y) {
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'pixel-particle';
        const size = formatNumber(Math.random() * 6) + 6;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        
        const destinationX = (Math.random() - 0.5) * 150;
        const destinationY = (Math.random() - 0.5) * 150 - 50; 
        particle.style.setProperty('--x', `${destinationX}px`);
        particle.style.setProperty('--y', `${destinationY}px`);
        
        document.body.appendChild(particle);
        setTimeout(() => { particle.remove(); }, 600);
    }
}

// --- СИСТЕМА ЭВОЛЮЦИИ БЛОКОВ ---

 

function checkEvolution() {
    if (customSkin) return; 
    
    let newEvo = 0;
    for (let i = evolutions.length - 1; i >= 0; i--) {
        if (score >= evolutions[i].threshold) {
            newEvo = i;
            break;
        }
    }

    if (newEvo > currentEvolution) {
        currentEvolution = newEvo;
        const imgEl = document.getElementById('car-img');
        if (imgEl) imgEl.src = evolutions[newEvo].img;
        
        const flash = document.getElementById('evolution-flash');
        if (flash) {
            flash.style.opacity = '1';
            setTimeout(() => { flash.style.opacity = '0'; }, 1000);
        }
        playSFX('achievement'); 
        showEventToast(`🎉 ЭВОЛЮЦИЯ! Твоя стадия теперь: ${evolutions[newEvo].name}!`);
    }
}

// --- СЛУЧАЙНЫЕ СОБЫТИЯ НА ЭКРАНЕ ---
const randomEvents = [
    { type: 'good', img: 'img/gold_apple.png', text: 'Король 42 братух одарил деньгами!', action: () => { score += clickPower * 1000; } },
    { type: 'good', img: 'img/chest.png', text: 'Удачный закуп! все в баленсияга тапках', action: () => { score += autoIncome * 300; } },
    { type: 'bad', img: 'img/creeper.png', text: 'Ваш прайм погас! Потеря части баланса!', action: () => { score = Math.max(0, score - (clickPower * 500)); } }
];

setInterval(() => {
    if (Math.random() > 0.3) return;

    const eventData = randomEvents[Math.floor(Math.random() * randomEvents.length)];
    const el = document.createElement('img');
    el.src = eventData.img;
    el.className = 'flying-event';
    el.style.top = `${Math.floor(Math.random() * 60) + 10}%`;
    document.body.appendChild(el);

    el.onclick = () => {
        eventData.action();
        updateUI();
        playSFX('achievement');
        showEventToast(eventData.text);
        el.remove();
    };

    setTimeout(() => { if(el) el.remove(); }, 4000); 
}, 45000);

function showEventToast(text) {
    const toast = document.getElementById('event-notification');
    if (toast) {
        toast.innerText = text;
        toast.style.opacity = '1';
        setTimeout(() => { toast.style.opacity = '0'; }, 3000);
    }
}

// --- МАГАЗИН МАЙНКРАФТ СКИНОВ ---


function renderSkins() {
    const container = document.getElementById('skins-list');
    if (!container) return;
    container.innerHTML = '';
    
    skins.forEach(skin => {
        const item = document.createElement('div');
        
        // Проверяем, активен ли этот скин прямо сейчас
        const isCurrentActive = (skin.img === 'base' && customSkin === null) || (customSkin === skin.img);
        item.className =` skin-item ${isCurrentActive ? 'active' : ''}`;
        
        // Определяем, какую иконку показать для скина в сетке магазина
        let displayImg = skin.img;
        if (skin.img === 'base') {
            // Для базового скина показываем картинку текущей эволюции
            displayImg = evolutions[currentEvolution].img;
        }
        
        item.innerHTML = `
            <img src="${displayImg}" class="skin-icon">
            <div style="font-weight: bold; margin-top: 5px;">${skin.name}</div>
            <div style="color: #f1c40f; font-size: 0.8rem;">${skin.unlocked ? (isCurrentActive ? 'ВЫБРАН' : 'ВЫБРАТЬ') : skin.cost + ' $'}</div>
       ` ;
        
        item.onclick = () => {
            // Покупка скина, если он заблокирован
            if (!skin.unlocked && score >= skin.cost) {
                score -= skin.cost;
                skin.unlocked = true;
                playSFX('buy');
                saveGame();
            }
            
            // Выбор (надевание) скина
            if (skin.unlocked) {
                const imgEl = document.getElementById('car-img');
                
                if (skin.img === 'base') {
                    customSkin = null; // Сбрасываем кастомный скин в null
                    if (imgEl) imgEl.src = evolutions[currentEvolution].img; // Возвращаем текущую эволюцию
                    showEventToast("Вы вернулись к стандартной эволюции!");
                } else {
                    customSkin = skin.img; // Устанавливаем купленный скин
                    if (imgEl) imgEl.src = skin.img;
                }
                
                renderSkins(); // Перерисовываем сетку магазинов, чтобы обновить рамки
                updateUI();
                saveGame();
            }
        };
        container.appendChild(item);
    });
}

// --- РУЛЕТКА (КОЛЕСО ФОРТУНЫ) С ТАЙМЕРОМ ---
let currentRotation = 0;
let isSpinning = false;
const ROULETTE_COOLDOWN = 5 * 60 * 1000; 

const roulettePrizes = [
    { text: 'X100 Клик', type: 'click', value: 100 },
    { text: 'X500 Клик', type: 'click', value: 500 },
    { text: 'X200 Авто', type: 'auto', value: 200 },
    { text: '🔥 ФИВЕР', type: 'fever', value: 0 },
    { text: 'X1000 Клик', type: 'click', value: 1000 },
    { text: 'Упс! 0 монеток', type: 'empty', value: 0 }
];



// --- ОБНОВЛЕННАЯ СИСТЕМА РУЛЕТКИ С РЕКЛАМОЙ (ФИКС ПЕРЕЗАГРУЗКИ) ---
// --- ОБНОВЛЕННАЯ СИСТЕМА РУЛЕТКИ С РЕКЛАМОЙ (ФИКС ПЕРЕЗАГРУЗКИ) ---
// ==================== АБСОЛЮТНО НОВАЯ СИСТЕМА РУЛЕТКИ (ТОЛЬКО ЗА РЕКЛАМУ) ====================
function spinRoulette() {
    if (isSpinning) return; 

    if (typeof vkBridge !== 'undefined') {
        bgMusic.pause();
        vkBridge.send('VKWebAppShowNativeAds', { ad_format: 'reward' })
            .then((data) => {
                if (data.result) {
                    startWheelRotation(); 
                } else {
                    showEventToast("Досмотрите рекламу для вращения!");
                }
            })
            .catch((e) => {
                console.warn("Ошибка рекламы рулетки в ВК. Включаем тест-режим.");
                startWheelRotation(); 
            })
            .finally(() => {
                if (isMusicPlaying) bgMusic.play().catch(err => {});
            });
    } else {
        showEventToast("Тест рекламы ВК: Крутим колесо!");
        startWheelRotation();
    }
}

function startWheelRotation() {
    isSpinning = true;
    playSFX('click'); 
    
    const wheel = document.getElementById('roulette-wheel');
    const adBtn = document.getElementById('spin-ad-btn');
    
    // Мгновенно блокируем кнопку визуально на 4 секунды, пока крутится колесо
    if (adBtn) {
        adBtn.disabled = true;
        adBtn.style.background = '#555';
        adBtn.style.borderBottom = '3px solid #222';
        adBtn.style.cursor = 'not-allowed';
        adBtn.innerText = '🎰 КОЛЕСО ВРАЩАЕТСЯ...';
    }
    
    // Математика выбора случайного сектора
    const prizeIndex = Math.floor(Math.random() * roulettePrizes.length);
    const targetAngle = 360 - (prizeIndex * 60 + 30);
    const totalSpinDegrees = 1800 + targetAngle; // 5 полных кругов + угол сектора
    
    currentRotation += totalSpinDegrees;
    if (wheel) wheel.style.transform = `rotate(${currentRotation}deg)`;
    
    // Ждем окончания физической CSS-анимации вращения (4 секунды)
    setTimeout(() => {
        const prize = roulettePrizes[prizeIndex];
        let rewardText = '';
        
        // Выдача системных наград игроку
        if (prize.type === 'click') {
            const amount = clickPower * prize.value;
            score += amount;
            rewardText = '+' + amount + ' черемш!';
        } else if (prize.type === 'auto') {
            const amount = Math.max(100, autoIncome * prize.value);
            score += amount;
            rewardText = '+' + Math.floor(amount) + ' черемш!';
        } else if (prize.type === 'fever') {
            activateFeverMode();
            rewardText = '🔥 РЕЖИМ ЛИХОРАДКИ НА 5 СЕКУНД!';
        } else {
            rewardText = 'Ничего! Повезет в следующий раз!';
        }
        
        updateUI();
        playSFX('achievement');
        showEventToast('🎰 Рулетка: ' + prize.text + '! ' + rewardText);
        saveGame();
        
        isSpinning = false;
        
        // Возвращаем оранжевую майнкрафтовскую кнопку в исходное рабочее состояние
        if (adBtn) {
            adBtn.disabled = false;
            adBtn.style.background = 'linear-gradient(to bottom, #ffaa00 0%, #cc7a00 100%)';
            adBtn.style.borderBottom = '6px solid #4a2d00';
            adBtn.style.cursor = 'pointer';
            adBtn.innerText = '📺 Крутить за рекламу';
        }
        
    }, 4000); 
}
function checkRateButtonStatus() {
    const btn = document.getElementById('rate-game-btn');
    if (!btn) return;

    const hasRated = localStorage.getItem('game_rated_reward_received');
    if (hasRated === 'true') {
        // Если награда уже получена, превращаем кнопку в красивую неактивную плашку
        btn.disabled = true;
        btn.style.background = '#4a4a4a';
        btn.style.borderBottom = '3px solid #222';
        btn.style.cursor = 'not-allowed';
        btn.innerText = '⭐ Спасибо за оценку!';
    }
}

function rateGameAndReward() {
    if (localStorage.getItem('game_rated_reward_received') === 'true') return;
    const rewardAmount = 5000;

    if (typeof vkBridge !== 'undefined') {
        vkBridge.send('VKWebAppAddToFavorites')
            .then((data) => {
                if (data.result) {
                    giveRateReward(rewardAmount);
                }
            })
            .catch((err) => {
                // Если пользователь закрыл или игра уже в избранном, 
                // можно все равно дать награду, чтобы не злить игрока
                giveRateReward(rewardAmount);
            });
    } else {
        showEventToast("Тест добавления в избранное!");
        giveRateReward(rewardAmount);
    }
}
// Вспомогательная функция начисления приза
function giveRateReward(amount) {
    score += amount;
    localStorage.setItem('game_rated_reward_received', 'true'); // Запоминаем факт выдачи
    
    updateUI();
    playSFX('achievement');
    showEventToast(`🎉 Спасибо! Начислено +${amount} черемш!`);
    
    checkRateButtonStatus(); // Перерисовываем кнопку (делаем серой)
    saveGame();
}
// --- СИСТЕМА ФЕЙКОВОГО ЧАТА ---

// Массив ников (допиши сюда свои 200 штук)
const chatNames = [
    "Kira krugetsovna", "Minee_Pro", "42_Bratuxa", "Zaycoffee", 
    "FunTime_Hacker", "Admin67", "Altushka1337", "xX_Creeper_Xx", 
    "Vasya2010", "Sigma_Wolf", "Pudge_Mid", "Cherep", "Turbo_Zhigul","BosSssss", "3RoubLe", "CoffMan", 
    "VladA8", "Fudkotovskaya", "NikaFudkort", "FivFivFiv", "SosiskaUbiyca", "Jopka", "Tofler", "Leimx", 
    "EmoK1d", "PustuetTron", "SKRAP", "POPAXXL", "Fortuna", "Kashencov", "UberiteTelefoni", 
    "VIbeChel", "ChillGuy", "Pak", "Sestrichkin", "Syntt", "Ladi", "EdinstvenyRaper", "AFPSNorm", 
    "Rate_5", "Pusher", "Steve", "Alex", "Kin", "KliM", "Biber", "PressF", "L0veu", "Sonya", "Zayac",
    "Pupa", "Lupa", "Saturn", "Xoza", "706", "B0b0vA", "Zagon", "Shanan", "Hacker123214342543", "Crow12345678",
    "PillSall", "CrazyMegaLehh", "DissMerried", "Bobrina", "Starir", "KrasnovolosiNowi"
];

// Массив сообщений (допиши сюда свои 400 штук)
const chatMessages = [
    "Кто в пати на босса?", 
    "Куплю 67 черемшу дорого!", 
    "сикс севен в здании", 
    "Тут есть промики на алмазы?", 
    "скиньте тг сквада", 
    "опять рулетка скамнула...",
    "как апнуть незерит быстро?",
    "го пвп",
    "админ дай админку пж",
    "сколько кликов до леги?",
    "Кто в пати на босса?",
"Куплю 67 черемшу дорого!",
"сикс севен в здании",
"Тут есть промики на алмазы?",
"скиньте тг сквада",
"опять рулетка скамнула...",
"как апнуть незерит быстро?",
"го пвп на спавн",
"админ дай админку пж",
"сколько кликов до леги?",
"Продам алмазы за 42 братухи",
"кто грифернул мою базу?!",
"вайп завтра?",
"Ищу тиму",
"у кого есть кит старт?",
"серв лагает или у меня инет?",
"пацаны, как скрафтить жигуль?",
"черемша топ",
"я накопил 1 миллион!",
"выпал фивер с рулетки!",
"ачивка багнулась или я туплю?",
"кто знает промокод на монеты?",
"как вступить в 42 сквад?",
"Ого, с рулетки выпало х1000 клик!",
"Пойду попью кофе от Zaycoffee",
"Сдам диплом и буду 24/7 играть",
"ЕГЭ сдал, теперь я свободен!",
"Моя кошка Кира Сигаретовна и то лучше кликает",
"Привет из Екб!",
"Привет из МСК!",
"Ку Питер!",
"Казань ку!",
"Куплю схему NE555 за стак алмазов",
"Кто может транзистор КТ315 подогнать?",
"дайте ресов бомжу",
"куплю ньюроки, дорого",
"свидание с альтушкой когда?",
"кто со мной на фудкорт?",
"я сигма",
"нормисы не поймут",
"сколько ммр у вас?",
"тикток залетел, я популярен",
"фит с боссом планируется?",
"как открыть курсы по 67?",
"создал свой мем, зацените",
"кто создатель этой игры?",
"обменяю картошку фри на конверсы",
"куплю стекловату",
"аура 42 братухи слишком имба",
"пофиксите баг с кликами!",
"я уже час кликаю без остановки",
"пальцы болят от этой черемши",
"есть автокликер у кого?",
"за автокликер банят?",
"меня забанили ни за что!",
"разбан сколько стоит?",
"го обмен акками",
"продам акк с легендарной черемшой",
"как поменять скин?",
"скин БРДЫЩ просто огонь",
"кто может задонатить мне?",
"донат не пришел, хелп",
"я первый в топе!",
"кто перебьет мой рекорд?",
"игра пушка",
"когда обнова?",
"добавьте больше скинов",
"хочу скин крипера",
"67 - это база",
"42 - это смысл жизни",
"я устал, пойду спать",
"всем бб, завтра зайду",
"кто не спит?",
"ночной актив чек",
"как пройти флэппи берд?",
"у меня рекорд во флэппи 10!",
"меня убила труба(",
"флэппи хардкорный слишком",
"как выбить золотое яблоко?",
"опять крипер взорвал баланс",
"сундук выпал!",
"где найти музыку из игры?",
"трек качает",
"сделайте звук потише",
"как выключить эффекты?",
"я сломал мышку об эту игру",
"кликаю с телефона, норм",
"на ПК удобнее играть",
"кто может скрипт написать на питоне для игры?",
"я через FastAPI бэкенд для бота делаю",
"Телеграм бот есть у игры?",
"скиньте ссылку на тг",
"у меня жига заглохла",
"тонированный жигуль - мечта",
"пацаны, помогите с крафтом",
"где добыть изумруды?",
"куплю кирку на шелковое касание",
"удача 3 решает",
"чарка на эффективность спасает",
"как сделать зелье силы?",
"я упал в лаву с алмазами...",
"кто вернет ресы, дам 1кк черемши!",
"Мокко Банан обожаю"
];

let isChatOpen = false;

// Открытие / закрытие чата
function toggleChat() {
    const chatBox = document.getElementById('fake-chat-box');
    isChatOpen = !isChatOpen;
    chatBox.style.display = isChatOpen ? 'flex' : 'none';
    
    if (isChatOpen) {
        scrollToBottom();
    }
}

// Функция генерации случайного сообщения
// Универсальная функция для добавления любого сообщения в чат
function appendChatMessage(name, text, isPlayer = false) {
    const msgContainer = document.getElementById('chat-messages');
    if (!msgContainer) return;

    const msgElement = document.createElement('div');
    msgElement.className = 'chat-msg-row';
    
    if (isPlayer) {
        // Оформление для сообщения ИГРОКА
        msgElement.innerHTML = `<span class="chat-name-player">[${name}]:</span><span class="chat-msg-text">${text}</span>`;
    } else {
        // Оформление для ФЕЙКОВЫХ ботов
        const colors = ['#f1c40f', '#00ffcc', '#ff5555', '#ff55ff', '#55ff55'];
        const nameColor = colors[Math.floor(Math.random() * colors.length)];
        msgElement.innerHTML = `<span class="chat-name" style="color: ${nameColor}">[${name}]:</span><span class="chat-msg-text">${text}</span>`;
    }
    
    msgContainer.appendChild(msgElement);

    // Оставляем только последние 50 сообщений
    if (msgContainer.children.length > 50) {
        msgContainer.removeChild(msgContainer.firstChild);
    }

    if (isChatOpen) {
        scrollToBottom();
    }
}

// Генерация сообщений от ботов (использует новую универсальную функцию)
function generateFakeMessage() {
    const randomName = chatNames[Math.floor(Math.random() * chatNames.length)];
    const randomMsg = chatMessages[Math.floor(Math.random() * chatMessages.length)];
    appendChatMessage(randomName, randomMsg, false);
}

// Отправка сообщения от РЕАЛЬНОГО ИГРОКА
function sendUserMessage() {
    const inputEl = document.getElementById('chat-user-input');
    const msgText = inputEl.value.trim();
    
    if (msgText === '') return; // Если пусто, ничего не делаем
    
    // Добавляем сообщение от лица "Вы" (isPlayer = true)
    appendChatMessage("Вы", msgText, true);
    
    // Очищаем поле после отправки
    inputEl.value = '';
}

// Чтобы сообщение отправлялось по нажатию клавиши Enter
window.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chat-user-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                sendUserMessage();
            }
        });
    }
});
// Плавный скролл вниз
function scrollToBottom() {
    const msgContainer = document.getElementById('chat-messages');
    msgContainer.scrollTop = msgContainer.scrollHeight;
}

// Запускаем таймер на появление сообщений
// 30000 мс = 30 секунд. 
// Совет: пока тестируешь, поставь 3000 (3 секунды), чтобы проверить, как работает!
setInterval(generateFakeMessage, 30000);

// Генерируем парочку сообщений при старте игры, чтобы чат не был пустым
for(let i = 0; i < 4; i++) {
    generateFakeMessage();
}