// ===== Game Configuration =====
const SPEED_KM_PER_SECOND = 170; // 보이저 10배 속도
const UPDATE_INTERVAL = 50; // 50ms마다 업데이트 (더 부드러운 애니메이션)

// 천체 데이터
const celestialBodies = [
    {
        name: "달",
        nameEn: "Moon",
        distance: 384400, // km
        image: "images/Moon.png",
        fact: "달은 지구의 유일한 자연 위성으로, 약 45억 년 전 거대한 천체 충돌로 형성된 것으로 알려져 있습니다. 조수간만의 차이를 만들고 지구의 자전축을 안정화해, 지구에 생명이 정착하는 데 중요한 역할을 했습니다. 1969년 아폴로 11호를 통해 인류가 처음 도달한, 유일하게 인간이 직접 방문한 천체이기도 합니다."
    },
    {
        name: "금성",
        nameEn: "Venus",
        distance: 41000000, // km
        image: "images/Venus.jpg",
        fact: "금성은 크기와 구성 면에서 지구와 매우 비슷해 *지구의 쌍둥이 행성*이라 불립니다. 하지만 두꺼운 이산화탄소 대기 때문에 극심한 온실효과가 발생해, 태양계에서 가장 뜨거운 행성이 되었습니다. 이는 기후 변화가 행성 환경을 어떻게 극단적으로 바꿀 수 있는지 보여주는 대표적인 사례입니다. "
    },
    {
        name: "화성",
        nameEn: "Mars",
        distance: 78000000, // km
        image: "images/Mars.png",
        fact: "화성은 표면이 붉게 보여 **‘붉은 행성’**이라 불립니다. 과거에는 강과 바다가 있었던 흔적이 발견되어, 생명 존재 가능성 연구의 중심에 있는 행성입니다. 현재도 여러 탐사선이 활동 중이며, 인류의 첫 화성 이주 후보지로 가장 주목받고 있습니다. "
    },
    {
        name: "태양",
        nameEn: "Sun",
        distance: 149600000, // km
        image: "images/Sun.png",
        fact: "태양은 태양계 질량의 99.8%를 차지하는 중심 별로, 모든 행성의 궤도와 생명 활동의 근원이 됩니다. 태양 내부에서는 수소 핵융합 반응이 일어나 막대한 에너지를 방출하며, 이 에너지가 없었다면 지구의 생명도 존재할 수 없었을 것입니다."
    },
    {
        name: "수성",
        nameEn: "Mercury",
        distance: 170000000, // km
        image: "images/Mercury.png",
        fact: "수성입니다.두꺼운 이산화탄성이 되었습니다. 이는 기후 변화가 행성 환경을 어떻게 극단적으로 바꿀 수 있는지 보여주는 대표적인 사례입니다. "
    },    
    {
        name: "목성",
        nameEn: "Jupiter",
        distance: 628000000, // km
        image: "images/Jupiter.png",
        fact: "목성은 태양계에서 가장 큰 행성으로, 강력한 중력으로 소행성들을 끌어당겨 내행성을 보호하는 방패 역할을 합니다. 대적점이라 불리는 거대한 폭풍은 수백 년간 지속되고 있으며, 행성 기상 현상의 극단적인 예로 연구되고 있습니다. "
    },    
    {
        name: "토성",
        nameEn: "Saturn",
        distance: 1275000000, // km
        image: "images/Saturn.png",
        fact: "토성은 아름다운 고리 시스템으로 유명하지만, 사실 이 고리는 얼음과 암석 조각으로 이루어진 매우 얇은 구조입니다. 밀도가 낮아 물에 띄울 수 있을 정도라는 농담도 있을 만큼 독특한 성질을 지니며, 행성 형성과 위성 시스템 연구의 핵심 대상입니다."
    },
    {
        name: "천왕성",
        nameEn: "Uranus",
        distance: 2723000000, // km
        image: "images/Uranus.png",
        fact: "천왕성은 자전축이 약 98도 기울어져 옆으로 누운 채 공전하는 특이한 행성입니다. 이로 인해 극단적인 계절 변화가 발생합니다. 이러한 특성은 행성 충돌과 진화 과정을 이해하는 데 중요한 단서를 제공합니다."
    },
    {
        name: "해왕성",
        nameEn: "Neptune",
        distance: 4351000000, // km
        image: "images/Neptune.png",
        fact: "해왕성은 태양계에서 가장 강한 바람이 부는 행성으로, 시속 2,000km 이상의 폭풍이 관측됩니다. 태양에서 멀리 떨어져 있음에도 활발한 대기가 유지되는 이유는 아직 완전히 밝혀지지 않아, 미지의 물리 현상을 연구하는 대상입니다."
    },
    {
        name: "명왕성",
        nameEn: "Pluto",
        distance: 5900000000, // km
        image: "images/Pluto.png",
        fact: "명왕성은 한때 9번째 행성이었으나 현재는 왜행성으로 분류됩니다. 작지만 복잡한 지질 구조와 대기를 가지고 있어, ‘작은 천체도 충분히 역동적일 수 있다’는 인식을 바꿔놓았습니다. 이는 태양계 분류 기준을 재정립하는 계기가 되었습니다. "
    },  
    {
        name: "카이퍼벨트",
        nameEn: "Kuiper belt",
        distance: 4500000000, // km
        image: "images/kuiper_feat.png",
        fact: "태양계 끝자락에 있는 ‘얼어붙은 우주 쓰레기 띠'라고 할 수 있습니다. 행성으로 자라지 못한 얼음·돌 조각들이 모여 있는데, 이건 태양계가 태어날 때 남은 재료들이 그대로 남아 있습니다.. 단주기 혜성의 근원지로, 주기적으로 가끔 이 조각들이 안쪽으로 날아와서 우리가 보는 혜성이 되기도 합니다. 카이퍼 벨트는 과학자들에겐 태양계 탄생 과정을 그대로 간직한 타임캡슐 같은 존재라고 할 수 있습니다. 이 너머엔 이제 태양계를 벗어나게 될 것입니다. 우주 너머엔 무엇이 기다리고 있을까요? "
    }
];

