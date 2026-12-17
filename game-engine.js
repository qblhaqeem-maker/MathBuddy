// ==========================================
// MATHBUDDY - CANDY CRUSH ENGINE (LEVELS & BOOSTERS)
// ==========================================

const GAME_STORAGE_KEY = "mathbuddy_game_progress_v1";

// Default player game state
const defaultGameState = {
  currentLevel: 1,
  unlockedLevel: 1,
  stars: {},
  boosters: {
    magnet: 3,  // 🧲 Auto-places 1 correct item
    magic: 2,   // 🪄 Auto-fills target
    hint: 3     // 💡 Triggers instant AI solution hint
  }
};

function getGameState() {
  const saved = localStorage.getItem(GAME_STORAGE_KEY);
  if (!saved) return { ...defaultGameState, boosters: { ...defaultGameState.boosters } };
  
  const parsed = JSON.parse(saved);
  // Migrate old 'hammer' key to 'magnet' if present
  if (parsed.boosters && parsed.boosters.magnet === undefined) {
    parsed.boosters.magnet = parsed.boosters.hammer ?? 3;
    delete parsed.boosters.hammer;
    saveGameState(parsed);
  }
  return parsed;
}

function saveGameState(state) {
  localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(state));
}

// 1. Star Rating Calculation
function calculateStars(attempts, targetItems, actualItems) {
  if (attempts === 1 && actualItems === targetItems) return 3; // Perfect
  if (attempts <= 2) return 2;
  return 1;
}

// 2. Consume a Booster
function useBooster(type) {
  const state = getGameState();
  if (state.boosters[type] > 0) {
    state.boosters[type] -= 1;
    saveGameState(state);
    updateBoosterUI();
    if (typeof playClickSound === 'function') playClickSound();
    return true;
  }
  alert(localStorage.getItem('app_lang') === 'en' ? "Out of this booster!" : "Booster ini telah habis!");
  return false;
}

// 3. Complete Level & Unlock Next Stage
function completeStage(levelIdx, starsEarned) {
  const state = getGameState();
  
  // Save highest stars
  const previousStars = state.stars[levelIdx] || 0;
  if (starsEarned > previousStars) {
    state.stars[levelIdx] = starsEarned;
  }

  // Unlock next stage if this was the highest unlocked
  if (levelIdx + 1 > state.unlockedLevel) {
    state.unlockedLevel = levelIdx + 1;
    // Reward player with a bonus booster for clearing new stage
    state.boosters.magic += 1;
  }

  saveGameState(state);
}

// 4. Update Booster Buttons UI
function updateBoosterUI() {
  const state = getGameState();
  const magnetCount = document.getElementById("count-magnet");
  const magicCount = document.getElementById("count-magic");
  const hintCount = document.getElementById("count-hint");

  if (magnetCount) magnetCount.textContent = state.boosters.magnet;
  if (magicCount) magicCount.textContent = state.boosters.magic;
  if (hintCount) hintCount.textContent = state.boosters.hint;
}

document.addEventListener("DOMContentLoaded", updateBoosterUI);