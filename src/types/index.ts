// PoopDex Core Types

// Bristol Stool Scale (1-7) + our fun names
export type BristolType = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface PoopAnalysis {
  id: string;
  imageUri: string;
  bristolType: BristolType;
  funName: string;           // "黃金戰士", "香蕉俠", etc.
  healthScore: number;       // 0-100
  healthStatus: 'excellent' | 'good' | 'fair' | 'concerning';
  comment: string;           // Funny AI-generated comment
  detectedItems: string[];   // "金針菇", "玉米", etc.
  analyzedAt: Date;
}

export interface PoopDexEntry {
  id: string;
  bristolType: BristolType;
  funName: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  unlocked: boolean;
  unlockedAt?: Date;
  timesFound: number;
  // Cartoon character info
  characterName: string;
  personality: string;
  catchphrase: string;
}

export interface SpecialItem {
  id: string;
  name: string;            // "金針菇", "玉米", etc.
  emoji: string;
  funnyComment: string;    // "See you tomorrow!"
  timesSpotted: number;
}

export interface UserStats {
  totalAnalyses: number;
  dexCompletion: number;   // 0-100%
  currentStreak: number;   // Days in a row
  longestStreak: number;
  healthTrend: 'improving' | 'stable' | 'declining';
  favoriteTime: string;    // Most common poop time
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  emoji: string;
  unlockedAt?: Date;
}

// Bristol Scale reference
export const BRISTOL_SCALE: Record<BristolType, {
  name: string;
  funName: string;
  description: string;
  health: string;
  emoji: string;
}> = {
  1: {
    name: 'Type 1',
    funName: '堅果軍團',
    description: '分離的硬塊，像堅果',
    health: '嚴重便秘',
    emoji: '🥜',
  },
  2: {
    name: 'Type 2',
    funName: '香腸石頭',
    description: '香腸狀但表面凹凸不平',
    health: '輕微便秘',
    emoji: '🪨',
  },
  3: {
    name: 'Type 3',
    funName: '裂紋香腸',
    description: '香腸狀但表面有裂紋',
    health: '正常',
    emoji: '🌭',
  },
  4: {
    name: 'Type 4',
    funName: '完美香蕉',
    description: '香腸或蛇狀，光滑柔軟',
    health: '理想狀態',
    emoji: '🍌',
  },
  5: {
    name: 'Type 5',
    funName: '軟泡泡',
    description: '柔軟的塊狀，邊緣清晰',
    health: '缺乏纖維',
    emoji: '🫧',
  },
  6: {
    name: 'Type 6',
    funName: '泥漿怪',
    description: '蓬鬆的碎片，邊緣不規則',
    health: '輕微腹瀉',
    emoji: '💩',
  },
  7: {
    name: 'Type 7',
    funName: '水龍捲',
    description: '水狀，無固體',
    health: '腹瀉',
    emoji: '💧',
  },
};