// ===== Game State =====
let gameState = {
    isRunning: false,
    isPaused: false,
    currentDistance: 0,
    lastVisited: "지구",
    nextDestination: null,
    currentDestinationIndex: 0,
    lastUpdateTime: 0
};

// ===== DOM Elements =====
const elements = {
    mainScreen: document.getElementById('main-screen'),
    gameScreen: document.getElementById('game-screen'),
    startBtn: document.getElementById('start-btn'),
    distanceNumber: document.getElementById('distance-number'),
    lastDestination: document.getElementById('last-destination'),
    nextDestination: document.getElementById('next-destination'),
    progressFill: document.getElementById('progress-fill'),
    progressFrom: document.getElementById('progress-from'),
    progressTo: document.getElementById('progress-to'),
    elapsedTimer: document.getElementById('elapsed-timer'),
    boosterPack: document.getElementById('booster-pack'),
    boostIndicator: document.getElementById('boost-indicator'),
    boostTimerFill: document.getElementById('boost-timer-fill'),
    boostTrail: document.getElementById('boost-trail'),
    trailContainer: document.querySelector('.trail-container'),
    arrivalModal: document.getElementById('arrival-modal'),
    modalClose: document.getElementById('modal-close'),
    celestialImage: document.getElementById('celestial-image'),
    celestialName: document.getElementById('celestial-name'),
    celestialFact: document.getElementById('celestial-fact'),
    distanceTraveled: document.getElementById('distance-traveled')
};

// ===== Timer Variables =====
let gameStartTime = null;
let timerInterval = null;

