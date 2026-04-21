import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { GameState, SubjectId, ItemInstance, EquipmentSlot, Stats, Rarity, RARITY_DATA, ShopItem, JobType, JOB_DATA, Mastery } from '../types';
import { INITIAL_XP_FOR_LEVEL, ITEMS, CHAPTERS } from '../constants';
import { auth, db, signInWithGoogle } from './firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot, collection, query, updateDoc, increment, addDoc, deleteDoc } from 'firebase/firestore';

interface GameContextType {
  gameState: GameState;
  user: User | null;
  loading: boolean;
  shopItems: ShopItem[];
  isAdmin: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  gainXp: (amount: number, subject?: SubjectId) => void;
  gainPoints: (amount: number) => void;
  takeDamage: (amount: number) => void;
  heal: (amount: number) => void;
  gainMana: (amount: number) => void;
  useMana: (amount: number) => boolean;
  useHint: (questionId: string, hintTier: 1 | 2 | 3) => string | null;
  unlockSubject: (id: SubjectId) => void;
  completeChapter: (id: string, subjectId: SubjectId) => void;
  addItem: (id: string, rarity?: Rarity) => void;
  equipItem: (instanceId: string) => void;
  unequipSlot: (slot: EquipmentSlot) => void;
  discardItem: (instanceId: string) => void;
  changeJob: (job: JobType) => void;
  buyShopItem: (shopItem: ShopItem) => Promise<void>;
  claimQuestReward: (questId: string) => void;
  allocateAttribute: (attribute: keyof Stats) => void;
  setActivePet: (petId: string | null) => void;
  updateQuestProgress: (type: 'combat' | 'lesson' | 'answer', amount: number) => void;
  // Admin Actions
  addShopItem: (item: Partial<ShopItem>) => Promise<void>;
  removeShopItem: (id: string) => Promise<void>;
  resetGame: () => Promise<void>;
}

const defaultJobLevels: Record<JobType, number> = {
  Novice: 1,
  Logician: 0,
  Sage: 0,
  Wordsmith: 0,
  Guardian: 0,
  Explorer: 0,
};

