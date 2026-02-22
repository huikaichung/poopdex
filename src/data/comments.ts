// Funny comments for different poop types and situations

import { BristolType } from '../types';

// Comments by Bristol type
export const BRISTOL_COMMENTS: Record<BristolType, string[]> = {
  1: [
    "這些小傢伙比較害羞，需要多喝水才會順暢出場！",
    "看起來你的腸道在玩俄羅斯方塊，但卡關了。",
    "便秘界的堅果派對！多吃點纖維吧～",
    "Rabbit mode activated 🐰",
    "Your gut is playing hard to get. Drink more water!",
  ],
  2: [
    "快到了！再多一點水和蔬菜就完美了。",
    "有點結實，像在做重訓的便便。",
    "Almost there! A bit more fiber and you're golden.",
    "Your poop is working out, but forgot to stretch.",
  ],
  3: [
    "不錯喔！再滑順一點就滿分了。",
    "Good job! Surface cracks are just character lines.",
    "8/10，加點水果會更完美！",
    "Nice work! Your gut is almost there.",
  ],
  4: [
    "完美的便便！你的腸道值得一座獎盃 🏆",
    "THE PERFECT POOP! Screenshot this moment!",
    "黃金標準！你今天可以驕傲了。",
    "This is what dreams are made of. Literally.",
    "Chef's kiss 👨‍🍳💋 Perfection!",
    "Your gut is operating at peak performance!",
  ],
  5: [
    "輕飄飄的～可能需要多一點纖維。",
    "Soft bois! Maybe add some whole grains?",
    "有點太 chill 了，纖維可以幫忙固定。",
  ],
  6: [
    "哇！有點急躁喔，慢慢來～",
    "Your gut is having a moment. Stay hydrated!",
    "Mudslide warning ⚠️ Take it easy today.",
    "腸道在開派對，但音樂太吵了。",
  ],
  7: [
    "緊急狀況！多喝水，好好休息。",
    "MAYDAY MAYDAY! Hydration station needed!",
    "Your gut hit the emergency exit. Rest up!",
    "Water slide mode: ON 💦",
    "建議今天別離馬桶太遠...",
  ],
};

// Special item comments
export const SPECIAL_ITEM_COMMENTS: Record<string, string[]> = {
  '金針菇': [
    "See you tomorrow! 👋",
    "明天見！金針菇永遠不說再見。",
    "The mushroom that keeps on giving.",
    "Hello old friend, we meet again.",
    "金針菇：我還會回來的！",
  ],
  '玉米': [
    "玉米粒：任務失敗，我們下次再來！",
    "Corn: The undefeated champion! 🌽",
    "Some things just weren't meant to be digested.",
    "玉米的勝利，腸道的遺憾。",
    "Corn survived the journey. Respect.",
  ],
  '辣椒': [
    "BURN BABY BURN 🔥",
    "辣進去，辣出來。守恆定律。",
    "Your butt is sending a strongly-worded letter.",
    "Spice level: Exit wound",
    "Ring of fire achievement unlocked! 🎶",
  ],
  '芝麻': [
    "芝麻小事，不要在意～",
    "Sesame says hi from the other side!",
    "Small but mighty survivors.",
  ],
  '番茄皮': [
    "番茄皮：我就是要完整畢業！",
    "Tomato skins: The ultimate survivors.",
    "Passed with flying colors... literally.",
  ],
};

// Achievement unlock comments
export const ACHIEVEMENT_COMMENTS = {
  firstPoop: [
    "歡迎加入 PoopDex！你的第一份報告！",
    "Welcome to the club! Your gut journey begins!",
  ],
  perfectPoop: [
    "傳說中的 Type 4！你做到了！",
    "THE GOLDEN STANDARD! Screenshot this!",
  ],
  weekStreak: [
    "連續一週紀錄！你的腸道會感謝你！",
    "7 days in a row! Your gut is loving the attention!",
  ],
  collector: [
    "收集了 50% 的圖鑑！便便大師！",
    "Halfway there! True Poop Collector!",
  ],
  earlyBird: [
    "早起的便便蟲！5AM club!",
    "Morning poop = Morning glory! ☀️",
  ],
};

// Random encouragements
export const ENCOURAGEMENTS = [
  "每一次上廁所都是了解自己身體的機會！",
  "Healthy gut, happy life!",
  "You're doing great, keep tracking!",
  "腸道健康，從今天開始！",
  "Remember: Every poop tells a story.",
  "Your gut bacteria are cheering for you!",
  "便便不可恥，健康最重要！",
];

/**
 * Get a random comment for a Bristol type
 */
export function getRandomBristolComment(type: BristolType): string {
  const comments = BRISTOL_COMMENTS[type];
  return comments[Math.floor(Math.random() * comments.length)];
}

/**
 * Get a random comment for a special item
 */
export function getSpecialItemComment(item: string): string | null {
  const comments = SPECIAL_ITEM_COMMENTS[item];
  if (!comments) return null;
  return comments[Math.floor(Math.random() * comments.length)];
}