// ===== Booster Pack Variables =====
const BOOSTER_SPAWN_MIN = 10000; // 40초즉4만
const BOOSTER_SPAWN_MAX = 50000; // 1분 30초즉9만
const BOOSTER_VISIBLE_TIME = 3000; // 3초 동안 표시
const BOOST_DURATION = 30000; // 30초 동안 부스트
const BOOST_MULTIPLIER = 10; // 10배 속도

let boosterSpawnTimeout = null;
let boosterHideTimeout = null;
let boostActive = false;
let boostEndTime = null;
let boostInterval = null;

// ===== Utility Functions =====
function formatDistance(km) {
    if (km >= 1000000) {
        return (km / 1000000).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " 백만";
    }
    return Math.floor(km).toLocaleString('ko-KR');
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return [hours, minutes, seconds]
        .map(v => v.toString().padStart(2, '0'))
        .join(':');
}

function updateTimer() {
    if (gameStartTime) {
        const elapsed = Date.now() - gameStartTime;
        elements.elapsedTimer.textContent = formatTime(elapsed);
    }
}

function calculateProgress() {
    if (gameState.currentDestinationIndex >= celestialBodies.length) {
        return 100;
    }
    
    const currentTarget = celestialBodies[gameState.currentDestinationIndex];
    const previousDistance = gameState.currentDestinationIndex > 0 
        ? celestialBodies[gameState.currentDestinationIndex - 1].distance 
        : 0;
    
    const segmentDistance = currentTarget.distance - previousDistance;
    const traveledInSegment = gameState.currentDistance - previousDistance;
    
    return Math.min((traveledInSegment / segmentDistance) * 100, 100);
}

// ===== Screen Management =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ===== Modal Management =====
function showArrivalModal(celestialBody) {
    elements.celestialImage.src = celestialBody.image;
    elements.celestialImage.alt = celestialBody.name;
    elements.celestialName.textContent = celestialBody.name;
    elements.celestialFact.textContent = celestialBody.fact;
    elements.distanceTraveled.textContent = formatDistance(celestialBody.distance) + " km";
    
    elements.arrivalModal.classList.add('active');
    gameState.isPaused = true;
}

function hideArrivalModal() {
    elements.arrivalModal.classList.remove('active');
    gameState.isPaused = false;
    gameState.lastUpdateTime = 0; // 타이밍 리셋 (0%부터 정확히 시작하도록)
    
    // 다음 목적지로 업데이트
    if (gameState.currentDestinationIndex < celestialBodies.length) {
        gameState.lastVisited = celestialBodies[gameState.currentDestinationIndex].name;
        gameState.currentDestinationIndex++;
        
        if (gameState.currentDestinationIndex < celestialBodies.length) {
            gameState.nextDestination = celestialBodies[gameState.currentDestinationIndex];
            elements.lastDestination.textContent = gameState.lastVisited;
            elements.nextDestination.textContent = gameState.nextDestination.name;
            
            // Progress bar 라벨 업데이트 (현재 구간 표시)
            elements.progressFrom.textContent = gameState.lastVisited;
            elements.progressTo.textContent = gameState.nextDestination.name;
            // Progress bar 0%부터 시작 (transition 없이 즉시 적용)
            elements.progressFill.style.transition = 'none';
            elements.progressFill.style.width = "0%";
            elements.progressFill.offsetWidth; // 리플로우 강제
            elements.progressFill.style.transition = '';
        } else {
            // 모든 천체 방문 완료
            elements.lastDestination.textContent = gameState.lastVisited;
            elements.nextDestination.textContent = "무한한 우주...";
            elements.progressFrom.textContent = gameState.lastVisited;
            elements.progressTo.textContent = "∞";
            elements.progressFill.style.width = "100%";
        }
    }
}

// ===== Booster Pack Functions =====
function getRandomSpawnTime() {
    return Math.random() * (BOOSTER_SPAWN_MAX - BOOSTER_SPAWN_MIN) + BOOSTER_SPAWN_MIN;
}

