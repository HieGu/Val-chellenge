 // ==================== КОЛЕСО 1: ИСПЫТАНИЯ (73 варианта) ====================
    const CHALLENGES_LIST = [
        "Агент от тиммейта", "Брать оружие с пола", "Random Оружия", "Random Agent",
        "Эко", "Спец", "Дулик", "Страж", "Зачинщик", "Смена Оружия", "Без способностей",
        "Снайпер", "Инверсия мыши", "Инверсия управления", "Дробовик", "Без шифта", "Без контрола",
        "Скорострельность", "Только умениями", "Без звуков", "Блокировка рандомного умения",
        "Агент на букву A,B,C", "Агент на букву D,F,G", "Агент на букву H,I,J", "Агент на букву K,N,O",
        "Агент на букву P,R,S", "Агент на букву T,V,W,Y", "Жадный", "Не использовать ульту",
        "Агент имеющий смок", "Агент имеющий флешку", "Агент имеющий телепорт", "Агент имеющий Дэш",
        "Агент имеющий ловушку", "Агент имеющий молик", "Вам повезло здесь нет испытания",
        "Агент имеющий ревил", "Оружие как у тимейтов", "Найс Аим", "Низкая сенса", "Высокая Сенса",
        "Стрельба по кнопке", "Тратить по максимуму", "Всегда закупать все умения",
        "Использовать только молик", "Использовать только смок", "Использовать только флешку",
        "Использовать только ревил", "Использовать только одно умение за раунд", "Гонка вооружений",
        "Дуель", "Пушка от тимейта", "Отключение прицела", "Не закупать умения",
        "Агент имеющий хил способности"
    ];
    const UNIQUE_CHALLENGES = [...new Map(CHALLENGES_LIST.map((c, i) => [c, c])).values()];
    
    // ==================== КОЛЕСО 2: АГЕНТЫ VALORANT (28 агентов) ====================
    const AGENTS_LIST = [
        "Astra", "Breach", "Brimstone", "Chamber", "Clove", "Cypher", "Deadlock", 
        "Fade", "Gekko", "Harbor", "Iso", "Jett", "Kay/O", "Killjoy", "Neon", 
        "Omen", "Phoenix", "Raze", "Reyna", "Sage", "Skye", "Sova", "Tejo", 
        "Viper", "Vyse", "Waylay", "Yoru", "Veto", "Miks"
    ];
    const UNIQUE_AGENTS = [...AGENTS_LIST];
    
    // ==================== КОЛЕСО 3: ПИСТОЛЕТЫ VALORANT (5 штук) ====================
    const PISTOLS_LIST = ["Classic", "Shorty", "Frenzy", "Ghost", "Sheriff"];
    
    // ==================== КОЛЕСО 4: ВСЕ ОРУЖИЕ VALORANT (19 видов) ====================
    const ALL_WEAPONS_LIST = [
        "Classic", "Shorty", "Frenzy", "Ghost", "Sheriff",
        "Stinger", "Spectre", "Bucky", "Judge", "Bulldog",
        "Guardian", "Phantom", "Vandal", "Knife", "Marshal",
        "Outlaw", "Operator", "Ares", "Odin"
    ];
    
    // ==================== КОЛЕСО 5: СПОСОБНОСТИ (C, Q, E, X) ====================
    const ABILITIES_LIST = ["C", "Q", "E", "X"];
    
    // КОЛЕСО 1: Испытания
    const WHEEL_CHALLENGES = {
        name: "🎯 VALORANT ЧЕЛЛЕНДЖИ",
        segments: UNIQUE_CHALLENGES,
        jackpot: "✨ СУПЕР-УДАЧА: СВОБОДНЫЙ РАУНД! ✨"
    };
    
    // КОЛЕСО 2: Агенты
    const WHEEL_AGENTS = {
        name: "🎭 АГЕНТЫ VALORANT",
        segments: UNIQUE_AGENTS,
        jackpot: "🌟 WILDCARD: ВЫБЕРИ ЛЮБОГО АГЕНТА! 🌟"
    };
    
    // КОЛЕСО 3: Пистолеты
    const WHEEL_PISTOLS = {
        name: "🔫 ПИСТОЛЕТЫ VALORANT",
        segments: PISTOLS_LIST,
        jackpot: "💎 ОРУЖИЕ ЛЮБОЙ СЛОЖНОСТИ: ВЫБЕРИ ЛЮБОЙ ПИСТОЛЕТ! 💎"
    };
    
    // КОЛЕСО 4: Всё оружие Valorant
    const WHEEL_ALL_WEAPONS = {
        name: "🔫 ВСЁ ОРУЖИЕ VALORANT",
        segments: ALL_WEAPONS_LIST,
        jackpot: "🏆 ДЖЕКПОТ: ВЫБЕРИ ЛЮБОЕ ОРУЖИЕ ИЗ ЛЮБОЙ КАТЕГОРИИ! 🏆"
    };
    
    // КОЛЕСО 5: Способности агентов (C, Q, E, X)
    const WHEEL_ABILITIES = {
        name: "⚡ СПОСОБНОСТИ АГЕНТА",
        segments: ABILITIES_LIST,
        jackpot: "✨ УЛЬТИМЕЙТ-ДЖЕКПОТ: ИСПОЛЬЗУЙ ВСЕ СПОСОБНОСТИ! ✨"
    };
    
    // Все 5 колес: 1-испытания, 2-агенты, 3-пистолеты, 4-всё оружие, 5-способности
    const WHEELS_DATA = [WHEEL_CHALLENGES, WHEEL_AGENTS, WHEEL_PISTOLS, WHEEL_ALL_WEAPONS, WHEEL_ABILITIES];
    
    let currentWheelIndex = 0;
    let currentRotation = 0;
    let isSpinning = false;
    let animationFrame = null;
    let spinDuration = 1800;
    let spinFinalRotation = 0;
    let spinStartRotation = 0;
    let selectedPrize = "";
    
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const wheelSelectorDiv = document.getElementById('wheelSelector');
    const wheelInfoNameSpan = document.getElementById('wheelInfoName');
    const totalSegmentsSpan = document.getElementById('totalSegmentsCount');
    const winResultText = document.getElementById('winResultText');
    const winEmojiSpan = document.getElementById('winEmoji');
    const spinButton = document.getElementById('spinButton');
    const segmentsContainer = document.getElementById('segmentsContainer');
    
    function getCurrentWheel() {
        return WHEELS_DATA[currentWheelIndex];
    }
    
    function getAllPrizesForCurrentWheel() {
        const wheel = getCurrentWheel();
        return [...wheel.segments, wheel.jackpot];
    }
    
    function buildSectorsForDrawing() {
        const prizes = getAllPrizesForCurrentWheel();
        const colors = [];
        for (let i = 0; i < prizes.length; i++) {
            let hue;
            if (currentWheelIndex === 0) {
                hue = (i * 19 + 180) % 360;
            } else if (currentWheelIndex === 1) {
                hue = (i * 23 + 240) % 360;
            } else if (currentWheelIndex === 2) {
                hue = (i * 45 + 300) % 360;
            } else if (currentWheelIndex === 3) {
                hue = (i * 19 + 30) % 360;
            } else {
                hue = (i * 72 + 90) % 360;
            }
            colors.push(`hsl(${hue}, 72%, 58%)`);
        }
        return prizes.map((label, idx) => ({ label, color: colors[idx] }));
    }
    
    function drawWheel(rotationDeg) {
        const w = canvas.width, h = canvas.height;
        const centerX = w/2, centerY = h/2;
        const radius = Math.min(w, h) * 0.45;
        ctx.clearRect(0, 0, w, h);
        
        const sectors = buildSectorsForDrawing();
        if (sectors.length === 0) return;
        const angleStep = (Math.PI * 2) / sectors.length;
        const startAngleRad = (rotationDeg * Math.PI / 180);
        
        for (let i = 0; i < sectors.length; i++) {
            const start = startAngleRad + i * angleStep;
            const end = start + angleStep;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, start, end);
            ctx.fillStyle = sectors[i].color;
            ctx.fill();
            ctx.strokeStyle = '#fff0cf';
            ctx.lineWidth = 2.2;
            ctx.stroke();
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(start + angleStep/2);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            let textRadius = radius * 0.68;
            let fontSize = Math.max(11, Math.floor(radius * 0.11));
            ctx.font = `500 ${fontSize}px "Segoe UI", "Poppins"`;
            ctx.fillStyle = "#1f1a10";
            ctx.shadowBlur = 0;
            let label = sectors[i].label;
            if (label.length > 15) label = label.slice(0, 13) + "..";
            ctx.fillText(label, textRadius, 4);
            ctx.restore();
        }
        // центральный круг
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.12, 0, 2 * Math.PI);
        ctx.fillStyle = "#f5d742";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.07, 0, 2 * Math.PI);
        ctx.fillStyle = "#c97e2a";
        ctx.fill();
        // стрелка
        ctx.beginPath();
        ctx.moveTo(centerX - 12, centerY - radius - 6);
        ctx.lineTo(centerX, centerY - radius - 20);
        ctx.lineTo(centerX + 12, centerY - radius - 6);
        ctx.fillStyle = "#ffd966";
        ctx.fill();
        ctx.fillStyle = "#b45f2a";
        ctx.font = "bold 18px monospace";
        ctx.fillText("▼", centerX-8, centerY-radius-8);
    }
    
    function getCurrentWinByRotation(rotationDeg) {
        const sectors = buildSectorsForDrawing();
        if (sectors.length === 0) return "???";
        const angleStep = (Math.PI * 2) / sectors.length;
        const rotationRad = rotationDeg * Math.PI / 180;
        const arrowWorldAngle = -Math.PI / 2;
        let localAngle = arrowWorldAngle - rotationRad;
        localAngle = ((localAngle % (2*Math.PI)) + 2*Math.PI) % (2*Math.PI);
        let sectorIndex = Math.floor(localAngle / angleStep) % sectors.length;
        return sectors[sectorIndex].label;
    }
    
    function updateWinDisplay(prizeText) {
        winResultText.innerText = prizeText;
        winEmojiSpan.style.transform = "scale(1.2)";
        setTimeout(() => { winEmojiSpan.style.transform = "scale(1)"; }, 200);
        
        if (prizeText.includes("ДЖЕКПОТ") || prizeText.includes("СУПЕР-УДАЧА") || prizeText.includes("WILDCARD") || 
            prizeText.includes("ВЫБЕРИ ЛЮБОЙ") || prizeText.includes("ВЫБЕРИ ЛЮБОЕ") || prizeText.includes("УЛЬТИМЕЙТ-ДЖЕКПОТ")) {
            winEmojiSpan.innerHTML = "🏆🔥✨";
        } else if (currentWheelIndex === 0) {
            winEmojiSpan.innerHTML = "⚔️🎯";
        } else if (currentWheelIndex === 1) {
            winEmojiSpan.innerHTML = "🎭🌀";
        } else if (currentWheelIndex === 2) {
            winEmojiSpan.innerHTML = "🔫💥";
        } else if (currentWheelIndex === 3) {
            winEmojiSpan.innerHTML = "🔫⚡";
        } else if (currentWheelIndex === 4) {
            winEmojiSpan.innerHTML = "⚡🎮";
        } else {
            winEmojiSpan.innerHTML = "🎲💫";
        }
    }
    
    function updateSegmentsList() {
        const allPrizes = getAllPrizesForCurrentWheel();
        totalSegmentsSpan.innerText = allPrizes.length;
        segmentsContainer.innerHTML = "";
        allPrizes.forEach(prize => {
            const chip = document.createElement('div');
            chip.classList.add('segment-chip');
            chip.innerText = prize;
            segmentsContainer.appendChild(chip);
        });
        if (selectedPrize && selectedPrize !== "???") {
            const chips = document.querySelectorAll('.segment-chip');
            chips.forEach(ch => {
                if (ch.innerText === selectedPrize) {
                    ch.classList.add('highlight');
                } else {
                    ch.classList.remove('highlight');
                }
            });
        }
    }
    
    function updateInfoPanel() {
        const wheel = getCurrentWheel();
        wheelInfoNameSpan.innerHTML = `🎡 ${wheel.name}`;
    }
    
    function refreshUIForCurrentWheel() {
        updateInfoPanel();
        updateSegmentsList();
        selectedPrize = "";
        winResultText.innerText = "Нажми ИГРАТЬ";
        if (currentWheelIndex === 0) winEmojiSpan.innerHTML = "🎯";
        else if (currentWheelIndex === 1) winEmojiSpan.innerHTML = "🎭";
        else if (currentWheelIndex === 2) winEmojiSpan.innerHTML = "🔫";
        else if (currentWheelIndex === 3) winEmojiSpan.innerHTML = "🔫";
        else if (currentWheelIndex === 4) winEmojiSpan.innerHTML = "⚡";
        else winEmojiSpan.innerHTML = "✨";
        drawWheel(currentRotation);
        const chips = document.querySelectorAll('.segment-chip');
        chips.forEach(ch => ch.classList.remove('highlight'));
    }
    
    function startSpinAnimation() {
        if (isSpinning) return;
        isSpinning = true;
        spinButton.disabled = true;
        
        const extraFullTurns = 8 + Math.floor(Math.random() * 12);
        const randomOffset = Math.random() * 360;
        const finalRotation = currentRotation + (extraFullTurns * 360) + randomOffset;
        spinFinalRotation = finalRotation;
        spinStartRotation = currentRotation;
        const startTime = performance.now();
        
        function animateSpin(now) {
            const elapsed = now - startTime;
            let t = Math.min(1, elapsed / spinDuration);
            const easeOut = 1 - Math.pow(1 - t, 3);
            const newRot = spinStartRotation + (spinFinalRotation - spinStartRotation) * easeOut;
            currentRotation = newRot;
            drawWheel(currentRotation);
            if (t < 1) {
                animationFrame = requestAnimationFrame(animateSpin);
            } else {
                currentRotation = spinFinalRotation % 360;
                drawWheel(currentRotation);
                const prize = getCurrentWinByRotation(currentRotation);
                selectedPrize = prize;
                updateWinDisplay(prize);
                updateSegmentsList();
                isSpinning = false;
                spinButton.disabled = false;
                cancelAnimationFrame(animationFrame);
                animationFrame = null;
                setTimeout(() => {
                    if (!isSpinning && winEmojiSpan) {
                        if (currentWheelIndex === 0) winEmojiSpan.innerHTML = "⚔️🎯";
                        else if (currentWheelIndex === 1) winEmojiSpan.innerHTML = "🎭✨";
                        else if (currentWheelIndex === 2) winEmojiSpan.innerHTML = "🔫✨";
                        else if (currentWheelIndex === 3) winEmojiSpan.innerHTML = "🔫⚡";
                        else if (currentWheelIndex === 4) winEmojiSpan.innerHTML = "⚡🎮";
                        else winEmojiSpan.innerHTML = "✨🎲";
                    }
                }, 1000);
            }
        }
        if (animationFrame) cancelAnimationFrame(animationFrame);
        animationFrame = requestAnimationFrame(animateSpin);
    }
    
    function onSpinClick() {
        if (isSpinning) return;
        startSpinAnimation();
    }
    
    function buildWheelSelector() {
        wheelSelectorDiv.innerHTML = "";
        const wheelIcons = ["🎯", "🎭", "🔫", "🔫", "⚡"];
        const wheelNames = ["Челленджи", "Агенты", "Пистолеты", "Всё оружие", "Способности"];
        for (let i = 0; i < WHEELS_DATA.length; i++) {
            const card = document.createElement('div');
            card.className = 'wheel-card';
            if (i === currentWheelIndex) card.classList.add('active');
            card.innerHTML = `<div>${wheelIcons[i]}</div><span>${i+1}</span>`;
            card.addEventListener('click', (e) => {
                e.stopPropagation();
                if (isSpinning) return;
                if (currentWheelIndex === i) return;
                currentWheelIndex = i;
                currentRotation = 0;
                drawWheel(currentRotation);
                refreshUIForCurrentWheel();
                document.querySelectorAll('.wheel-card').forEach((c, idx) => {
                    if (idx === i) c.classList.add('active');
                    else c.classList.remove('active');
                });
                selectedPrize = "";
                winResultText.innerText = "Нажми ИГРАТЬ";
                if (i === 0) winEmojiSpan.innerHTML = "🎯";
                else if (i === 1) winEmojiSpan.innerHTML = "🎭";
                else if (i === 2 || i === 3) winEmojiSpan.innerHTML = "🔫";
                else if (i === 4) winEmojiSpan.innerHTML = "⚡";
                else winEmojiSpan.innerHTML = "✨";
            });
            wheelSelectorDiv.appendChild(card);
        }
    }
    
    function initCanvas() {
        canvas.width = 500;
        canvas.height = 500;
        canvas.style.width = "100%";
        canvas.style.maxWidth = "500px";
        drawWheel(currentRotation);
    }
    
    window.addEventListener('resize', () => {
        if (!isSpinning) drawWheel(currentRotation);
    });
    
    function init() {
        buildWheelSelector();
        initCanvas();
        refreshUIForCurrentWheel();
        spinButton.addEventListener('click', onSpinClick);
        drawWheel(0);
    }
    
    init();