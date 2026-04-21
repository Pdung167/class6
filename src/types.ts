export type SubjectId = 'math' | 'physics' | 'chemistry' | 'literature' | 'english' | 'chinese' | 'biology' | 'history' | 'geography' | 'civics' | 'informatics' | 'technology' | 'music' | 'art';

export type JobType = 'Novice' | 'Logician' | 'Sage' | 'Wordsmith' | 'Guardian' | 'Explorer';

export const JOB_DATA: Record<JobType, { name: string, description: string, statsBonus: Partial<Stats>, icon: string, primarySubject: SubjectId[] }> = {
  Novice: { 
    name: 'Tập Sự', 
    description: 'Người mới bắt đầu hành trình chinh phục tri thức.', 
    statsBonus: {}, 
    icon: 'Shield',
    primarySubject: []
  },
  Logician: { 
    name: 'Nhà Logic Học', 
    description: 'Bậc thầy của những con số và quy luật chính xác.', 
    statsBonus: { attack: 1.2, speed: 1.1 }, 
    icon: 'Calculator',
    primarySubject: ['math', 'informatics']
  },
  Sage: { 
    name: 'Hiền Triết', 
    description: 'Thấu hiểu mọi quy luật của tự nhiên và vũ trụ.', 
    statsBonus: { defense: 1.2, health: 1.1 }, 
    icon: 'FlaskConical',
    primarySubject: ['physics', 'chemistry', 'biology']
  },
  Wordsmith: { 
    name: 'Bậc Thầy Ngôn Từ', 
    description: 'Sử dụng sức mạnh của ngôn ngữ để xoay chuyển cục diện.', 
    statsBonus: { agility: 1.3 }, 
    icon: 'Languages',
    primarySubject: ['literature', 'english', 'chinese']
  },
  Guardian: { 
    name: 'Vệ Binh Di Sản', 
    description: 'Bảo vệ những giá trị lịch sử và đạo đức trường tồn.', 
    statsBonus: { defense: 1.5 }, 
    icon: 'History',
    primarySubject: ['history', 'civics']
  },
  Explorer: { 
    name: 'Nhà Thám Hiểm', 
    description: 'Khám phá thế giới và những vùng đất mới.', 
    statsBonus: { speed: 1.5 }, 
    icon: 'Globe',
    primarySubject: ['geography', 'technology']
  }
};

export type EquipmentSlot = 
  | 'head' 
  | 'neck' 
  | 'shoulders'
  | 'torso'
  | 'hands'
  | 'armRight'
  | 'armLeft'
  | 'waist'
  | 'legs'
  | 'legRight'
  | 'legLeft'
  | 'feet'
  | 'mainHand' 
  | 'offHand';

export enum Rarity {
  COMMON = 'common',
  UNCOMMON = 'uncommon',
  RARE = 'rare',
  EPIC = 'epic',
  LEGENDARY = 'legendary'
}

export const RARITY_DATA = {
  [Rarity.COMMON]: { label: 'Thường', color: '#94a3b8', statLines: 1 },
  [Rarity.UNCOMMON]: { label: 'Bất thường', color: '#22c55e', statLines: 2 },
  [Rarity.RARE]: { label: 'Hiếm', color: '#3b82f6', statLines: 3 },
  [Rarity.EPIC]: { label: 'Sử thi', color: '#a855f7', statLines: 4 },
  [Rarity.LEGENDARY]: { label: 'Huyền thoại', color: '#eab308', statLines: 5 },
};

export interface Stats {
  attack: number;
  speed: number;
  agility: number;
  defense: number;
  health: number;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'consumable' | 'key' | 'equipment';
  slot?: EquipmentSlot;
  baseStats?: Partial<Stats>;
}

export interface ShopItem {
  id: string;
  itemId: string; // References ITEMS constants
  price: number;
  stock: number; // -1 for infinite
  rarity?: Rarity;
  nameOverride?: string;
  descriptionOverride?: string;
  customStats?: Partial<Stats>;
}

export interface ItemInstance {
  instanceId: string;
  itemId: string;
  rarity: Rarity;
  stats: Stats;
}

export interface Hint {
  tier: 1 | 2 | 3;
  text: string;
  manaCost: number;
}

export interface Question {
  id: string;
  chapterId: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  rewardXp: number;
  hints?: Hint[];
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  lesson: string; // Detailed teaching content
  content: string; // Story epilogue content
  requiredLevel: number;
  subjectId: SubjectId;
  isUnlocked: boolean;
}

export interface Mastery {
  subjectId: SubjectId;
  level: number; // 0 - 100
  xp: number;
  unlockedSkills: string[];
}

export interface Guild {
  id: string;
  name: string;
  description: string;
  members: string[]; // List of userIds
  totalMastery: number;
  icon: string;
}

export interface Monster {
  id: string;
  name: string;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  rewardPoints: number;
  rewardXp: number;
  level?: number;
  icon: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  manaCost: number;
  type: 'damage' | 'heal' | 'buff' | 'control';
  effect: (playerStats: Stats, monsterStats: any) => { pDamage?: number, mDamage?: number, heal?: number, freeze?: boolean, buff?: Partial<Stats> };
}

export interface Pet {
  id: string;
  name: string;
  subjectId: SubjectId;
  level: number;
  xp: number;
  maxXp: number;
  icon: string;
  bonus: Partial<Stats>;
}

export interface DailyQuest {
  id: string;
  title: string;
  target: number;
  current: number;
  reward: { type: 'xp' | 'points' | 'item', amount: number, itemId?: string };
  isCompleted: boolean;
  isClaimed: boolean;
}

export interface GameState {
  player: {
    name: string;
    level: number;
    xp: number;
    maxXp: number;
    hp: number;
    maxHp: number;
    mana: number;
    maxMana: number;
    inventory: ItemInstance[];
    equipped: Partial<Record<EquipmentSlot, string | null>>; // instanceId
    starPoints: number; // For parent rewards
    job: JobType;
    jobLevels: Record<JobType, number>;
    skillLevels: Record<SubjectId, number>; // Cây kỹ năng cho từng môn học
    unlockedSkills: string[];
    activePetId: string | null;
    pets: Pet[];
    dailyQuests: DailyQuest[];
    streak: number;
    lastLoginDate: string | null;
    attributes: Stats;
    attributePoints: number;
    mastery: Record<SubjectId, Mastery>; // Thêm trường mastery
    guildId: string | null; // Thêm trường guildId
  };
  unlockedSubjects: SubjectId[];
  completedChapters: string[]; // chapter ids
  currentChapterId: string | null;
}