function spawnBoosterPack() {
    if (!gameState.isRunning) return;
    
    // 게임 화면 영역 기준으로 위치 계산
    const gameScreen = elements.gameScreen;
    const rect = gameScreen.getBoundingClientRect();
    
    const padding = 80;
    const boosterSize = 60;
    
    // 게임 화면 내부에서 랜덤 위치 (상대 좌표)
    const maxX = rect.width - padding * 2 - boosterSize;
    const maxY = rect.height - padding * 2 - boosterSize;
    const randomX = Math.random() * maxX + padding;
    const randomY = Math.random() * maxY + padding;
    
    // 부스터팩 위치 설정 및 표시 (게임 화면 내 상대 위치)
    elements.boosterPack.style.left = randomX + 'px';
    elements.boosterPack.style.top = randomY + 'px';
    elements.boosterPack.classList.remove('hidden', 'fade-out');
    
    // 3초 후 사라짐
    boosterHideTimeout = setTimeout(() => {
        hideBoosterPack();
    }, BOOSTER_VISIBLE_TIME);
    
    // 다음 부스터팩 스폰 예약
    scheduleNextBooster();
}

function hideBoosterPack() {
    elements.boosterPack.classList.add('fade-out');
    setTimeout(() => {
        elements.boosterPack.classList.add('hidden');
        elements.boosterPack.classList.remove('fade-out');
    }, 500);
}

function collectBoosterPack() {
    // 이미 부스트 중이면 시간 연장
    if (boostActive) {
        boostEndTime = Date.now() + BOOST_DURATION;
    } else {
        activateBoost();
    }
    
    // 부스터팩 즉시 숨김
    clearTimeout(boosterHideTimeout);
    elements.boosterPack.classList.add('hidden');
}

function activateBoost() {
    boostActive = true;
    boostEndTime = Date.now() + BOOST_DURATION;
    
    // 부스트 인디케이터 표시
    elements.boostIndicator.classList.remove('hidden');
    elements.boostTimerFill.style.width = '100%';
    
    // 부스트 트레일 활성화 (빨간색 9줄)
    elements.trailContainer.style.display = 'none';
    elements.boostTrail.classList.add('active');
    
    // 부스트 타이머 업데이트
    boostInterval = setInterval(updateBoostTimer, 100);
}

function updateBoostTimer() {
    if (!boostActive) return;
    
    const remaining = boostEndTime - Date.now();
    
    if (remaining <= 0) {
        deactivateBoost();
        return;
    }
    
    // 타이머 바 업데이트
    const percentage = (remaining / BOOST_DURATION) * 100;
    elements.boostTimerFill.style.width = percentage + '%';
}

function deactivateBoost() {
    boostActive = false;
    boostEndTime = null;
    
    if (boostInterval) {
        clearInterval(boostInterval);
        boostInterval = null;
    }
    
    elements.boostIndicator.classList.add('hidden');
    
    // 부스트 트레일 비활성화, 일반 트레일 복원
    elements.boostTrail.classList.remove('active');
    elements.trailContainer.style.display = 'flex';
}

function scheduleNextBooster() {
    if (boosterSpawnTimeout) {
        clearTimeout(boosterSpawnTimeout);
    }
    
    const nextSpawnTime = getRandomSpawnTime();
    boosterSpawnTimeout = setTimeout(spawnBoosterPack, nextSpawnTime);
}

function getCurrentSpeed() {
    return boostActive ? SPEED_KM_PER_SECOND * BOOST_MULTIPLIER : SPEED_KM_PER_SECOND;
}

function cleanupBooster() {
    if (boosterSpawnTimeout) clearTimeout(boosterSpawnTimeout);
    if (boosterHideTimeout) clearTimeout(boosterHideTimeout);
    if (boostInterval) clearInterval(boostInterval);
    
    boostActive = false;
    boostEndTime = null;
    elements.boosterPack.classList.add('hidden');
    elements.boostIndicator.classList.add('hidden');
    elements.boostTrail.classList.remove('active');
    elements.trailContainer.style.display = 'flex';
}