const defaultState: GameState = {
  player: {
    name: 'Hiệp Sĩ Bé',
    level: 1,
    xp: 0,
    maxXp: INITIAL_XP_FOR_LEVEL,
    hp: 100,
    maxHp: 100,
    mana: 50,
    maxMana: 100,
    inventory: [],
    equipped: {},
    starPoints: 0,
    job: 'Novice',
    jobLevels: defaultJobLevels,
    skillLevels: {} as Record<SubjectId, number>,
    unlockedSkills: ['math-freeze', 'aura-wisdom'],
    activePetId: null,
    pets: [
      { id: 'owl-1', name: 'Cú Hiền Triết', subjectId: 'literature', level: 1, xp: 0, maxXp: 100, icon: '🦉', bonus: { agility: 5 } },
      { id: 'robot-1', name: 'Robot Turing', subjectId: 'math', level: 1, xp: 0, maxXp: 100, icon: '🤖', bonus: { attack: 5 } }
    ],
    dailyQuests: [
      { id: 'q1', title: 'Giải 3 câu Toán', target: 3, current: 0, reward: { type: 'points', amount: 50 }, isCompleted: false, isClaimed: false },
      { id: 'q2', title: 'Hoàn thành 1 bài học', target: 1, current: 0, reward: { type: 'xp', amount: 100 }, isCompleted: false, isClaimed: false }
    ],
    streak: 0,
    lastLoginDate: null,
    attributes: { attack: 1, defense: 1, speed: 1, agility: 1, health: 1 },
    attributePoints: 0,
    mastery: {} as Record<SubjectId, Mastery>,
    guildId: null,
  },
  unlockedSubjects: ['math'],
  completedChapters: [],
  currentChapterId: 'ch1',
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(defaultState);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);
  const [admins, setAdmins] = useState<string[]>([]);

  const isAdmin = useMemo(() => {
    if (!user) return false;
    return user.email === 'quangdung167@gmail.com' || admins.includes(user.uid);
  }, [user, admins]);

  // Auth & Initial Data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const userDocRef = doc(db, 'users', u.uid);
        const userSnap = await getDoc(userDocRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();

          // Handle Daily Reset & Streaks
          const today = new Date().toDateString();
          let newStreak = userData.streak || 0;
          let newQuests = userData.dailyQuests || defaultState.player.dailyQuests;

          if (userData.lastLoginDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (userData.lastLoginDate === yesterday.toDateString()) {
              newStreak += 1;
            } else if (userData.lastLoginDate) {
              newStreak = 0;
            }
            newQuests = defaultState.player.dailyQuests.map(q => ({ ...q, current: 0, isCompleted: false, isClaimed: false }));
          }

          setGameState({
            player: {
              name: u.displayName || 'Hiệp Sĩ Bé',
              level: userData.level,
              xp: userData.xp,
              maxXp: userData.maxXp,
              hp: userData.hp,
              maxHp: userData.maxHp,
              mana: userData.mana ?? 50,
              maxMana: userData.maxMana ?? 100,
              inventory: userData.inventory || [],
              equipped: userData.equipped || {},
              starPoints: userData.starPoints || 0,
              job: userData.job || 'Novice',
              jobLevels: userData.jobLevels || defaultJobLevels,
              skillLevels: userData.skillLevels || {},
              unlockedSkills: userData.unlockedSkills || ['math-freeze', 'aura-wisdom'],
              activePetId: userData.activePetId || null,
              pets: userData.pets || defaultState.player.pets,
              dailyQuests: newQuests,
              streak: newStreak,
              lastLoginDate: today,
              attributes: userData.attributes || { attack: 1, defense: 1, speed: 1, agility: 1, health: 1 },
              attributePoints: userData.attributePoints || 0,
              mastery: userData.mastery || {},
              guildId: userData.guildId || null,
            },
            unlockedSubjects: userData.unlockedSubjects || ['math'],
            completedChapters: userData.completedChapters || [],
            currentChapterId: userData.currentChapterId || 'ch1',
          });
        } else {
          const initialState = {
            ...defaultState.player,
            updatedAt: new Date().toISOString(),
            lastLoginDate: new Date().toDateString(),
          };
          await setDoc(userDocRef, initialState);
          setGameState({ ...defaultState, player: { ...defaultState.player, name: u.displayName || 'Hiệp Sĩ Bé', lastLoginDate: new Date().toDateString() } });
        }
      } else {
        setGameState(defaultState);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const syncToFirestore = useCallback(async (newState: GameState, u: User | null) => {
    if (!u) return;
    const userDocRef = doc(db, 'users', u.uid);
    await setDoc(userDocRef, {
      ...newState.player,
      unlockedSubjects: newState.unlockedSubjects,
      completedChapters: newState.completedChapters,
      currentChapterId: newState.currentChapterId,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  }, []);

  // Shop Listener
  useEffect(() => {
    const q = query(collection(db, 'shop'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as ShopItem));
      setShopItems(items);
    });
    return unsubscribe;
  }, []);

  // Admins Listener
  useEffect(() => {
    const q = query(collection(db, 'admins'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setAdmins(snapshot.docs.map(d => d.id));
    });
    return unsubscribe;
  }, []);

  const login = async () => {
    await signInWithGoogle();
  };

  const logout = async () => {
    await signOut(auth);
  };

  const gainXp = (amount: number, subject?: SubjectId) => {
    setGameState(prev => {
      // Pet Bonus logic
      let bonusMult = 1;
      const activePet = prev.player.pets.find(p => p.id === prev.player.activePetId);
      if (activePet && activePet.subjectId === subject) {
        bonusMult += 0.2; // 20% bonus
      }

      let newXp = prev.player.xp + Math.floor(amount * bonusMult);
      
      // Calculate max level based on completed chapters to prevent skipping
      const maxAllowedLevel = prev.completedChapters.length + 1;

      // Cap XP at MaxXP - 1 if max level reached
      if (prev.player.level >= maxAllowedLevel && newXp >= prev.player.maxXp) {
        newXp = prev.player.maxXp - 1;
      }

      let newLevel = prev.player.level;
      let newMaxXp = prev.player.maxXp;
      const newJobLevels = { ...prev.player.jobLevels };
      const newPets = [...prev.player.pets];

      // Job XP logic if subject matches
      if (subject) {
        const currentJob = JOB_DATA[prev.player.job];
        if (currentJob.primarySubject.includes(subject)) {
          // Boost mastery in current job
          newJobLevels[prev.player.job] += 0.1; // Slow progression
        }

        // Pet XP
        if (activePet && activePet.subjectId === subject) {
            const petIdx = newPets.findIndex(p => p.id === activePet.id);
            if (petIdx !== -1) {
                const updatedPet = { ...newPets[petIdx], xp: newPets[petIdx].xp + Math.floor(amount * 0.5) };
                if (updatedPet.xp >= updatedPet.maxXp) {
                    updatedPet.level += 1;
                    updatedPet.xp = 0;
                    updatedPet.maxXp = Math.floor(updatedPet.maxXp * 1.5);
                }
                newPets[petIdx] = updatedPet;
            }
        }
      }

      let newStarPoints = prev.player.starPoints;
      let newAttributePoints = prev.player.attributePoints;

      if (newXp >= newMaxXp && newLevel < maxAllowedLevel) {
        newLevel += 1;
        newXp -= newMaxXp;
        newMaxXp = Math.floor(newMaxXp * 1.2);
        // Level Up Rewards
        newStarPoints += 50 * newLevel; 
        newAttributePoints += 4;
      }

      const newState = {
        ...prev,
        player: { 
          ...prev.player, 
          level: newLevel, 
          xp: newXp, 
          maxXp: newMaxXp, 
          starPoints: newStarPoints,
          attributePoints: newAttributePoints,
          jobLevels: newJobLevels,
          pets: newPets
        }
      };
      
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const takeDamage = (amount: number) => {
    setGameState(prev => {
      const newState = {
        ...prev,
        player: { ...prev.player, hp: Math.max(0, prev.player.hp - amount) }
      };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const heal = (amount: number) => {
    setGameState(prev => {
      const newState = {
        ...prev,
        player: { ...prev.player, hp: Math.min(prev.player.maxHp, prev.player.hp + amount) }
      };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const gainMana = (amount: number) => {
    setGameState(prev => {
      const newState = {
        ...prev,
        player: { ...prev.player, mana: Math.min(prev.player.maxMana, prev.player.mana + amount) }
      };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const useMana = (amount: number) => {
    if (gameState.player.mana < amount) return false;
    setGameState(prev => {
      const newState = {
        ...prev,
        player: { ...prev.player, mana: prev.player.mana - amount }
      };
      syncToFirestore(newState, user);
      return newState;
    });
    return true;
  };

  const useHint = (questionId: string, hintTier: 1 | 2 | 3): string | null => {
    const cost = hintTier * 10;
    if (useMana(cost)) {
        return `Gợi ý tầng ${hintTier}: Đây là gợi ý cho câu ${questionId}`;
    }
    return null;
  };

  const updateQuestProgress = (type: 'combat' | 'lesson' | 'answer', amount: number) => {
    setGameState(prev => {
      const newQuests = prev.player.dailyQuests.map(q => {
        if ((q.id === 'q1' && type === 'answer') || (q.id === 'q2' && type === 'lesson')) {
          const current = Math.min(q.target, q.current + amount);
          return { ...q, current, isCompleted: current >= q.target };
        }
        return q;
      });
      const newState = { ...prev, player: { ...prev.player, dailyQuests: newQuests } };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const unlockSubject = (id: SubjectId) => {
    setGameState(prev => {
      if (prev.unlockedSubjects.includes(id)) return prev;
      const newState = { ...prev, unlockedSubjects: [...prev.unlockedSubjects, id] };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const completeChapter = (id: string, subjectId: SubjectId) => {
    updateQuestProgress('lesson', 1);
    setGameState(prev => {
      if (prev.completedChapters.includes(id)) return prev;
      
      // Advance to next chapter
      const currentIndex = CHAPTERS.findIndex(c => c.id === id);
      const nextChapterId = currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1].id : id;
      
      // Advance player level when chapter is completed
      const newLevel = prev.player.level + 1;
      
      // Update skill tree for this subject
      const newSkillLevels = { ...prev.player.skillLevels };
      newSkillLevels[subjectId] = (newSkillLevels[subjectId] || 0) + 1;

      const newState = { 
        ...prev, 
        player: { 
            ...prev.player,
            level: newLevel,
            xp: 0, // Reset XP for new level
            attributePoints: prev.player.attributePoints + 4,
            skillLevels: newSkillLevels
        },
        completedChapters: [...prev.completedChapters, id],
        currentChapterId: nextChapterId
      };
      
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const gainPoints = (amount: number) => {
    setGameState(prev => {
      const newState = {
        ...prev,
        player: { ...prev.player, starPoints: prev.player.starPoints + amount }
      };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const claimQuestReward = (questId: string) => {
    setGameState(prev => {
      const questIdx = prev.player.dailyQuests.findIndex(q => q.id === questId);
      if (questIdx === -1) return prev;
      const quest = prev.player.dailyQuests[questIdx];
      if (!quest.isCompleted || quest.isClaimed) return prev;

      const newQuests = [...prev.player.dailyQuests];
      newQuests[questIdx] = { ...quest, isClaimed: true };

      const newState = { ...prev, player: { ...prev.player, dailyQuests: newQuests } };
      
      if (quest.reward.type === 'points') newState.player.starPoints += quest.reward.amount;
      if (quest.reward.type === 'xp') {
          // Inner gainXp logic but manual for simplicity or call it carefully
          newState.player.xp += quest.reward.amount;
          if (newState.player.xp >= newState.player.maxXp) {
              newState.player.level += 1;
              newState.player.attributePoints += 4;
              newState.player.xp -= newState.player.maxXp;
              newState.player.maxXp = Math.floor(newState.player.maxXp * 1.2);
          }
      }
      
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const allocateAttribute = (attribute: keyof Stats) => {
    setGameState(prev => {
      if (prev.player.attributePoints <= 0) return prev;
      const newState = {
        ...prev,
        player: {
          ...prev.player,
          attributePoints: prev.player.attributePoints - 1,
          attributes: {
            ...prev.player.attributes,
            [attribute]: (prev.player.attributes[attribute] || 1) + 1
          }
        }
      };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const setActivePet = (petId: string | null) => {
    setGameState(prev => {
      const newState = { ...prev, player: { ...prev.player, activePetId: petId } };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const addItemInstance = (id: string, rarity?: Rarity): ItemInstance | null => {
    const itemData = ITEMS[id];
    if (!itemData) return null;

    const rollRarity = (): Rarity => {
      if (rarity) return rarity;
      const rand = Math.random() * 100;
      // Boost rarity chance based on player level
      const boost = Math.min(30, (gameState.player.level || 1) * 2); 
      
      if (rand < Math.max(10, 40 - boost)) return Rarity.COMMON;
      if (rand < Math.max(25, 75 - boost * 0.8)) return Rarity.UNCOMMON;
      if (rand < Math.max(50, 90 - boost * 0.5)) return Rarity.RARE;
      if (rand < 97) return Rarity.EPIC;
      return Rarity.LEGENDARY;
    };

    const finalRarity = rollRarity();
    const rarityInfo = RARITY_DATA[finalRarity];
    const numStatLines = rarityInfo.statLines;

    const rollValue = (base: number, isPriority: boolean) => {
      const multiplier = isPriority ? (0.9 + Math.random() * 0.4) : (0.5 + Math.random() * 0.5);
      return Math.floor(base * multiplier);
    };

    const allStats: (keyof Stats)[] = ['attack', 'defense', 'speed', 'agility', 'health'];
    const activeStats: (keyof Stats)[] = [];
    const priorities = (itemData.slot && {
      head: ['defense', 'agility'],
      neck: ['agility', 'speed'],
      shoulders: ['defense', 'health'],
      torso: ['defense', 'health'],
      hands: ['attack', 'agility'],
      waist: ['health', 'defense'],
      legs: ['defense', 'speed'],
      feet: ['speed', 'agility'],
      mainHand: ['attack', 'speed'],
      offHand: ['defense', 'attack']
    }[itemData.slot]) || ['attack', 'defense'];
    
    const candidates = [...new Set([...priorities, ...allStats])];
    for (let i = 0; i < Math.min(numStatLines, candidates.length); i++) {
      activeStats.push(candidates[i] as keyof Stats);
    }

    const generatedStats: Stats = { attack: 0, defense: 0, speed: 0, agility: 0, health: 0 };
    activeStats.forEach(stat => {
      const baseValue = itemData.baseStats?.[stat] || 5; 
      generatedStats[stat] = rollValue(baseValue, priorities.includes(stat));
    });

    return {
      instanceId: `inst-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      itemId: id,
      rarity: finalRarity,
      stats: generatedStats
    };
  };

  const addItem = (id: string, rarity?: Rarity) => {
    const instance = addItemInstance(id, rarity);
    if (!instance) return;
    setGameState(prev => {
      const newState = { ...prev, player: { ...prev.player, inventory: [...prev.player.inventory, instance] } };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const equipItem = (instanceId: string) => {
    setGameState(prev => {
      const instance = prev.player.inventory.find(i => i.instanceId === instanceId);
      if (!instance) return prev;
      const itemData = ITEMS[instance.itemId];
      if (!itemData || !itemData.slot) return prev;
      const newState = { ...prev, player: { ...prev.player, equipped: { ...prev.player.equipped, [itemData.slot]: instanceId } } };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const unequipSlot = (slot: EquipmentSlot) => {
    setGameState(prev => {
      const newEquipped = { ...prev.player.equipped };
      delete newEquipped[slot];
      const newState = { ...prev, player: { ...prev.player, equipped: newEquipped } };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const discardItem = (instanceId: string) => {
    setGameState(prev => {
      // Small 1 point reward for discarding
      const newState = { 
        ...prev, 
        player: { 
          ...prev.player, 
          inventory: prev.player.inventory.filter(i => i.instanceId !== instanceId),
          starPoints: prev.player.starPoints + 1
        } 
      };
      // Keep equipped in sync if deleted
      // Object.entries(newState.player.equipped).forEach(([slot, id]) => {
      //   if (id === instanceId) delete newState.player.equipped[slot as EquipmentSlot];
      // });
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const changeJob = (job: JobType) => {
    setGameState(prev => {
      const newState = { ...prev, player: { ...prev.player, job } };
      syncToFirestore(newState, user);
      return newState;
    });
  };

  const buyShopItem = async (shopItem: ShopItem) => {
    if (!user) return;
    if (gameState.player.starPoints < shopItem.price) return;
    if (shopItem.stock === 0) return;

    // Transactional simulation (actual firestore transactions would be better, but simplify for now)
    const instance = addItemInstance(shopItem.itemId, shopItem.rarity);
    if (!instance) return;

    // Apply custom stats if they exist
    if (shopItem.customStats) {
      instance.stats = {
        ...instance.stats,
        ...shopItem.customStats
      };
    }

    // Deduct points locally first
    setGameState(prev => {
      const newState = {
        ...prev,
        player: { 
          ...prev.player, 
          starPoints: prev.player.starPoints - shopItem.price,
          inventory: [...prev.player.inventory, instance]
        }
      };
      syncToFirestore(newState, user);
      return newState;
    });

    // Update shop stock in Firestore
    if (shopItem.stock > 0) {
      const shopDocRef = doc(db, 'shop', shopItem.id);
      await updateDoc(shopDocRef, { stock: increment(-1) });
    }
  };

  const addShopItem = async (item: Partial<ShopItem>) => {
    if (!isAdmin) return;
    await addDoc(collection(db, 'shop'), {
      itemId: item.itemId,
      price: item.price || 100,
      stock: item.stock ?? -1,
      rarity: item.rarity || Rarity.COMMON,
      nameOverride: item.nameOverride || null,
      descriptionOverride: item.descriptionOverride || null,
      customStats: item.customStats || null,
    });
  };

  const removeShopItem = async (id: string) => {
    if (!isAdmin) return;
    await deleteDoc(doc(db, 'shop', id));
  };

  const resetGame = async () => {
    if (!user) return;
    
    const userDocRef = doc(db, 'users', user.uid);
    const initialState = {
      level: 1,
      xp: 0,
      maxXp: INITIAL_XP_FOR_LEVEL,
      hp: 100,
      maxHp: 100,
      attributes: { attack: 1, defense: 1, speed: 1, agility: 1, health: 1 },
      attributePoints: 0,
      inventory: [],
      equipped: {},
      starPoints: 0,
      job: 'Novice',
      jobLevels: defaultJobLevels,
      unlockedSubjects: ['math'],
      completedChapters: [],
      currentChapterId: 'ch1',
      updatedAt: new Date().toISOString(),
    };
    await setDoc(userDocRef, initialState);
    setGameState({ ...defaultState, player: { ...defaultState.player, name: user.displayName || 'Hiệp Sĩ Bé' } });
  };

  return (
    <GameContext.Provider value={{ 
      gameState, user, loading, shopItems, isAdmin, 
      login, logout, gainXp, gainPoints, takeDamage, heal, gainMana, useMana, useHint, claimQuestReward, setActivePet, updateQuestProgress, unlockSubject, completeChapter, 
      addItem, equipItem, unequipSlot, discardItem, changeJob, buyShopItem, allocateAttribute,
      addShopItem, removeShopItem, resetGame
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
};

