/* ==========================================================================
   MATHBUDDY GAMIFICATION ENGINE: STARS, QUESTS & TROPHIES
   ========================================================================== */
const Gamification = (function () {
  const QUEST_KEY = "MATH_DAILY_QUESTS";
  const TROPHY_KEY = "MATH_ACHIEVEMENTS";
  const STREAK_KEY = "MATH_DAILY_STREAK";

  // --- 1. DYNAMIC STAR RATING EVALUATOR ---
  // Calculates stars based on student precision:
  // ⭐⭐⭐ (3 Stars): Solved on 1st attempt without boosters.
  // ⭐⭐   (2 Stars): Solved with 1-2 wrong attempts OR used Hint/Magnet.
  // ⭐     (1 Star) : Solved using Magic Wand auto-complete or >2 retries.
  function evaluateStars(wrongAttempts, usedMagicWand, usedOtherBoosters) {
    if (usedMagicWand || wrongAttempts > 2) {
      return 1;
    }
    if (wrongAttempts > 0 || usedOtherBoosters) {
      return 2;
    }
    return 3;
  }

  // --- 2. DAILY QUESTS SYSTEM (Refreshes Daily at 00:00) ---
  const QUEST_POOL = [
    { id: "q_money_2", desc_ms: "Selesaikan 2 misi wang", desc_en: "Complete 2 money levels", target: 2, xp: 40, type: "money_clear" },
    { id: "q_frac_2", desc_ms: "Selesaikan 2 misi pecahan", desc_en: "Complete 2 fraction levels", target: 2, xp: 40, type: "frac_clear" },
    { id: "q_no_booster", desc_ms: "Dapat 3 bintang tanpa guna booster", desc_en: "Earn 3 stars with no boosters", target: 1, xp: 50, type: "perfect_star" },
    { id: "q_read_notes", desc_ms: "Buka dan baca Pusat Nota Poket", desc_en: "Open and read Pocket Notes", target: 1, xp: 20, type: "read_note" },
    { id: "q_ask_ai", desc_ms: "Tanya MathBuddy AI sebanyak 2 kali", desc_en: "Ask MathBuddy AI 2 times", target: 2, xp: 25, type: "ask_ai" }
  ];

  function getDailyQuests() {
    const today = new Date().toISOString().slice(0, 10);
    let stored = null;

    try {
      stored = JSON.parse(localStorage.getItem(QUEST_KEY));
    } catch (e) {}

    if (!stored || stored.date !== today) {
      // Pick 3 random quests for the day
      const shuffled = [...QUEST_POOL].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 3).map(q => ({
        ...q,
        progress: 0,
        claimed: false
      }));

      stored = { date: today, quests: selected };
      localStorage.setItem(QUEST_KEY, JSON.stringify(stored));
      updateStreak(today);
    }

    return stored.quests;
  }

  function reportQuestProgress(type, amount = 1) {
    const quests = getDailyQuests();
    let updated = false;

    quests.forEach(q => {
      if (q.type === type && !q.claimed) {
        q.progress = Math.min(q.target, q.progress + amount);
        updated = true;
      }
    });

    if (updated) {
      const today = new Date().toISOString().slice(0, 10);
      localStorage.setItem(QUEST_KEY, JSON.stringify({ date: today, quests }));
      window.dispatchEvent(new Event("questsUpdated"));
    }
  }

  function claimQuestReward(questId) {
    const today = new Date().toISOString().slice(0, 10);
    const quests = getDailyQuests();
    const targetQuest = quests.find(q => q.id === questId);

    if (targetQuest && targetQuest.progress >= targetQuest.target && !targetQuest.claimed) {
      targetQuest.claimed = true;
      localStorage.setItem(QUEST_KEY, JSON.stringify({ date: today, quests }));

      // Award XP
      const currentXP = Number(localStorage.getItem("mathBuddyXP")) || 0;
      localStorage.setItem("mathBuddyXP", currentXP + targetQuest.xp);

      if (typeof playCorrectSound === "function") playCorrectSound();
      window.dispatchEvent(new Event("questsUpdated"));
      window.dispatchEvent(new Event("storage"));
      return targetQuest.xp;
    }
    return 0;
  }

  function updateStreak(todayStr) {
    let streakData = { count: 1, lastDate: todayStr };
    try {
      const raw = JSON.parse(localStorage.getItem(STREAK_KEY));
      if (raw) streakData = raw;
    } catch (e) {}

    if (streakData.lastDate !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yestStr = yesterday.toISOString().slice(0, 10);

      if (streakData.lastDate === yestStr) {
        streakData.count += 1;
      } else {
        streakData.count = 1;
      }
      streakData.lastDate = todayStr;
      localStorage.setItem(STREAK_KEY, JSON.stringify(streakData));
    }
  }

  function getStreak() {
    try {
      const raw = JSON.parse(localStorage.getItem(STREAK_KEY));
      return raw ? raw.count : 1;
    } catch (e) {
      return 1;
    }
  }

  // --- 3. ACHIEVEMENT TROPHIES (Bilik Trofi) ---
  const TROPHIES = [
    { id: "t_first_step", icon: "🌱", title_ms: "Langkah Pertama", desc_ms: "Selesaikan sebarang misi pertama", test: () => (Number(localStorage.getItem("mathBuddyXP")) || 0) >= 50 },
    { id: "t_money_master", icon: "🪙", title_ms: "Jutawan Cilik", desc_ms: "Buka semua 5 aras Peta Wang", test: () => checkMapClear("MATH_SAGA_MONEY_PROGRESS") },
    { id: "t_pizza_king", icon: "🍕", title_ms: "Raja Pecahan", desc_ms: "Buka semua 5 aras Peta Pecahan", test: () => checkMapClear("MATH_SAGA_FRACTION_PROGRESS") },
    { id: "t_scholar", icon: "📖", title_ms: "Ulat Buku", desc_ms: "Buka nota rujukan pembelajaran", test: () => localStorage.getItem("MATH_READ_NOTES") === "true" },
    { id: "t_sovereign", icon: "👑", title_ms: "Maharaja Matematik", desc_ms: "Kumpul lebih daripada 1,200 XP", test: () => (Number(localStorage.getItem("mathBuddyXP")) || 0) >= 1200 }
  ];

  function checkMapClear(key) {
    try {
      const raw = JSON.parse(localStorage.getItem(key));
      return raw && raw.unlockedLevel >= 5;
    } catch (e) {
      return false;
    }
  }

  function checkTrophies() {
    let unlocked = [];
    try {
      unlocked = JSON.parse(localStorage.getItem(TROPHY_KEY)) || [];
    } catch (e) {}

    let newlyUnlocked = false;
    TROPHIES.forEach(t => {
      if (!unlocked.includes(t.id) && t.test()) {
        unlocked.push(t.id);
        newlyUnlocked = true;
      }
    });

    if (newlyUnlocked) {
      localStorage.setItem(TROPHY_KEY, JSON.stringify(unlocked));
    }
    return { all: TROPHIES, unlockedIds: unlocked };
  }

  return {
    evaluateStars,
    getDailyQuests,
    reportQuestProgress,
    claimQuestReward,
    getStreak,
    checkTrophies
  };
})();

window.Gamification = Gamification;