// ===== Game Logic =====
function updateGame(timestamp) {
    if (!gameState.isRunning) return;
    
    if (!gameState.isPaused) {
        // 시간 기반 거리 계산
        if (gameState.lastUpdateTime === 0) {
            gameState.lastUpdateTime = timestamp;
        }
        
        const deltaTime = (timestamp - gameState.lastUpdateTime) / 1000; // 초 단위
        gameState.lastUpdateTime = timestamp;
        
        // 거리 업데이트 (부스트 적용)
        gameState.currentDistance += getCurrentSpeed() * deltaTime;
        
        // UI 업데이트
        elements.distanceNumber.textContent = formatDistance(gameState.currentDistance);
        elements.progressFill.style.width = calculateProgress() + '%';
        
        // 천체 도착 체크
        if (gameState.currentDestinationIndex < celestialBodies.length) {
            const currentTarget = celestialBodies[gameState.currentDestinationIndex];
            if (gameState.currentDistance >= currentTarget.distance) {
                gameState.currentDistance = currentTarget.distance;
                elements.distanceNumber.textContent = formatDistance(gameState.currentDistance);
                showArrivalModal(currentTarget);
            }
        }
    } else {
        // 일시정지 중일 때 lastUpdateTime 리셋
        gameState.lastUpdateTime = 0;
    }
    
    requestAnimationFrame(updateGame);
}

function startGame() {
    // 기존 타이머 정리
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // 부스터 정리
    cleanupBooster();
    
    // 게임 상태 초기화
    gameState = {
        isRunning: true,
        isPaused: false,
        currentDistance: 0,
        lastVisited: "지구",
        nextDestination: celestialBodies[0],
        currentDestinationIndex: 0,
        lastUpdateTime: 0
    };
    
    // 타이머 시작
    gameStartTime = Date.now();
    elements.elapsedTimer.textContent = "00:00:00";
    timerInterval = setInterval(updateTimer, 1000); // 1초마다 업데이트 (모달 떠도 계속 동작)
    
    // UI 초기화
    elements.distanceNumber.textContent = "0";
    elements.lastDestination.textContent = "지구";
    elements.nextDestination.textContent = celestialBodies[0].name;
    elements.progressFill.style.width = "0%";
    elements.progressFrom.textContent = "지구";
    elements.progressTo.textContent = celestialBodies[0].name;
    
    // 화면 전환
    showScreen('game-screen');
    
    // 부스터팩 스폰 시작
    scheduleNextBooster();
    
    // 게임 루프 시작
    requestAnimationFrame(updateGame);
}

// ===== Event Listeners =====
elements.startBtn.addEventListener('click', startGame);
elements.modalClose.addEventListener('click', hideArrivalModal);
elements.boosterPack.addEventListener('click', collectBoosterPack);

// ESC 키로 모달 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elements.arrivalModal.classList.contains('active')) {
        hideArrivalModal();
    }
});

// 모달 배경 클릭으로 닫기 방지 (X 버튼만으로 닫기)
elements.arrivalModal.addEventListener('click', (e) => {
    if (e.target === elements.arrivalModal) {
        // 배경 클릭 시 아무 동작 안함 (X 버튼으로만 닫기)
    }
});

// ===== Initialize =====
console.log('Beyond the Universe - Game Loaded');
console.log(`Speed: ${SPEED_KM_PER_SECOND} km/s (10x Voyager speed)`);
console.log(`Estimated time to Moon: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Venus: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Mars: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Sun: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Mercury: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Jupiter: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Saturn: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Uranus: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Neptune: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);
console.log(`Estimated time to Pluto: ${Math.round(celestialBodies[0].distance / SPEED_KM_PER_SECOND / 60)} minutes`);


