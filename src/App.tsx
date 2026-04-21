import React, { useState, useEffect, useMemo } from 'react';
import { GameProvider, useGame } from './lib/gameContext';
import { SUBJECTS, CHAPTERS, QUESTIONS, ITEMS, MONSTERS, SKILLS } from './constants';
import { RPGDialog } from './components/ui/RPGDialog';
import { getHint, getLessonExplanation } from './services/geminiService';
import { getStoryForSubject } from './lib/stories';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, BookOpen, Languages, FlaskConical, Map as MapIcon, Sword, Shield, Heart, Sparkles, LogOut, LogIn, Loader2, Package, Trophy, Zap, Beaker, Dna, BrainCircuit, Type, History, Globe, Monitor, Settings, Music, Palette, Lock, X, Timer, CheckCircle2 } from 'lucide-react';
import { SubjectId, Stats, EquipmentSlot, Rarity, RARITY_DATA, JobType, JOB_DATA, ShopItem, Question } from './types';

const StatCard = ({ label, value, color, description, onAllocate }: { label: string; value: number; color: string; description: string; onAllocate?: () => void }) => (
  <div className="glass-panel rpg-border p-3 flex flex-col items-center group hover:border-blue-500/50 transition-all relative overflow-hidden" title={description}>
    {onAllocate && (
      <button 
        onClick={onAllocate}
        className="absolute top-1 right-1 w-5 h-5 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all z-20"
      >
        +
      </button>
    )}
    <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mb-1">{label}</span>
    <span className={`text-2xl font-mono font-bold tracking-tight ${color}`}>{value}</span>
  </div>
);

const EquipmentSlotBox = ({ label, slot, instanceId, style, onUnequip }: { label: string; slot: EquipmentSlot; instanceId?: string | null; style: React.CSSProperties; onUnequip: () => void }) => {
  const { gameState } = useGame();
  const instance = instanceId ? gameState.player.inventory.find(i => i.instanceId === instanceId) : null;
  const item = instance ? ITEMS[instance.itemId] : null;

  return (
    <div 
      className={`absolute w-14 h-14 md:w-16 md:h-16 rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer group shadow-xl ${instance ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.3)]' : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'}`}
      style={{ ...style }}
      onClick={() => instance && onUnequip()}
    >
      <div className="absolute -top-5 w-24 text-center left-1/2 -translate-x-1/2 text-[8px] uppercase font-black text-slate-500 tracking-widest group-hover:text-amber-500 transition-colors pointer-events-none drop-shadow">
        {label}
      </div>
      {instance ? (
        <div className="flex flex-col items-center">
           <span className="text-2xl md:text-3xl floating">{item?.icon || '🔮'}</span>
           <div className="absolute top-1 right-1">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,1)]" />
           </div>
        </div>
      ) : (
        <span className="text-slate-800 text-2xl font-light">+</span>
      )}
      
      {instance && (
         <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/10 transition-colors rounded-[inherit] flex items-center justify-center">
            <LogOut className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
         </div>
      )}
    </div>
  );
};

function GameContent() {
  const { 
    gameState, gainXp, gainPoints, takeDamage, heal, gainMana, useMana, claimQuestReward, setActivePet, updateQuestProgress, unlockSubject, completeChapter, 
    addItem, equipItem, unequipSlot, discardItem, changeJob, buyShopItem, allocateAttribute,
    shopItems, isAdmin, addShopItem, removeShopItem, resetGame,
    user, loading, login, logout 
  } = useGame();
  const [scene, setScene] = useState<'intro' | 'home' | 'map' | 'battle' | 'story' | 'lesson' | 'inventory' | 'shop' | 'admin' | 'reflection'>('intro');
  const [activeSubject, setActiveSubject] = useState<SubjectId | null>(null);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<{ index: number, text: string }[]>([]);
  const [seenQuestionIds, setSeenQuestionIds] = useState<string[]>([]);
  const [battleFeedback, setBattleFeedback] = useState<{ correct: boolean; show: boolean } | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [lessonHint, setLessonHint] = useState<string | null>(null);
  const [isLoadingHint, setIsLoadingHint] = useState(false);
  const [isLoadingLessonHint, setIsLoadingLessonHint] = useState(false);
  const [completionItem, setCompletionItem] = useState<{ id: string; name: string } | null>(null);
  const [monsterHp, setMonsterHp] = useState(100);
  const [isVictory, setIsVictory] = useState(false);
  const [isDefeated, setIsDefeated] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showJobChangeModal, setShowJobChangeModal] = useState(false);
  const [combatLog, setCombatLog] = useState<{ id: string, text: string, type: 'player' | 'monster' }[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [showSkillTree, setShowSkillTree] = useState(false);
  const [lastLevel, setLastLevel] = useState(gameState.player.level);
  const [hasReadLesson, setHasReadLesson] = useState(false);
  const [storyPart, setStoryPart] = useState<{ title: string; content: string; isIntro?: boolean } | null>(null);
  const [comboCount, setComboCount] = useState(0);
  const [statGains, setStatGains] = useState<Partial<Stats>>({});
  const [prevStats, setPrevStats] = useState<Stats | null>(null);
  const [floatingNumbers, setFloatingNumbers] = useState<{id: number, text: string, type: 'damage' | 'heal' | 'combo', x: number, y: number}[]>([]);
  const [isScreenShaking, setIsScreenShaking] = useState(false);
  let floatingIdCounter = 0;

  const addFloatingNumber = (text: string, type: 'damage' | 'heal' | 'combo', isMonsterTarget: boolean) => {
    const id = Date.now() + Math.random();
    // Randomize position slightly
    const x = isMonsterTarget ? 50 + (Math.random() * 20 - 10) : 20 + (Math.random() * 20 - 10);
    const y = isMonsterTarget ? 40 + (Math.random() * 20 - 10) : 60 + (Math.random() * 20 - 10);
    setFloatingNumbers(prev => [...prev, { id, text, type, x, y }]);
    setTimeout(() => {
      setFloatingNumbers(prev => prev.filter(n => n.id !== id));
    }, 1000);
  };

  // Thêm hàm nâng cấp kỹ năng vào các hàm được trả về từ gameContext
  // (Cần bổ sung vào gameContext sau - hiện tại giả định dùng setState cục bộ hoặc add thêm vào gameContext)
  
  // Tạm thời sửa lỗi responsive bằng cách thêm class vào các component chính
  // <main className="relative z-10 pt-28 pb-12 px-4 md:px-8 w-full"> 

  useEffect(() => {
    if (gameState.player.level > lastLevel) {
      setShowLevelUpModal(true);
      setLastLevel(gameState.player.level);
    }
  }, [gameState.player.level, lastLevel]);

  useEffect(() => {
    if (gameState.player.level >= 10 && gameState.player.job === 'Novice') {
      setShowJobChangeModal(true);
    }
  }, [gameState.player.level, gameState.player.job]);

  // Handle Story Fragments on progression
  useEffect(() => {
     if (activeSubject && gameState.completedChapters.length > 0) {
        const subjectName = SUBJECTS[activeSubject].name;
        const story = getStoryForSubject(activeSubject, subjectName);
        const lastCompletedIdx = gameState.completedChapters.length;
        
        // Check if there is a fragment for this exact milestone
        const fragment = story.fragments.find(f => f.chapterIndex === lastCompletedIdx);
        if (fragment) {
           setStoryPart({ title: story.title, content: fragment.content });
        } else if (lastCompletedIdx === 100) {
           setStoryPart({ title: story.title, content: story.ending });
        }
     }
  }, [gameState.completedChapters.length, activeSubject]);

  // Derived stats
  const playerStats = useMemo(() => {
    const attr = gameState.player.attributes;
    
    // Base stats from attributes (Level-based + Attributes)
    const baseDamage = 10 + (attr.attack * 2);
    const baseDefense = attr.defense * 2;
    const baseMaxHp = 100 + (attr.health * 10);
    const dodgeChance = Math.min(50, attr.speed * 0.2);
    const critChance = Math.min(50, attr.agility * 0.3);

    // Apply Gear & Job modifiers on top of base
    const equip = (Object.values(gameState.player.equipped) as (string | null)[]).reduce((acc, instanceId) => {
      if (!instanceId) return acc;
      const instance = gameState.player.inventory.find(i => i.instanceId === instanceId);
      if (instance?.stats) {
        Object.entries(instance.stats).forEach(([k, v]) => { acc[k as keyof Stats] += v as number; });
      }
      return acc;
    }, { attack: 0, defense: 0, speed: 0, agility: 0, health: 0 });

    const jobBonus = JOB_DATA[gameState.player.job].statsBonus;
    
    return {
      attack: Math.floor((baseDamage + equip.attack) * (jobBonus.attack || 1)),
      defense: Math.floor((baseDefense + equip.defense) * (jobBonus.defense || 1)),
      health: Math.floor(baseMaxHp + (equip.health * 5)),
      dodge: dodgeChance + (equip.speed * 0.1),
      crit: critChance + (equip.agility * 0.1)
    };
  }, [gameState.player.equipped, gameState.player.inventory, gameState.player.attributes, gameState.player.job]);

  useEffect(() => {
    if (prevStats) {
      const gains: Partial<Stats> = {};
      let hasGains = false;
      Object.keys(playerStats).forEach(key => {
        const k = key as keyof Stats;
        if (playerStats[k] > prevStats[k]) {
          gains[k] = playerStats[k] - prevStats[k];
          hasGains = true;
        }
      });
      if (hasGains) {
        setStatGains(gains);
        Object.entries(gains).forEach(([key, val]) => {
          if (val && val > 0) {
            addFloatingNumber(`${key.toUpperCase()} +${val}`, 'combo', false);
          }
        });
        setTimeout(() => setStatGains({}), 2000);
      }
    }
    setPrevStats(playerStats);
  }, [playerStats]);

  const battlePower = Math.floor(playerStats.attack * 1.5 + playerStats.defense + playerStats.speed * 0.5);

  const selectSubject = (id: SubjectId) => {
    setActiveSubject(id);
    const subjectName = SUBJECTS[id].name;
    const story = getStoryForSubject(id, subjectName);
    setStoryPart({ title: story.title, content: story.intro, isIntro: true });
    // Keep user in story view, clicking "Continue" will set scene to map
  };

  const handleUseSkill = (skill: any) => {
    if (gameState.player.mana < skill.manaCost) return;
    
    useMana(skill.manaCost);
    const result = skill.effect(playerStats, currentMonster);

    if (result.mDamage) {
      const dmg = result.mDamage;
      setMonsterHp(prev => Math.max(0, prev - dmg));
      addFloatingNumber(`-${Math.floor(dmg)}`, 'damage', true);
      setCombatLog(prev => [{ id: Date.now().toString(), text: `Bạn dùng ${skill.name} gây ${Math.floor(dmg)} sát thương!`, type: 'player' as const }, ...prev].slice(0, 5));
    }
    
    if (result.heal) {
      heal(result.heal);
      addFloatingNumber(`+${Math.floor(result.heal)}`, 'heal', false);
      setCombatLog(prev => [{ id: Date.now().toString(), text: `Bạn dùng ${skill.name} và hồi ${Math.floor(result.heal)} HP!`, type: 'player' as const }, ...prev].slice(0, 5));
    }

    if (result.freeze) {
      // Implement temporary freeze? For now just log it and maybe reduce monster damage in next turn
      setCombatLog(prev => [{ id: Date.now().toString(), text: `${skill.name}: Kẻ thù bị đóng băng trong nỗi sợ hãi!`, type: 'player' as const }, ...prev].slice(0, 5));
    }
  };

  const currentMonster = useMemo(() => {
    const chapterMonsterBase = MONSTERS[activeChapterIndex % MONSTERS.length] || MONSTERS[0];
    // Adaptive difficulty based on mastery for this subject
    const masteryBonus = activeSubject ? (gameState.player.mastery[activeSubject]?.level || 0) / 100 : 0;
    const difficultyMultiplier = 1 + (activeChapterIndex * 0.15) + masteryBonus;
    const monsterLevel = activeChapterIndex + 1;
    
    return {
      ...chapterMonsterBase,
      name: `${chapterMonsterBase.name} (Lv.${monsterLevel})`,
      hp: Math.floor(chapterMonsterBase.maxHp * difficultyMultiplier),
      maxHp: Math.floor(chapterMonsterBase.maxHp * difficultyMultiplier),
      attack: Math.floor(chapterMonsterBase.attack * difficultyMultiplier),
      defense: Math.floor(chapterMonsterBase.defense * difficultyMultiplier),
      rewardXp: Math.floor(chapterMonsterBase.rewardXp * difficultyMultiplier),
    };
  }, [activeChapterIndex]);

  // Determine the highest chapter unlocked by completion
  const highestCompletedChapterIdx = Math.min(gameState.completedChapters.length, CHAPTERS.length - 1);

  // Sync active chapter index with gameState initially
  useEffect(() => {
    setActiveChapterIndex(highestCompletedChapterIdx);
  }, [highestCompletedChapterIdx]);

  const getSubjectIcon = (id: SubjectId) => {
    switch (id) {
      case 'math': return <Calculator className="w-8 h-8" />;
      case 'literature': return <BookOpen className="w-8 h-8" />;
      case 'english': return <Languages className="w-8 h-8" />;
      case 'physics': return <Zap className="w-8 h-8" />;
      case 'chemistry': return <Beaker className="w-8 h-8" />;
      case 'chinese': return <Type className="w-8 h-8" />;
      case 'biology': return <Dna className="w-8 h-8" />;
      case 'history': return <History className="w-8 h-8" />;
      case 'geography': return <Globe className="w-8 h-8" />;
      case 'civics': return <Shield className="w-8 h-8" />;
      case 'informatics': return <Monitor className="w-8 h-8" />;
      case 'technology': return <Settings className="w-8 h-8" />;
      case 'music': return <Music className="w-8 h-8" />;
      case 'art': return <Palette className="w-8 h-8" />;
    }
  };

  const startChapter = (idx: number) => {
    setActiveChapterIndex(idx);
    setActiveSubject(CHAPTERS[idx].subjectId);
    setHasReadLesson(false);
    setLessonHint(null);
    setScene('lesson');
  };

  const setupQuestion = (q: Question | null) => {
    setCurrentQuestion(q);
    if (!q) {
      setShuffledOptions([]);
      return;
    }
    const optionsWithIndex = q.options.map((text, index) => ({ text, index }));
    // Fisher-Yates shuffle
    for (let i = optionsWithIndex.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [optionsWithIndex[i], optionsWithIndex[j]] = [optionsWithIndex[j], optionsWithIndex[i]];
    }
    setShuffledOptions(optionsWithIndex);
  };

  const startBattle = () => {
    if (!activeSubject) return;
    const currentChapter = CHAPTERS[activeChapterIndex];
    const allQuestions = QUESTIONS[activeSubject] || [];
    const chapterQuestions = allQuestions.filter(q => q.chapterId === currentChapter.id);
    
    // Pick random question, or fallback to first if filtering fails
    const initialQuestion = chapterQuestions.length > 0 
      ? chapterQuestions[Math.floor(Math.random() * chapterQuestions.length)] 
      : allQuestions[0];
      
    const actualQuestion = initialQuestion || {
        id: 'fallback_1',
        chapterId: 'fallback',
        text: 'Năng nguyên tri thức ở khu vực này đang được phục hồi! Hãy dùng Trực Giác để chọn một đáp án.',
        options: ['Tiến lên', 'Chiến đấu', 'Bảo vệ', 'Tấn công'],
        correctAnswer: Math.floor(Math.random() * 4),
        explanation: 'Khu vực này đang được biên soạn nội dung.',
        difficulty: 'easy',
        rewardXp: 10
    };

    setupQuestion(actualQuestion);
    setSeenQuestionIds([actualQuestion.id]);
    setHint(null);
    
    const chapterMonsterBase = MONSTERS[activeChapterIndex % MONSTERS.length] || MONSTERS[0];
    const difficultyMultiplier = 1 + (activeChapterIndex * 0.5);
    const scaledMaxHp = Math.floor(chapterMonsterBase.maxHp * difficultyMultiplier);
    
    setMonsterHp(scaledMaxHp);
    setIsVictory(false);
    setIsDefeated(false);
    setCombatLog([]);
    setComboCount(0);
    setScene('battle');
  };

  const fetchLessonHint = async () => {
    if (!activeSubject) return;
    setIsLoadingLessonHint(true);
    const currentChapter = CHAPTERS[activeChapterIndex];
    const explanation = await getLessonExplanation(currentChapter.title, currentChapter.lesson, SUBJECTS[activeSubject].name);
    setLessonHint(explanation || null);
    setIsLoadingLessonHint(false);
  };

  const fetchHint = async () => {
    if (!activeSubject || !currentQuestion) return;
    setIsLoadingHint(true);
    const hintText = await getHint(currentQuestion.text, currentQuestion.options, SUBJECTS[activeSubject].name);
    setHint(hintText || null);
    setIsLoadingHint(false);
  };

  const handleAnswer = (index: number) => {
    if (!activeSubject || !currentQuestion) return;
    
    const isCorrect = index === currentQuestion.correctAnswer;
    
    setBattleFeedback({ correct: isCorrect, show: true });
    
    setTimeout(() => {
      setBattleFeedback(null);
      if (isCorrect) {
        setHint(null); // Clear hint after correct answer as requested
        const newCombo = comboCount + 1;
        setComboCount(newCombo);
        if (newCombo > 1) {
            addFloatingNumber(`${newCombo}x COMBO!`, 'combo', true);
        }

        // Mana Gain and Quest progress
        gainMana(10 + Math.floor(newCombo * 2));
        updateQuestProgress('answer', 1);
        
        // Required 10 correct answers to defeat the monster if 0 combo.
        const baseHitsRequired = 10;
        // Combo multiplier: +10% damage per combo stack
        const comboMultiplier = 1 + (newCombo * 0.1); 
        
        const damage = Math.max(currentMonster.maxHp / baseHitsRequired, playerStats.attack * 1.5 - currentMonster.defense);
        const actualDamage = Math.max(5, damage) * comboMultiplier;
        
        addFloatingNumber(`-${Math.floor(actualDamage)}`, 'damage', true);
        
        setCombatLog(prev => [{ id: Date.now().toString(), text: `Bạn gây ${Math.floor(actualDamage)} sát thương!${newCombo > 1 ? ` (Combo x${newCombo})` : ''}`, type: 'player' as const }, ...prev].slice(0, 5));
        setMonsterHp(prev => {
          const next = Math.max(0, prev - actualDamage);
          if (next === 0) {
            setIsVictory(true);
            setTimeout(() => {
               // Chapter completion logic
              const currentChapter = CHAPTERS[activeChapterIndex];
              completeChapter(currentChapter.id, activeSubject);
              updateQuestProgress('lesson', 1);
              // Bonus points for high combo ending
              const comboBonus = Math.floor(currentMonster.rewardPoints * (comboCount * 0.05));
              gainPoints(currentMonster.rewardPoints + comboBonus);
              gainXp(currentMonster.rewardXp, activeSubject);
              
              // Reward item based on chapter
              const equipmentIds = Object.keys(ITEMS).filter(id => ITEMS[id].type === 'equipment');
              const randomItemId = equipmentIds[Math.floor(Math.random() * equipmentIds.length)] || 'potion-1';
              
              addItem(randomItemId);
              setCompletionItem({ id: randomItemId, name: ITEMS[randomItemId]?.name || 'Vật phẩm bí ẩn' });
              setScene('reflection');
            }, 1000);
          }
          return next;
        });

        // Select next random question
        const allQuestions = QUESTIONS[activeSubject] || [];
        const currentChapter = CHAPTERS[activeChapterIndex];
        const chapterQuestions = allQuestions.filter(q => q.chapterId === currentChapter.id);
        const nextQuestionsPool = chapterQuestions.length > 0 ? chapterQuestions : allQuestions;
        
        let pool = nextQuestionsPool.filter(q => !seenQuestionIds.includes(q.id));
        if (pool.length === 0) {
          // If all seen, reset the tracking for this session
          pool = nextQuestionsPool;
          setSeenQuestionIds([]);
        }
        
        const nextQ = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : {
            id: `fallback_${Date.now()}`,
            chapterId: 'fallback',
            text: 'Bạn đang tiếp nhận tri thức qua trực giác! Câu hỏi chưa được biên soạn.',
            options: ['Tiếp thu', 'Phản kháng', 'Ghi nhớ', 'Né tránh'],
            correctAnswer: Math.floor(Math.random() * 4),
            explanation: 'Sử dụng bản năng sinh tồn.',
            difficulty: 'easy' as const,
            rewardXp: 10
        };
        setupQuestion(nextQ);
        setSeenQuestionIds(prev => [...prev, nextQ.id]);
      } else {
        setComboCount(0); // Break combo
        const mDamage = Math.max(2, currentMonster.attack - playerStats.defense);
        addFloatingNumber(`-${Math.floor(mDamage)}`, 'damage', false);
        setCombatLog(prev => [{ id: Date.now().toString(), text: `${currentMonster.name} tấn công gây ${Math.floor(mDamage)} sát thương!`, type: 'monster' as const }, ...prev].slice(0, 5));
        takeDamage(mDamage);
        setIsScreenShaking(true);
        
        // Handle Defeat
        if (gameState.player.hp - mDamage <= 0) {
           heal(gameState.player.maxHp); // Full heal!
           setTimeout(() => {
              setIsDefeated(true);
              setTimeout(() => {
                 setIsDefeated(false);
                 setScene('map'); // Return to map
              }, 3000);
           }, 1000);
        }

        setTimeout(() => setIsScreenShaking(false), 500);
      }
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 text-blue-400">
        <Loader2 className="w-12 h-12 animate-spin" />
        <p className="font-mono animate-pulse uppercase tracking-widest text-sm">Đang tải hồ sơ hiệp sĩ...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_center,rgba(30,58,138,0.2)_0%,transparent_70%)]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-slate-900 border-4 border-slate-700 p-8 rounded-3xl shadow-[0_20px_50px_rgba(30,58,138,0.3)] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />
          <h1 className="text-4xl font-black mb-2 tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
            Kỷ Nguyên Lớp 6
          </h1>
          <p className="text-slate-400 text-sm mb-8 font-mono italic">"Kiến thức là chìa khóa của vương quốc"</p>
          
          <div className="mb-10 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
             <p className="text-xs text-slate-300 leading-relaxed">
               Hệ thống RPG hỗ trợ học tập theo sát lộ trình Sách giáo khoa Toán 6 Kết nối tri thức. Đăng nhập để lưu tiến độ của bạn.
             </p>
          </div>

          <button
            onClick={login}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all transform hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/40 flex items-center justify-center gap-3 active:scale-95 border-b-4 border-blue-800"
          >
            <LogIn className="w-6 h-6" />
            BẮT ĐẦU HÀNH TRÌNH
          </button>
        </motion.div>
        
        <p className="mt-8 text-slate-600 text-[10px] uppercase font-bold tracking-widest">
          © {new Date().getFullYear()} THƯ VIỆN TRI THỨC
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      animate={isScreenShaking ? { x: [-10, 10, -10, 10, 0], y: [-5, 5, -5, 5, 0] } : {}}
      transition={{ duration: 0.4 }}
      className="relative min-h-screen font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden"
    >
      {/* Cinematic Layering */}
      <div className="game-bg" />
      <div className="scanline" />
      
      {/* Global Fixed HUD (Top) */}
      <AnimatePresence>
        {user && scene !== 'intro' && (
          <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 w-full z-50 p-4 pointer-events-none"
          >
            <div className="max-w-7xl mx-auto flex justify-between items-start pointer-events-auto">
              {/* Character Quick Info */}
              <div 
                className="glass-panel rpg-border p-3 flex items-center gap-4 group cursor-pointer hover:border-blue-500/50 transition-all" 
                onClick={() => setScene('inventory')}
              >
                <div className="w-10 h-10 bg-blue-950/50 rounded-lg flex items-center justify-center text-xl shadow-inner border border-blue-500/20">
                  {gameState.player.job === 'Novice' ? '🛡️' : 
                   gameState.player.job === 'Logician' ? '🔢' : '🔮'}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{gameState.player.name}</span>
                    <span className="text-[9px] bg-blue-950 text-blue-300 px-1.5 rounded font-mono border border-blue-500/20">LV.{gameState.player.level}</span>
                  </div>
                  <div className="w-24 h-1 bg-slate-900 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-blue-500" 
                      initial={{ width: 0 }}
                      animate={{ width: `${(gameState.player.xp / gameState.player.maxXp) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Currency & Inventory Shortcut */}
              <div className="flex gap-2">
                <div className="glass-panel rpg-border p-3 rounded-2xl flex items-center gap-3 group cursor-pointer" onClick={() => setScene('shop')}>
                  <Trophy className="w-4 h-4 text-amber-500 group-hover:scale-125 transition-transform" />
                  <span className="text-sm font-black text-amber-500 tracking-tighter">{gameState.player.starPoints}⭐️</span>
                </div>
                <div className="glass-panel rpg-border p-3 rounded-2xl flex items-center gap-3 group cursor-pointer" onClick={() => setShowSkillTree(true)} title="Cây Kỹ Năng">
                  <BrainCircuit className="w-4 h-4 text-emerald-400 group-hover:scale-125 transition-transform" />
                </div>
                <div className="glass-panel rpg-border p-3 rounded-2xl flex items-center gap-3 group cursor-pointer" onClick={() => setScene('inventory')}>
                  <Package className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                  <span className="text-sm font-black text-white">{gameState.player.inventory.length}</span>
                </div>
                <button 
                  onClick={() => setShowResetConfirm(true)}
                  className="glass-panel rpg-border p-3 rounded-2xl text-slate-500 hover:text-orange-400 transition-colors"
                  title="Reset Game"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
                <button 
                  onClick={logout}
                  className="glass-panel rpg-border p-3 rounded-2xl text-slate-500 hover:text-red-400 transition-colors"
                  title="Thoát"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAdminAuth && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-md w-full bg-slate-900 border-4 border-indigo-500 rounded-[2.5rem] p-8 shadow-2xl relative"
            >
              <div className="flex justify-center mb-8">
                <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center border-4 border-white shadow-2xl">
                   <Lock className="w-10 h-10 text-white" />
                </div>
              </div>

              <h2 className="text-3xl font-black text-white text-center mb-2 uppercase tracking-tighter italic">VÙNG CẤM PHỤ HUYNH</h2>
              <p className="text-slate-400 text-center mb-8 text-sm font-medium italic">"Châm ngôn bảo mật là chìa khóa của quyền năng."</p>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] ml-2">Nhập mật mã khởi tạo</label>
                  <input 
                    type="password"
                    autoFocus
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && adminPassword === '040924') {
                        setIsAdminAuthenticated(true);
                        setShowAdminAuth(false);
                        setScene('admin');
                        setAdminPassword('');
                      }
                    }}
                    placeholder="••••••"
                    className="w-full bg-black/60 border-2 border-slate-800 focus:border-indigo-500 text-white p-5 rounded-2xl text-center text-3xl font-black tracking-[0.5em] outline-none transition-all shadow-inner"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setShowAdminAuth(false);
                      setAdminPassword('');
                    }}
                    className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-slate-400 border-b-4 border-slate-950 rounded-2xl font-black uppercase text-xs"
                  >
                    HỦY BỎ
                  </button>
                  <button
                    onClick={() => {
                      if (adminPassword === '040924') {
                        setIsAdminAuthenticated(true);
                        setShowAdminAuth(false);
                        setScene('admin');
                        setAdminPassword('');
                      } else {
                        alert('Mật mã không chính xác!');
                      }
                    }}
                    className="flex-[2] py-4 bg-indigo-600 hover:bg-indigo-500 text-white border-b-4 border-indigo-800 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg"
                  >
                    XÁC NHẬN
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {storyPart && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
           >
              <div className="max-w-3xl w-full text-center flex flex-col justify-center max-h-[90vh]">
                 <motion.div 
                   initial={{ y: 50, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   className="flex flex-col text-center"
                 >
                    <div className="mb-6 flex-shrink-0">
                       <span className="text-emerald-500 font-mono text-[10px] md:text-xs uppercase tracking-[0.5em] mb-2 md:mb-4 block">Biên Niên Sử Tri Thức</span>
                       <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase italic">{storyPart.title}</h2>
                    </div>

                    <div className="bg-slate-900/50 rpg-border p-6 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] mb-6 shadow-2xl relative flex-1 overflow-y-auto custom-scrollbar text-left md:text-center max-h-[60vh]">
                       <div className="absolute -top-4 md:-top-6 left-1/2 -translate-x-1/2 bg-slate-950 px-4 md:px-6 py-1 md:py-2 rounded-full border border-slate-800 text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                          Bổn sư kể rằng...
                       </div>
                       <div className="text-sm md:text-lg text-slate-200 leading-relaxed font-serif opacity-90 prose prose-invert prose-emerald max-w-none text-left">
                          <Markdown>{storyPart.content}</Markdown>
                       </div>
                    </div>

                    <div className="flex-shrink-0">
                       <button 
                        onClick={() => {
                          if (storyPart.isIntro) {
                             setScene('map');
                          }
                          setStoryPart(null);
                        }}
                        className="px-8 md:px-16 py-4 md:py-5 bg-white text-black rounded-full font-black uppercase tracking-[0.2em] md:tracking-[0.3em] hover:scale-110 active:scale-95 transition-all shadow-2xl text-xs md:text-sm"
                       >
                          Dấn Thân Tiếp Tục
                       </button>
                    </div>
                 </motion.div>
              </div>
           </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSkillTree && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
           >
              <div className="bg-slate-900 border-4 border-emerald-500 rounded-[2.5rem] p-8 w-full max-w-4xl shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
                 <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 pointer-events-none">
                    <BrainCircuit className="w-64 h-64 text-emerald-500" />
                 </div>
                 
                 <div className="relative z-10 flex-shrink-0">
                   <div className="flex justify-between items-center mb-8">
                     <div>
                       <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic flex items-center gap-4">
                         <BrainCircuit className="w-10 h-10 text-emerald-400" />
                         Cây Kỹ Năng Tri Thức
                       </h2>
                       <p className="text-slate-400 text-sm font-bold mt-2">Mỗi chương hoàn thành, trí tuệ của bạn về môn học đó sẽ tăng lên! Tăng cường Mạng Lưới Nhận Thức tương ứng để nhận thêm Sức Mạnh.</p>
                     </div>
                     <button onClick={() => setShowSkillTree(false)} className="glass-panel rpg-border p-4 rounded-xl hover:bg-slate-800 transition-colors">
                       <X className="w-6 h-6 text-slate-400" />
                     </button>
                   </div>
                 </div>

                 <div className="relative z-10 overflow-y-auto custom-scrollbar flex-1 pr-4">
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {(Object.keys(SUBJECTS) as SubjectId[]).map(id => {
                        const level = (gameState.player.skillLevels?.[id] || 0) + 1;
                        const buff = Math.floor(level * 5); // 5% per level
                        return (
                          <div key={id} className="bg-slate-800/80 border-2 border-slate-700 p-5 rounded-3xl flex flex-col gap-4 relative overflow-hidden group hover:border-emerald-500/50 transition-all">
                             <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                             
                             <div className="flex justify-between items-start relative z-10">
                                <div className="flex items-center gap-3">
                                   <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-600 text-emerald-400">
                                      {getSubjectIcon(id)}
                                   </div>
                                   <div>
                                     <span className="font-black text-white block leading-tight">{SUBJECTS[id].name}</span>
                                     <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block">Thần Đồng {SUBJECTS[id].name.split(' ')[0]}</span>
                                   </div>
                                </div>
                                <div className="bg-emerald-500 text-slate-950 font-black text-xl px-3 py-1 rounded-xl shadow-lg border-2 border-emerald-300">
                                  {level}
                                </div>
                             </div>
                             
                             <div className="bg-slate-950/50 p-3 rounded-2xl border border-slate-800 relative z-10 mt-auto">
                                <p className="text-[10px] text-slate-400 font-bold mb-1">Hiệu ứng kích hoạt:</p>
                                <p className="text-emerald-400 font-black text-sm italic">+ {buff}% Sức Mạnh khi thi đấu {SUBJECTS[id].name}</p>
                             </div>
                          </div>
                      )})}
                   </div>
                 </div>
              </div>
           </motion.div>
        )}
        {showLevelUpModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-blue-950/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="bg-slate-900 border-4 border-blue-500 rounded-[2.5rem] p-10 shadow-[0_0_80px_rgba(59,130,246,0.4)] text-center relative max-w-sm"
            >
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center border-4 border-white shadow-2xl rotate-12">
                   <Trophy className="w-12 h-12 text-white" />
                </div>
              </div>

              <h2 className="text-4xl font-black text-white mt-8 mb-2 uppercase tracking-tighter italic">CẤP ĐỘ MỚI!</h2>
              <div className="text-6xl font-black text-blue-400 mb-6 drop-shadow-lg">LV.{gameState.player.level}</div>
              
              <p className="text-slate-400 mb-8 font-medium italic">"Sức mạnh tri thức trong bạn đang bùng nổ. Hãy tiếp tục khai phá kho tàng kiến thức này!"</p>
              
              <button
                onClick={() => setShowLevelUpModal(false)}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 border-b-4 border-blue-800"
              >
                TIẾP TỤC
              </button>
            </motion.div>
          </motion.div>
        )}

        {showJobChangeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-xl w-full bg-slate-900 border-4 border-amber-500 rounded-[2rem] p-8 shadow-[0_0_50px_rgba(245,158,11,0.3)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-600" />
              
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-amber-500/20 rounded-2xl flex items-center justify-center border-2 border-amber-500/50 shadow-lg shadow-amber-500/20">
                  <Sparkles className="w-12 h-12 text-amber-500 animate-pulse" />
                </div>
              </div>

              <h3 className="text-4xl font-black text-amber-500 text-center mb-2 uppercase tracking-tighter italic">Thăng Hoa Cảnh Giới!</h3>
              <p className="text-slate-300 text-center mb-8 font-medium italic">"Bạn đã đạt đến giới hạn của một Tập Sự. Hãy chọn con đường thực sự của mình."</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(Object.keys(JOB_DATA) as JobType[]).filter(j => j !== 'Novice').map(j => (
                  <button
                    key={j}
                    onClick={() => {
                      changeJob(j);
                      setShowJobChangeModal(false);
                    }}
                    className="group bg-slate-800/50 hover:bg-amber-600/20 border-2 border-slate-700 hover:border-amber-500 p-4 rounded-2xl transition-all text-left flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-2xl group-hover:bg-amber-500 transition-colors">
                      {j === 'Logician' ? '🔢' : j === 'Sage' ? '⚗️' : j === 'Wordsmith' ? '✍️' : j === 'Guardian' ? '🏛️' : '🌏'}
                    </div>
                    <div>
                      <h4 className="font-black text-white uppercase tracking-tight group-hover:text-amber-400">{JOB_DATA[j].name}</h4>
                      <p className="text-xs text-slate-500 leading-tight mt-1">{JOB_DATA[j].description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showResetConfirm && (
          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
             <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="max-w-md w-full bg-slate-900 border-2 border-red-500/50 rounded-2xl p-6 shadow-[0_0_50px_rgba(239,68,68,0.2)]"
             >
                <div className="flex justify-center mb-4">
                   <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/30">
                      <LogOut className="w-8 h-8 text-red-500" />
                   </div>
                </div>
                <h3 className="text-2xl font-black text-center text-white mb-2 uppercase tracking-tighter">Cảnh báo nghiêm trọng</h3>
                <p className="text-center text-slate-400 mb-8 font-medium">Bạn có chắc chắn muốn reset toàn bộ tiến trình game không? Mọi cấp độ, trang bị và điểm số sẽ biến mất vĩnh viễn và bạn sẽ bắt đầu lại từ đầu.</p>
                <div className="flex gap-4">
                   <button 
                      onClick={() => setShowResetConfirm(false)}
                      className="flex-1 glass-panel px-6 py-3 rounded-xl font-black uppercase text-sm tracking-widest text-slate-400 hover:text-white transition-colors"
                   >
                     Hủy bỏ
                   </button>
                   <button 
                      onClick={async () => {
                        setShowResetConfirm(false);
                        await resetGame();
                        setScene('intro');
                      }}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-black uppercase text-sm tracking-widest transition-colors shadow-lg shadow-red-500/25"
                   >
                     Xác nhận
                   </button>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 pt-28 pb-12 px-4 md:px-8 w-full overflow-x-hidden">
        <AnimatePresence mode="wait">
          {scene === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] gap-8"
          >
            <h1 className="text-5xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 mb-4 uppercase tracking-tighter">
              Kỷ Nguyên Lớp 6
            </h1>
            <RPGDialog 
              text={`Hỡi hiệp sĩ ${user.displayName?.split(' ').pop()}! Thế giới đang chìm trong Kỷ Nguyên Vô Tri. Những con quái vật của sự lười biếng đang phong ấn các Tháp Tri Thức. Bạn phải khai mở tâm trí, tiếp thu cổ thuật (bài học) và đánh bại chúng bằng thanh kiếm trí tuệ!`}
              speaker="Đền Thờ Tri Thức"
              onComplete={() => setScene('home')}
            />
          </motion.div>
        )}

        {scene === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-6xl mx-auto"
          >
            {/* New Daily Header */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
               <div className="lg:col-span-3 glass-panel rpg-border p-8 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 bg-blue-500/5">
                  <div className="w-24 h-24 bg-slate-900 rounded-[2rem] flex items-center justify-center text-5xl shrink-0 floating border-2 border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                     {gameState.player.activePetId ? gameState.player.pets.find(p => p.id === gameState.player.activePetId)?.icon : '🛡️'}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                     <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                        <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">Chào mừng, {gameState.player.name}!</h3>
                        <div className="bg-amber-500 text-amber-950 text-[10px] font-black px-3 py-1 rounded-full shadow-lg">STREAK: {gameState.player.streak} NGÀY</div>
                     </div>
                     <p className="text-slate-400 text-sm italic font-medium leading-relaxed">"Sức mạnh của tri thức không nằm ở việc sở hữu nó, mà ở việc không ngừng mài giũa nó mỗi ngày."</p>
                  </div>
               </div>

               {/* Daily Quests Summary */}
               <div className="glass-panel rpg-border p-6 rounded-[2.5rem] bg-indigo-500/5 flex flex-col justify-center">
                  <div className="flex justify-between items-center mb-4">
                     <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Nhiệm vụ hôm nay</span>
                     <Timer className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="space-y-3">
                     {gameState.player.dailyQuests.map(q => (
                        <div key={q.id} className="flex flex-col gap-1.5">
                           <div className="flex items-center gap-2">
                             <div className={`w-1.5 h-1.5 rounded-full ${q.isCompleted ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-slate-700'}`} />
                             <span className={`text-[9px] font-bold flex-1 tracking-tight ${q.isCompleted ? 'text-slate-300' : 'text-slate-500'}`}>{q.title}</span>
                             {q.isCompleted && !q.isClaimed && (
                                <button onClick={(e) => { e.stopPropagation(); claimQuestReward(q.id); }} className="text-[8px] font-black text-amber-500 uppercase hover:underline">NHẬN</button>
                             )}
                           </div>
                           <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                              <motion.div 
                                className="h-full bg-indigo-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${(q.current / q.target) * 100}%` }}
                              />
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>

            <div className="text-center mb-16">
              <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-4">Chọn Con Đường Tri Thức</h2>
              <p className="text-slate-500 font-mono text-sm uppercase tracking-[0.4em]">Mỗi môn học là một hành trình huyền thoại</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {(Object.keys(SUBJECTS) as SubjectId[]).map((id) => (
                <motion.button
                  key={id}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => selectSubject(id)}
                  className="bg-slate-900 border-2 border-slate-800 rounded-[2.5rem] p-8 flex flex-col items-center gap-4 group transition-all hover:border-blue-500 shadow-xl"
                >
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-2xl transition-transform group-hover:rotate-12 ${
                    id === 'math' ? 'bg-blue-500/20 text-blue-400' :
                    id === 'literature' ? 'bg-red-500/20 text-red-400' :
                    id === 'english' ? 'bg-green-500/20 text-green-400' :
                    id === 'physics' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {getSubjectIcon(id)}
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-black text-white uppercase tracking-tighter">{SUBJECTS[id].name}</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">100 Chương Truyền Thuyết</p>
                  </div>
                </motion.button>
              ))}

              <button 
                onClick={() => {
                  if (isAdminAuthenticated) {
                    setScene('admin');
                  } else {
                    setShowAdminAuth(true);
                  }
                }}
                className="col-span-full mt-12 glass-panel rpg-border p-8 flex items-center justify-center gap-6 group hover:scale-[1.01] transition-transform border-indigo-500/30"
              >
                <div className="p-4 bg-indigo-500/20 rounded-2xl">
                   <Settings className="w-10 h-10 text-indigo-500" />
                </div>
                <div className="text-left">
                  <h4 className="text-2xl font-black text-indigo-400 italic tracking-tighter uppercase">DÀNH CHO PHỤ HUYNH</h4>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Thiết lập & Quản lý (Yêu cầu mật mã)</p>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {scene === 'map' && activeSubject && (
          <motion.div
            key="map"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="max-w-6xl mx-auto"
          >
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
              <button 
                onClick={() => setScene('home')}
                className="flex items-center gap-3 text-slate-500 hover:text-white transition-colors font-black uppercase text-xs tracking-widest"
              >
                <LogOut className="w-5 h-5 rotate-180" /> Thay đổi môn học
              </button>
              <h3 className="text-3xl font-black flex items-center gap-4 text-blue-400 italic tracking-tighter uppercase text-center md:text-left">
                 <MapIcon className="w-10 h-10" /> {SUBJECTS[activeSubject].name}: Tháp Tri Thức
              </h3>
              <div className="w-24 hidden md:block"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <button 
                onClick={() => setScene('shop')}
                className="col-span-full glass-panel rpg-border p-6 flex items-center justify-center gap-6 group hover:scale-[1.02] transition-transform shadow-2xl border-amber-500/30"
              >
                <div className="w-16 h-16 bg-amber-500 rounded-3xl flex items-center justify-center text-3xl shadow-lg rotate-[-5deg] group-hover:rotate-0 transition-transform">
                   🏰
                </div>
                <div className="text-left">
                  <h4 className="text-xl font-black text-amber-500 italic tracking-tighter uppercase">CỬA HÀNG THIÊN HÀ</h4>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">Trao đổi bảo vật hiếm</p>
                </div>
              </button>

              {CHAPTERS.filter(c => c.subjectId === activeSubject).map((chapter, sIdx) => {
                const idx = CHAPTERS.findIndex(c => c.id === chapter.id);
                // For a specific subject, we index them by their appearance in that subject
                const subjectChapters = CHAPTERS.filter(c => c.subjectId === activeSubject);
                const localIdx = subjectChapters.findIndex(c => c.id === chapter.id);
                
                const isCompleted = gameState.completedChapters.includes(chapter.id);
                // Unlock logic: First is always unlocked, or if previous in THIS subject is completed
                const isFirst = localIdx === 0;
                const prevCompleted = localIdx > 0 && gameState.completedChapters.includes(subjectChapters[localIdx - 1].id);
                const levelUnlocked = gameState.player.level >= chapter.requiredLevel;
                const isLocked = !isCompleted && !isFirst && !prevCompleted && !levelUnlocked;
                
                return (
                  <motion.button
                    key={chapter.id}
                    whileHover={!isLocked ? { scale: 1.05, y: -10 } : {}}
                    whileTap={!isLocked ? { scale: 0.95 } : {}}
                    onClick={() => {
                      if (!isLocked) {
                        startChapter(idx);
                      }
                    }}
                    disabled={isLocked}
                    className={`relative p-8 rounded-[2.5rem] border-2 transition-all flex flex-col gap-6 text-left shadow-xl ${
                      isCompleted 
                      ? 'glass-panel border-green-500/30' 
                      : !isLocked
                      ? 'glass-panel border-blue-500 shadow-blue-500/20'
                      : 'bg-black/40 border-slate-800 opacity-40 grayscale'
                    }`}
                  >
                    <div className="flex justify-between w-full items-start">
                      <div className={`p-4 rounded-2xl ${isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {getSubjectIcon(chapter.subjectId)}
                      </div>
                      {isCompleted && (
                        <div className="bg-green-500 p-2 rounded-full shadow-lg">
                           <Trophy className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex gap-2 mb-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Giai đoạn {localIdx + 1}</span>
                        <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">• Lvl {chapter.requiredLevel}</span>
                      </div>
                      <span className="text-xl font-black text-white leading-tight block tracking-tight uppercase italic">{chapter.title}</span>
                    </div>
                    
                    {isLocked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-[2.5rem] backdrop-blur-[2px] z-10">
                         <div className="text-[10px] bg-slate-900 px-4 py-2 rounded-full font-black uppercase tracking-[0.2em] text-slate-500 border border-slate-800">Bị Phong Ấn</div>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {scene === 'lesson' && (
          <motion.div
            key="lesson"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="max-w-4xl mx-auto px-4"
          >
            <div className="bg-slate-900 border-4 border-slate-800 rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row min-h-[70vh]">
              {/* Sidebar: Subject Identity */}
              <div className="md:w-1/3 bg-slate-950 p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-800 relative">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-blue-500" />
                 
                 <div className="w-24 h-24 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-5xl mb-6 shadow-2xl border border-emerald-500/20 floating">
                    {getSubjectIcon(CHAPTERS[activeChapterIndex].subjectId)}
                 </div>
                 
                 <h2 className="text-2xl font-black text-white uppercase tracking-tighter leading-tight mb-2">
                    {SUBJECTS[CHAPTERS[activeChapterIndex].subjectId].name}
                 </h2>
                 <p className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.3em] font-bold">
                    Thư Viện Pháp Thuật
                 </p>
                 
                 <div className="mt-auto pt-8 flex flex-col gap-3 w-full">
                    <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 text-left">
                       <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest mb-1">Mục tiêu</p>
                       <p className="text-slate-300 text-xs italic">"{CHAPTERS[activeChapterIndex].description}"</p>
                    </div>
                 </div>
              </div>

              {/* Main Content: The Lesson */}
              <div className="flex-1 flex flex-col bg-slate-900/40">
                 <div className="p-8 md:p-12 flex-1 overflow-y-auto max-h-[60vh] custom-scrollbar">
                    <div className="flex items-center gap-3 mb-8">
                       <div className="h-px flex-1 bg-slate-800" />
                       <span className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">Cuộn giấy tri thức</span>
                       <div className="h-px flex-1 bg-slate-800" />
                    </div>

                    <h1 className="text-3xl font-black text-white tracking-tighter mb-8 italic">
                       {CHAPTERS[activeChapterIndex].title}
                    </h1>

                    <div className="prose prose-invert prose-emerald max-w-none text-slate-300">
                       <Markdown>{CHAPTERS[activeChapterIndex].lesson}</Markdown>
                    </div>

                    {lessonHint && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-8 bg-indigo-500/10 border-l-4 border-indigo-500 p-6 rounded-r-3xl relative overflow-hidden"
                        >
                          <div className="absolute top-2 right-4 opacity-10 pointer-events-none">
                            <BrainCircuit className="w-16 h-16 text-indigo-400" />
                          </div>
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="w-5 h-5 text-indigo-400" />
                            <span className="text-[10px] uppercase font-black tracking-widest text-indigo-300">Ghi chú từ Linh hồn Thư viện</span>
                          </div>
                          <div className="text-sm text-indigo-100 italic font-medium leading-relaxed prose prose-invert prose-sm max-w-none">
                            <Markdown>{lessonHint}</Markdown>
                          </div>
                        </motion.div>
                    )}

                    {!hasReadLesson && (
                       <div className="mt-12 p-8 rounded-3xl bg-emerald-500/5 border-2 border-dashed border-emerald-500/20 text-center flex flex-col md:flex-row items-center gap-6">
                          <div className="flex-1">
                            <BrainCircuit className="w-12 h-12 text-emerald-500 mx-auto mb-4 animate-pulse" />
                            <h4 className="text-white font-bold mb-2 uppercase tracking-tighter">Bạn đã hiểu ý nghĩa của bài học này?</h4>
                            <p className="text-slate-400 text-xs mb-6">Mọi chiến thắng đều bắt nguồn từ sự thấu hiểu. Đừng vội vàng, tri thức là vũ khí mạnh nhất!</p>
                            <button 
                              onClick={() => setHasReadLesson(true)}
                              className="w-full px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-emerald-900/30 active:scale-95"
                            >
                               Tôi đã lĩnh hội tri thức
                            </button>
                          </div>
                          <div className="w-px h-24 bg-slate-800 hidden md:block" />
                          <div className="flex-1">
                            <button
                              onClick={fetchLessonHint}
                              disabled={isLoadingLessonHint}
                              className="w-full group glass-panel border-indigo-500/30 p-6 rounded-3xl hover:border-indigo-500 transition-all flex flex-col items-center gap-3 relative overflow-hidden"
                            >
                               <div className="absolute inset-0 bg-indigo-500 opacity-0 group-hover:opacity-5 transition-opacity" />
                               <Sparkles className={`w-10 h-10 text-indigo-400 group-hover:scale-125 transition-transform ${isLoadingLessonHint ? 'animate-spin' : ''}`} />
                               <div>
                                 <span className="text-xs font-black uppercase tracking-widest text-indigo-300 block mb-1">Tham vấn AI</span>
                                 <span className="text-[8px] text-slate-500 uppercase font-black">Linh hồn sẽ giải thích rõ hơn cho bạn</span>
                               </div>
                            </button>
                          </div>
                       </div>
                    )}
                 </div>

                 {/* Footer: Action Gear */}
                 <div className="p-8 border-t border-slate-800 bg-slate-950/30 flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => setScene('map')}
                      className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
                    >
                      QUAY LẠI
                    </button>
                    
                    <AnimatePresence mode="wait">
                       {hasReadLesson ? (
                          <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            key="start-btn"
                            onClick={startBattle}
                            className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 border-b-4 border-slate-900/50 shadow-2xl"
                          >
                            <Sword className="w-5 h-5 flex-shrink-0" />
                            Xông vào Chiến Trường
                          </motion.button>
                       ) : (
                          <div className="flex-1 py-4 bg-slate-800/50 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 cursor-not-allowed border-2 border-dashed border-slate-700">
                             <Lock className="w-5 h-5" />
                             Bị phong ấn
                          </div>
                       )}
                    </AnimatePresence>
                 </div>
              </div>
            </div>
          </motion.div>
        )}

        {scene === 'battle' && activeSubject && (
          <motion.div
            key="battle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="max-w-6xl mx-auto min-h-[85vh] flex flex-col pb-8"
          >
            <div className="battle-arena rpg-border rounded-[3rem] p-8 flex flex-col shadow-2xl relative mb-6 overflow-hidden">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
                   <div className="glass-panel rpg-border px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-400 flex items-center gap-2">
                      <Zap className="w-3 h-3 animate-pulse" />
                      Chiến Trường Tri Thức: {SUBJECTS[activeSubject].name}
                   </div>
                </div>

                <AnimatePresence>
                   {floatingNumbers.map((num) => (
                      <motion.div
                         key={num.id}
                         initial={{ opacity: 1, y: `${num.y}%`, x: `${num.x}%`, scale: 0.5 }}
                         animate={{ opacity: 0, y: `${num.y - 20}%`, scale: 1.5 }}
                         exit={{ opacity: 0 }}
                         transition={{ duration: 0.8, ease: "easeOut" }}
                         className={`absolute z-50 text-4xl font-black italic tracking-tighter drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] ${
                            num.type === 'damage' ? 'text-red-500' :
                            num.type === 'heal' ? 'text-emerald-400' :
                            'text-amber-400 text-5xl'
                         }`}
                      >
                         {num.text}
                      </motion.div>
                   ))}
                </AnimatePresence>

               {/* Battle Visuals */}
               <div className="flex-1 flex justify-between items-center relative py-12 md:py-20 px-2 sm:px-4 md:px-32">
                  {/* Player Side */}
                  <div className="flex flex-col items-center relative w-1/3">
                    <motion.div 
                      className="w-16 h-16 md:w-24 md:h-24 bg-blue-600 rounded-2xl md:rounded-3xl flex items-center justify-center border-2 md:border-4 border-white shadow-[0_0_50px_rgba(59,130,246,0.6)] floating rpg-border z-10"
                      animate={battleFeedback?.show ? { scale: [1, 1.2, 1], rotate: battleFeedback.correct ? [0, -10, 10, 0] : [0, 5, -5, 0] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                       <Sword className="w-8 h-8 md:w-12 md:h-12 text-white" />
                    </motion.div>
                    <div className="mt-4 md:mt-8 flex flex-col items-center glass-panel p-2 md:p-4 rounded-xl md:rounded-2xl border-blue-500/50 w-[120%] z-20">
                       <span className="text-[8px] md:text-[10px] uppercase font-black text-blue-400 tracking-[0.2em] mb-1 md:mb-2 leading-none whitespace-nowrap">Hiệp Sĩ Bé</span>
                       
                       {/* HP Bar */}
                       <div className="w-full h-2 md:h-3 bg-slate-900 border border-slate-700 rounded-full overflow-hidden mb-1">
                          <motion.div 
                            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-[0_0_10px_rgba(52,211,153,0.5)]" 
                            animate={{ width: `${(gameState.player.hp / gameState.player.maxHp) * 100}%` }} 
                          />
                       </div>

                       {/* Mana Bar */}
                       <div className="w-full h-1 md:h-2 bg-slate-900 border border-slate-700 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-gradient-to-r from-blue-400 to-indigo-600 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                            animate={{ width: `${(gameState.player.mana / gameState.player.maxMana) * 100}%` }} 
                          />
                       </div>

                       {/* Battle Skills */}
                       <div className="flex gap-2 mt-3 overflow-x-auto w-full justify-center py-1 no-scrollbar">
                         {gameState.player.unlockedSkills.map(sid => {
                           const s = SKILLS[sid];
                           if (!s) return null;
                           const canAfford = gameState.player.mana >= s.manaCost;
                           return (
                             <button
                               key={sid}
                               onClick={() => handleUseSkill(s)}
                               disabled={!canAfford || monsterHp <= 0 || isDefeated}
                               className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all border-2 shadow-lg ${canAfford ? 'bg-slate-800 border-indigo-500 active:scale-95 hover:border-white' : 'bg-slate-900 border-slate-800 opacity-40 grayscale cursor-not-allowed'}`}
                               title={`${s.name} (${s.manaCost} MP)`}
                             >
                               {s.icon}
                             </button>
                           );
                         })}
                       </div>
                    </div>
                  </div>

                  {/* VS Indicator */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center w-1/3 pointer-events-none z-0">
                     <div className="text-6xl md:text-[10rem] font-black italic text-white/5 tracking-tighter select-none leading-none">VS</div>
                     
                     {/* Combat Log overlay */}
                     <div className="absolute top-[60%] w-48 md:w-64 h-24 overflow-hidden mask-fade-y pointer-events-none">
                        <div className="flex flex-col items-center gap-1">
                           <AnimatePresence initial={false}>
                              {combatLog.map((log) => (
                                 <motion.div
                                    key={log.id}
                                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className={`text-[8px] md:text-[10px] font-black uppercase tracking-widest px-2 md:px-3 py-1 rounded-full border text-center ${
                                       log.type === 'player' ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'
                                    }`}
                                 >
                                    <span className="line-clamp-1">{log.text}</span>
                                 </motion.div>
                              ))}
                           </AnimatePresence>
                        </div>
                     </div>
                  </div>
                  
                  {/* Monster Side */}
                  <div className="flex flex-col items-center relative w-1/3">
                    <motion.div 
                      key={currentMonster.id}
                      className={`w-20 h-20 md:w-32 md:h-32 rounded-2xl md:rounded-3xl border-2 md:border-4 border-slate-700 flex items-center justify-center text-4xl md:text-7xl bg-slate-800 shadow-2xl relative z-10 ${isVictory ? 'scale-0 opacity-0' : 'scale-100 opacity-100 opacity-90'}`}
                      animate={battleFeedback?.show ? { x: battleFeedback.correct ? [0, -20, 20, -20, 20, 0] : [0, 10, -10, 0] } : { y: [0, -15, 0] }}
                      transition={{ duration: 0.3, y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
                    >
                       <div className="absolute inset-0 bg-red-600 opacity-10 animate-pulse rounded-[inherit]" />
                       {getSubjectIcon(activeSubject)}
                    </motion.div>
                    <div className="mt-4 md:mt-8 flex flex-col items-center glass-panel p-2 md:p-4 rounded-xl md:rounded-2xl border-red-500/50 w-[120%] z-20">
                       <span className="text-[8px] md:text-[10px] uppercase font-black text-red-500 tracking-[0.2em] mb-1 md:mb-2 leading-none whitespace-nowrap overflow-hidden text-ellipsis w-full text-center">{currentMonster.name}</span>
                       <div className="w-full h-2 md:h-4 bg-slate-900 border border-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-gradient-to-r from-red-500 to-red-700 shadow-[0_0_20px_rgba(220,38,38,0.6)]" 
                            animate={{ width: `${(monsterHp / currentMonster.hp) * 100}%` }} 
                          />
                       </div>
                    </div>
                  </div>
               </div>

               <AnimatePresence>
                 {battleFeedback?.show && (
                   <motion.div
                     initial={{ scale: 0, opacity: 0, rotate: -20 }}
                     animate={{ scale: 2, opacity: 1, rotate: 0 }}
                     exit={{ scale: 3, opacity: 0 }}
                     className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 font-black text-8xl uppercase tracking-tighter italic ${
                       battleFeedback.correct ? 'text-blue-400 drop-shadow-[0_0_40px_rgba(59,130,246,0.9)]' : 'text-red-500 drop-shadow-[0_0_40px_rgba(239,68,68,0.9)]'
                     }`}
                   >
                     {battleFeedback.correct ? 'CRITICAL!' : 'MISS!'}
                    </motion.div>
                  )}
                  {isDefeated && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] bg-slate-950 border-4 border-red-500 p-12 rounded-[3rem] shadow-[0_0_100px_rgba(239,68,68,0.5)] text-center w-[90vw] max-w-md"
                    >
                       <X className="w-24 h-24 text-red-500 mx-auto mb-6 animate-bounce" />
                       <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-4">THẤT BẠI</h2>
                       <p className="text-slate-400 font-medium italic mb-8">Tri thức của bạn chưa đủ để phong ấn thực thể này. Hãy quay lại Đền Thờ và rèn luyện thêm lý thuyết!</p>
                       <div className="text-xs font-black text-red-500 uppercase tracking-widest animate-pulse">Đang dịch chuyển về Tháp Tri Thức...</div>
                    </motion.div>
                  )}
                </AnimatePresence>

               {/* Question Panel */}
               {currentQuestion && (
               <div className="glass-panel rpg-border p-8 rounded-[2.5rem] mt-auto">
                 <div className="flex justify-between items-start gap-8 mb-8">
                   <h4 className="text-2xl md:text-3xl font-black text-white italic tracking-tight leading-snug">
                     {currentQuestion.text}
                   </h4>
                   <button
                     onClick={fetchHint}
                     disabled={isLoadingHint}
                     className="glass-panel rpg-border p-4 hover:border-indigo-500/50 transition-all group flex flex-col items-center gap-1 min-w-[120px]"
                   >
                     <Sparkles className={`w-8 h-8 text-indigo-400 group-hover:scale-125 transition-transform ${isLoadingHint ? 'animate-spin' : ''}`} />
                     <span className="text-[10px] uppercase font-black tracking-widest text-indigo-300">Tham Vấn AI</span>
                   </button>
                 </div>
                 
                 {hint && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-indigo-500/10 border-l-4 border-indigo-500 p-5 mb-8 rounded-r-2xl"
                    >
                      <p className="text-sm text-indigo-200 italic font-medium leading-relaxed font-display">"{hint}"</p>
                    </motion.div>
                 )}

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    {shuffledOptions.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(opt.index)}
                        disabled={battleFeedback?.show}
                        className="glass-panel p-4 md:p-6 rounded-2xl border-2 border-slate-700/50 hover:border-blue-500 hover:bg-blue-500/10 text-left transition-all group relative overflow-hidden flex items-center min-h-[70px] md:min-h-[80px]"
                      >
                         <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                         <div className="flex items-center gap-3 md:gap-4 w-full">
                            <span className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-xl bg-slate-800 flex items-center justify-center font-black text-xs md:text-sm text-slate-500 group-hover:text-blue-400 group-hover:bg-blue-900/30 transition-colors border border-slate-700">
                               {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="font-bold text-slate-200 text-sm md:text-lg whitespace-normal break-words">{opt.text}</span>
                         </div>
                      </button>
                    ))}
                 </div>
               </div>
               )}
            </div>
            
            <div className="flex justify-center">
              <button 
                onClick={() => setScene('map')}
                className="text-slate-500 hover:text-red-400 transition-colors uppercase tracking-[0.3em] text-[10px] font-black italic bg-slate-900/50 px-6 py-2 rounded-full border border-slate-800"
              >
                ← Bỏ chạy (Run Away)
              </button>
            </div>
          </motion.div>
        )}

        {scene === 'story' && (
           <motion.div
             key="story"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] gap-8"
           >
             <motion.div
               animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
               transition={{ repeat: Infinity, duration: 2 }}
               className="w-32 h-32 bg-amber-500/20 rounded-full flex items-center justify-center border-4 border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.4)] mb-4"
             >
               <Sparkles className="w-16 h-16 text-amber-500" />
             </motion.div>
             
             <div className="text-center">
                <h2 className="text-3xl font-black uppercase text-amber-400 tracking-tighter">
                  CHIẾN THẮNG HUY HOÀNG!
                </h2>
                <div className="flex items-center justify-center gap-4 mt-2 text-slate-400 font-mono text-sm">
                   <div className="flex items-center gap-1 font-bold text-blue-400">XP +{currentMonster.rewardXp}</div>
                   <div className="flex items-center gap-1"><Trophy className="w-4 h-4 text-amber-500" /> +{currentMonster.rewardPoints} Tiềm năng</div>
                </div>
             </div>
             
             <RPGDialog 
               text={`${completionItem ? `Thật tuyệt vời! Quái vật tan biến và để lại [${completionItem.name}]. ` : ''}${CHAPTERS[activeChapterIndex].content}`}
               speaker="Thư Viện Tri Thức"
               onComplete={() => {
                 setCompletionItem(null);
                 setScene('map');
               }}
             />
           </motion.div>
        )}

        {scene === 'inventory' && (
           <motion.div key="inventory" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-6xl mx-auto pb-20">
              <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 text-center sm:text-left">
                 <h3 className="text-3xl font-black flex items-center justify-center sm:justify-start gap-4 text-blue-400 italic tracking-tighter uppercase w-full sm:w-auto">
                     <Package className="w-10 h-10 shrink-0" /> Hành Trang Hiệp Sĩ
                  </h3>
                  <button onClick={() => setScene('map')} className="glass-panel rpg-border px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all shadow-lg active:scale-95 whitespace-nowrap">
                     Quay Lại [ESC]
                  </button>
               </div>

               {/* Job & Mastery Section */}
               <div className="glass-panel rpg-border p-6 rounded-3xl mb-8">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                     <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto text-center sm:text-left">
                        <div className="w-20 h-20 bg-indigo-500/10 rounded-3xl flex items-center justify-center border-2 border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.3)] shrink-0">
                           <span className="text-4xl floating">
                              {gameState.player.job === 'Novice' ? '🛡️' : 
                               gameState.player.job === 'Logician' ? '🔢' : 
                               gameState.player.job === 'Sage' ? '⚗️' : 
                               gameState.player.job === 'Wordsmith' ? '✍️' : 
                               gameState.player.job === 'Guardian' ? '🏛️' : '🌏'}
                           </span>
                        </div>
                        <div>
                           <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Nghề nghiệp hiện tại</h4>
                           <p className="text-3xl font-black text-white italic tracking-tighter uppercase font-display">{JOB_DATA[gameState.player.job].name}</p>
                        </div>
                     </div>
                     
                     <div className="flex-1 w-full flex flex-col justify-center">
                        <div className="flex justify-between items-end mb-2">
                           <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-tight">Tiến độ bậc thầy (Mastery)</span>
                           <span className="text-xs font-black text-white bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30 whitespace-nowrap">CẤP {Math.floor(gameState.player.jobLevels[gameState.player.job])}</span>
                        </div>
                        <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden border border-white/5 shadow-inner">
                           <motion.div 
                              className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 shadow-[0_0_15px_rgba(139,92,246,0.5)]" 
                              animate={{ width: `${(gameState.player.jobLevels[gameState.player.job] % 1) * 100}%` }} 
                           />
                        </div>
                     </div>

                     <div className="flex flex-wrap justify-center gap-3 w-full md:w-auto shrink-0">
                        {(Object.keys(JOB_DATA) as JobType[]).map((j) => (
                           <button 
                              key={j}
                              onClick={() => changeJob(j)}
                              className={`w-12 h-12 rounded-2xl border-2 transition-all flex items-center justify-center relative overflow-hidden shrink-0 ${gameState.player.job === j ? 'border-amber-500 bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'border-slate-800 bg-black/40 hover:border-slate-600 hover:bg-slate-800/40'}`}
                              title={JOB_DATA[j].name}
                           >
                              <span className="text-xl relative z-10">
                                 {j === 'Novice' ? '🛡️' : j === 'Logician' ? '🔢' : j === 'Sage' ? '⚗️' : j === 'Wordsmith' ? '✍️' : j === 'Guardian' ? '🏛️' : '🌏'}
                              </span>
                              {gameState.player.job === j && <motion.div layoutId="job-select" className="absolute inset-0 bg-amber-500/10 pointer-events-none" />}
                           </button>
                        ))}
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Body Layout (6 units) */}
                  <div className="lg:col-span-6 glass-panel rpg-border rounded-[3rem] p-10 flex flex-col items-center relative overflow-hidden min-h-[750px] shadow-2xl">
                     <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                        <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2)_0%,transparent_70%)]" />
                     </div>

                    <div className="relative z-10 w-full flex justify-between items-start mb-6">
                       <div>
                          <p className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em] mb-1">Cấu trụ chi tiết</p>
                          <h4 className="text-xl font-black text-white italic tracking-tighter uppercase">Hiệp Sĩ Sơ Cấp</h4>
                       </div>
                       <div className="bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[10px] font-mono text-slate-300">TRỰC TIẾP</span>
                       </div>
                    </div>
                    
                    {/* Visual Doll for slots */}
                    <div className="relative w-full aspect-[3/4] max-w-[340px] flex items-center justify-center">
                       {/* Character Silhouette */}
                       <svg className="absolute w-full h-full text-slate-800/40" viewBox="0 0 100 140">
                          <path fill="currentColor" d="M50 5 Q50 5 50 5 A10 10 0 1 1 50 25 A10 10 0 1 1 50 5 Z M40 27 L60 27 Q75 30 80 50 L90 100 L75 105 L70 60 L65 70 L65 130 L52 135 L52 80 L48 80 L48 135 L35 130 L35 70 L30 60 L25 105 L10 100 L20 50 Q25 30 40 27 Z" />
                       </svg>

                       {/* Central Column Slots */}
                       <EquipmentSlotBox 
                         label="ĐẦU" 
                         slot="head" 
                         instanceId={gameState.player.equipped.head} 
                         style={{ top: '2%', left: '50%', transform: 'translateX(-50%)' }}
                         onUnequip={() => unequipSlot('head')}
                       />
                       <EquipmentSlotBox 
                         label="CỔ" 
                         slot="neck" 
                         instanceId={gameState.player.equipped.neck} 
                         style={{ top: '18%', left: '50%', transform: 'translateX(-50%)' }}
                         onUnequip={() => unequipSlot('neck')}
                       />
                       <EquipmentSlotBox 
                         label="THÂN" 
                         slot="torso" 
                         instanceId={gameState.player.equipped.torso} 
                         style={{ top: '38%', left: '50%', transform: 'translateX(-50%)' }}
                         onUnequip={() => unequipSlot('torso')}
                       />
                       <EquipmentSlotBox 
                         label="THẮT LƯNG" 
                         slot="waist" 
                         instanceId={gameState.player.equipped.waist} 
                         style={{ top: '56%', left: '50%', transform: 'translateX(-50%)' }}
                         onUnequip={() => unequipSlot('waist')}
                       />
                       <EquipmentSlotBox 
                         label="CHÂN" 
                         slot="legs" 
                         instanceId={gameState.player.equipped.legs} 
                         style={{ top: '74%', left: '50%', transform: 'translateX(-50%)' }}
                         onUnequip={() => unequipSlot('legs')}
                       />
                       <EquipmentSlotBox 
                         label="BÀN CHÂN" 
                         slot="feet" 
                         instanceId={gameState.player.equipped.feet} 
                         style={{ top: '91%', left: '50%', transform: 'translateX(-50%)' }}
                         onUnequip={() => unequipSlot('feet')}
                       />

                       {/* Symmetrical / Side Slots */}
                       <EquipmentSlotBox 
                         label="VAI" 
                         slot="shoulders" 
                         instanceId={gameState.player.equipped.shoulders} 
                         style={{ top: '24%', left: '15%', transform: 'none' }}
                         onUnequip={() => unequipSlot('shoulders')}
                       />
                       <EquipmentSlotBox 
                         label="TAY" 
                         slot="hands" 
                         instanceId={gameState.player.equipped.hands} 
                         style={{ top: '55%', left: '5%', transform: 'none' }}
                         onUnequip={() => unequipSlot('hands')}
                       />

                       <EquipmentSlotBox 
                         label="VŨ KHÍ CHÍNH" 
                         slot="mainHand" 
                         instanceId={gameState.player.equipped.mainHand} 
                         style={{ top: '40%', right: '5%', transform: 'none' }}
                         onUnequip={() => unequipSlot('mainHand')}
                       />
                       <EquipmentSlotBox 
                         label="VŨ KHÍ PHỤ" 
                         slot="offHand" 
                         instanceId={gameState.player.equipped.offHand} 
                         style={{ top: '65%', right: '5%', transform: 'none' }}
                         onUnequip={() => unequipSlot('offHand')}
                       />
                    </div>
                    
                    <div className="w-full mt-10 space-y-4">
                        {gameState.player.attributePoints > 0 && (
                          <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl animate-pulse">
                            <span className="text-[10px] uppercase font-black text-emerald-400 tracking-wider">Điểm thuộc tính chưa dùng</span>
                            <span className="text-xl font-display font-black text-emerald-500">{gameState.player.attributePoints}</span>
                          </div>
                        )}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                           <StatCard label="Tấn công" value={playerStats.attack} color="text-red-400" description="Tăng sát thương: Sát thương = (10 + Tấn công * 2) * JobBonus" onAllocate={gameState.player.attributePoints > 0 ? () => allocateAttribute('attack') : undefined} />
                           <StatCard label="Phòng thủ" value={playerStats.defense} color="text-blue-400" description="Giảm sát thương: Giảm 2 sát thương per point" onAllocate={gameState.player.attributePoints > 0 ? () => allocateAttribute('defense') : undefined} />
                           <StatCard label="Tốc độ" value={playerStats.speed} color="text-emerald-400" description="Né tránh: 0.2% né tránh per point" onAllocate={gameState.player.attributePoints > 0 ? () => allocateAttribute('speed') : undefined} />
                           <StatCard label="Linh hoạt" value={playerStats.agility} color="text-amber-400" description="Chí mạng: 0.3% chí mạng per point" onAllocate={gameState.player.attributePoints > 0 ? () => allocateAttribute('agility') : undefined} />
                         </div>
                  </div>
               </div>

                 {/* Right: Inventory List (7 units) */}
                 <div className="lg:col-span-6 space-y-6 flex flex-col h-full min-h-[700px]">
                    <div className="bg-slate-900 border-2 border-slate-700 rounded-[2.5rem] p-8 flex-1 flex flex-col shadow-2xl relative overflow-hidden">
                       <div className="flex items-center justify-between mb-6">
                          <div>
                            <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-1">Kho Tri Thức</h4>
                            <p className="text-2xl font-black text-white italic tracking-tighter uppercase font-display">Túi Đồ Chiêm Tinh</p>
                          </div>
                          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                             <Package className="w-3 h-3 text-slate-500" />
                             <span className="text-[10px] font-mono text-slate-400">{gameState.player.inventory.length}</span>
                          </div>
                       </div>
                       
                       <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 h-0">
                          <div className="grid grid-cols-1 gap-4">
                             {gameState.player.inventory.length === 0 ? (
                               <div className="h-64 flex flex-col items-center justify-center text-slate-700 font-mono italic text-center p-8 border-2 border-dashed border-slate-800 rounded-3xl">
                                  <Package className="w-12 h-12 mb-4 opacity-20" />
                                  Chưa có cổ vật nào... <br/> Hãy vượt qua thử thách để khám phá!
                               </div>
                             ) : (
                               gameState.player.inventory.map((instance) => {
                                 const item = ITEMS[instance.itemId];
                                 const rarity = instance.rarity || Rarity.COMMON;
                                 const rarityInfo = RARITY_DATA[rarity];
                                 const isEquipped = Object.values(gameState.player.equipped).includes(instance.instanceId);
                                 
                                 return (
                                     <motion.div 
                                       key={instance.instanceId} 
                                       whileHover={{ scale: 1.01, x: 5 }} 
                                       layout
                                       className={`group relative p-5 rounded-3xl border-2 transition-all overflow-hidden ${isEquipped ? 'border-amber-500 bg-amber-500/5' : 'border-slate-800 bg-slate-950/50 hover:border-slate-600'}`}
                                     >
                                        {/* Rarity Accent */}
                                        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 -mr-16 -mt-16 rounded-full" style={{ backgroundColor: rarityInfo.color }} />
                                        
                                        <div className="flex gap-5 relative z-10 flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                                           <div className="relative cursor-pointer" onClick={() => item.type === 'equipment' && equipItem(instance.instanceId)}>
                                              <div className="w-14 h-14 bg-slate-900 border-2 border-slate-800 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                                 {item.icon}
                                              </div>
                                              {isEquipped && (
                                                <div className="absolute -bottom-1 -right-1 bg-amber-500 rounded-full p-1 border-2 border-slate-950 shadow-lg">
                                                  <Sparkles className="w-2 h-2 text-white" />
                                                </div>
                                              )}
                                           </div>
 
                                           <div className="flex-1 flex flex-col justify-center cursor-pointer w-full" onClick={() => item.type === 'equipment' && equipItem(instance.instanceId)}>
                                              <div className="flex items-center justify-between gap-2">
                                                 <h5 className="font-black text-sm text-slate-100 italic tracking-tight">{item.name}</h5>
                                                 <span className="text-[7px] font-black uppercase px-2 py-0.5 rounded-full border shrink-0" style={{ borderColor: rarityInfo.color, color: rarityInfo.color }}>
                                                    {rarityInfo.label}
                                                 </span>
                                              </div>
                                              <div className="text-[8px] text-slate-500 uppercase font-black tracking-widest mt-0.5">{item.slot || 'Dụng cụ'}</div>
                                              
                                              <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                                                 {Object.entries(instance.stats).map(([k, v]) => (v as number) > 0 && (
                                                    <div key={k} className="bg-slate-900/80 px-2 py-1 rounded-lg border border-slate-800 text-[8px] font-mono flex items-center gap-1.5 shadow-sm">
                                                       <span className="text-slate-500 uppercase">{k.substr(0, 3)}</span>
                                                       <span className="text-emerald-400 font-black">+{v}</span>
                                                    </div>
                                                 ))}
                                              </div>
                                           </div>

                                           <div className="w-full sm:w-auto mt-4 sm:mt-0 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
                                                <button 
                                                  onClick={(e) => {
                                                    e.stopPropagation();
                                                    discardItem(instance.instanceId);
                                                  }}
                                                  className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"
                                                >
                                                  Bán (+1⭐)
                                                </button>
                                           </div>
                                        </div>
                                     </motion.div>
                                 )
                               })
                             )}
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </motion.div>
        )}

        {scene === 'shop' && <ShopScene onBack={() => setScene('map')} />}
        {scene === 'admin' && (isAdmin || isAdminAuthenticated) && <AdminPanel onBack={() => setScene('map')} />}
      </AnimatePresence>
      </main>
    </motion.div>
  );
}

const ShopScene = ({ onBack }: { onBack: () => void }) => {
  const { shopItems, gameState, buyShopItem } = useGame();

  return (
    <motion.div 
      key="shop"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="max-w-6xl mx-auto pb-20"
    >
       <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6 text-center sm:text-left">
          <h2 className="text-3xl md:text-4xl font-black text-amber-500 tracking-tighter italic flex items-center gap-4 md:gap-6 uppercase font-display">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-3xl md:text-4xl shadow-xl rotate-[-5deg] shrink-0">🏰</div>
            <span className="leading-none">Cửa Hàng<br className="hidden sm:block md:hidden"/> Thiên Hà</span>
          </h2>
          <button onClick={onBack} className="glass-panel rpg-border px-6 md:px-8 py-3 md:py-4 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all shadow-lg active:scale-95 whitespace-nowrap">
             Thăm Ngàn [ESC]
          </button>
       </div>

       <div className="glass-panel rpg-border p-6 md:p-8 rounded-[2.5rem] mb-12 flex flex-col lg:flex-row justify-between items-center gap-8 shadow-2xl bg-amber-500/5 border-amber-500/20">
          <div className="flex items-center gap-6">
             <div className="w-20 h-20 bg-amber-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-amber-900/40 floating">
                <Trophy className="w-10 h-10 text-slate-950" />
             </div>
             <div>
                <p className="text-amber-500/60 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Số dư hiện tại</p>
                <div className="flex items-center gap-3">
                  <h3 className="text-5xl font-black text-amber-500 font-display italic tracking-tighter">{gameState.player.starPoints}</h3>
                  <span className="text-2xl">⭐️</span>
                </div>
             </div>
          </div>
          <div className="hidden md:block h-16 w-px bg-amber-500/20" />
          <div className="flex-1 flex flex-col items-center md:items-start">
             <p className="text-emerald-500/60 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Giá trị quy đổi tiền mặt</p>
             <div className="flex items-center gap-3">
                <h3 className="text-4xl font-black text-emerald-500 font-mono italic tracking-tighter">{(gameState.player.starPoints * 100).toLocaleString()}</h3>
                <span className="text-xl font-bold text-emerald-600">VNĐ</span>
             </div>
             <p className="text-[10px] text-slate-500 mt-1 italic font-bold">(100 sao = 10,000đ - Chỉ dành cho phụ huynh quy đổi)</p>
          </div>
          <div className="text-center md:text-right">
             <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2 italic">"Kiến thức là vàng, Điểm sao là hành trang"</p>
             <div className="flex items-center gap-2 text-amber-400 font-mono text-[10px] uppercase font-black tracking-widest">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Kết nối toàn cầu: Ổn định
             </div>
          </div>
       </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {shopItems.map((sItem) => {
               const bItem = ITEMS[sItem.itemId];
               if (!bItem) return null;
               const rarity = sItem.rarity || Rarity.COMMON;
               const canAfford = gameState.player.starPoints >= sItem.price;
               const inStock = sItem.stock !== 0;

               return (
                 <div key={sItem.id} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex gap-4 group hover:border-amber-500/50 transition-all">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl shrink-0" style={{ backgroundColor: `${RARITY_DATA[rarity].color}20`, border: `2px solid ${RARITY_DATA[rarity].color}` }}>
                       {bItem.icon}
                    </div>
                    <div className="flex-1">
                       <div className="flex justify-between items-start">
                          <h4 className="font-black text-lg" style={{ color: RARITY_DATA[rarity].color }}>
                             {sItem.nameOverride || bItem.name}
                          </h4>
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400 uppercase tracking-tighter">
                             {RARITY_DATA[rarity].label}
                          </span>
                       </div>
                       <p className="text-slate-500 text-xs mt-1 italic">
                          {sItem.descriptionOverride || bItem.description}
                       </p>
                       <div className="mt-4 flex items-center justify-between">
                          <div className="text-amber-500 font-black text-xl">{sItem.price} ⭐️</div>
                          <button 
                            disabled={!canAfford || !inStock}
                            onClick={() => buyShopItem(sItem)}
                            className={`px-6 py-2 rounded-xl font-black text-sm border-b-4 transition-all active:translate-y-1 active:border-b-0 ${canAfford && inStock ? 'bg-amber-500 border-amber-700 text-slate-950' : 'bg-slate-800 border-slate-900 text-slate-600'}`}
                          >
                             {inStock ? (canAfford ? 'MUA NGAY' : 'KHÔNG ĐỦ ĐIỂM') : 'HẾT HÀNG'}
                          </button>
                       </div>
                       {sItem.stock > 0 && (
                          <p className="text-[10px] text-right text-slate-600 mt-2">Còn lại: {sItem.stock}</p>
                       )}
                    </div>
                 </div>
               );
             })}

             {shopItems.length === 0 && (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-800 rounded-3xl">
                   <p className="text-slate-600 font-bold">Cửa hàng hiện đang trống... Hãy quay lại sau!</p>
                </div>
             )}
          </div>
       </motion.div>
     );
   };

const AdminPanel = ({ onBack }: { onBack: () => void }) => {
  const { addShopItem, removeShopItem, shopItems } = useGame();
  const [selectedItemId, setSelectedItemId] = useState('');
  const [price, setPrice] = useState(100);
  const [stock, setStock] = useState(-1);
  const [rarity, setRarity] = useState<Rarity>(Rarity.COMMON);
  const [customName, setCustomName] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customStats, setCustomStats] = useState<Partial<Stats>>({ attack: 0, defense: 0, health: 0 });

  const handleAdd = async () => {
    if (!selectedItemId) return;
    await addShopItem({
      itemId: selectedItemId,
      price,
      stock,
      rarity,
      nameOverride: customName || undefined,
      descriptionOverride: customDesc || undefined,
      customStats: (customStats.attack || customStats.defense || customStats.health) ? customStats : undefined
    });
    setSelectedItemId('');
    setCustomName('');
    setCustomDesc('');
    setCustomStats({ attack: 0, defense: 0, health: 0 });
  };

  return (
    <motion.div 
      key="admin"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto pb-20"
    >
       <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6 text-center sm:text-left">
          <h2 className="text-3xl md:text-4xl font-black text-indigo-500 italic tracking-tighter flex items-center justify-center sm:justify-start gap-4 md:gap-6 uppercase font-display">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-indigo-500 rounded-2xl flex items-center justify-center text-3xl md:text-4xl shadow-xl animate-spin-slow shrink-0">🛡️</div>
            Bảng Điều Khiển Phụ Huynh
          </h2>
          <button onClick={onBack} className="glass-panel rpg-border px-6 md:px-8 py-3 md:py-4 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all shadow-lg active:scale-95 whitespace-nowrap">
             Thoát [ESC]
          </button>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Creator Wing */}
          <div className="lg:col-span-12 glass-panel rpg-border p-10 rounded-[3rem] shadow-2xl relative overflow-hidden border-indigo-500/20 bg-indigo-500/5">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
             
             <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-8 flex items-center gap-3 font-display">
                <Sparkles className="w-6 h-6 text-indigo-400" />
                Thêm phần thưởng vào Cửa hàng
             </h3>
             
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-3">
                   <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Cổ vật</label>
                   <select 
                    value={selectedItemId} onChange={(e) => setSelectedItemId(e.target.value)}
                    className="w-full glass-panel border border-white/5 text-white p-4 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm font-bold bg-black/60 shadow-inner"
                   >
                      <option value="">-- Chọn Cổ Vật --</option>
                      {Object.values(ITEMS).map(i => (
                        <option key={i.id} value={i.id}>{i.name} ({i.type})</option>
                      ))}
                   </select>
                </div>
                <div className="space-y-3">
                   <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Phẩm cấp</label>
                   <select 
                    value={rarity} onChange={(e) => setRarity(e.target.value as Rarity)}
                    className="w-full glass-panel border border-white/5 text-white p-4 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm font-bold bg-black/60 shadow-inner"
                   >
                      {Object.values(Rarity).map(r => (
                        <option key={r} value={r}>{r.toUpperCase()}</option>
                      ))}
                   </select>
                </div>
                <div className="space-y-3">
                   <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Giá trị</label>
                   <div className="relative">
                      <input 
                        type="number" value={price} onChange={(e) => setPrice(parseInt(e.target.value))}
                        className="w-full glass-panel border border-white/5 text-white p-4 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm font-bold bg-black/60 shadow-inner"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500">⭐️</div>
                   </div>
                </div>
                <div className="space-y-3">
                   <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Số lượng</label>
                   <input 
                    type="number" value={stock} onChange={(e) => setStock(parseInt(e.target.value))}
                    placeholder="-1 = Vô hạn"
                    className="w-full glass-panel border border-white/5 text-white p-4 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm font-bold bg-black/60 shadow-inner"
                   />
                </div>

                {/* Custom Name & Description */}
                <div className="md:col-span-2 space-y-3">
                   <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Tên tùy chỉnh (VD: Gói 50k - Để trống nếu dùng mặc định)</label>
                   <input 
                    type="text" value={customName} onChange={(e) => setCustomName(e.target.value)}
                    placeholder="VD: Kiếm Gỗ Của Bố / Gói 50.000 VNĐ"
                    className="w-full glass-panel border border-white/5 text-white p-4 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm font-bold bg-black/60 shadow-inner"
                   />
                </div>
                <div className="md:col-span-2 space-y-3">
                   <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Mô tả tùy chỉnh</label>
                   <input 
                    type="text" value={customDesc} onChange={(e) => setCustomDesc(e.target.value)}
                    placeholder="VD: Phần thưởng quy đổi tiền mặt tương ứng 500 sao"
                    className="w-full glass-panel border border-white/5 text-white p-4 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm font-bold bg-black/60 shadow-inner"
                   />
                </div>

                {/* Custom Stats logic */}
                <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-black/20 p-4 rounded-2xl border border-white/5">
                   <div className="space-y-2">
                       <label className="text-[9px] font-black text-red-500 uppercase">Tấn công bonus</label>
                       <input 
                        type="number" value={customStats.attack} onChange={(e) => setCustomStats(prev => ({ ...prev, attack: parseInt(e.target.value) }))}
                        className="w-full bg-slate-900 border border-slate-800 text-white p-2 rounded-xl text-xs font-bold"
                       />
                   </div>
                   <div className="space-y-2">
                       <label className="text-[9px] font-black text-blue-500 uppercase">Phòng thủ bonus</label>
                       <input 
                        type="number" value={customStats.defense} onChange={(e) => setCustomStats(prev => ({ ...prev, defense: parseInt(e.target.value) }))}
                        className="w-full bg-slate-900 border border-slate-800 text-white p-2 rounded-xl text-xs font-bold"
                       />
                   </div>
                   <div className="space-y-2">
                       <label className="text-[9px] font-black text-emerald-500 uppercase">Máu bonus</label>
                       <input 
                        type="number" value={customStats.health} onChange={(e) => setCustomStats(prev => ({ ...prev, health: parseInt(e.target.value) }))}
                        className="w-full bg-slate-900 border border-slate-800 text-white p-2 rounded-xl text-xs font-bold"
                       />
                   </div>
                   <p className="col-span-1 sm:col-span-3 text-[9px] text-slate-500 italic mt-2 text-center">* Lưu ý: Chỉ dành cho Phụ Huynh thiết lập phần thưởng đặc biệt</p>
                </div>
             </div>
             
             <button 
              onClick={handleAdd}
              className="mt-10 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-5 rounded-2xl shadow-xl shadow-indigo-900/40 border-b-4 border-indigo-900 transition-all active:translate-y-1 active:border-b-0 uppercase tracking-[0.2em] text-xs"
             >
                Xác nhận Hiệu triệu lên Cửa hàng
             </button>
          </div>

          <div className="lg:col-span-12 py-8">
             <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-slate-800" />
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Hàng hóa đang lưu thông</h3>
                <div className="h-px flex-1 bg-slate-800" />
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {shopItems.map(s => (
                  <motion.div 
                    layout
                    key={s.id} 
                    className="glass-panel rpg-border p-6 rounded-2xl flex justify-between items-center group relative overflow-hidden"
                  >
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-xl border border-indigo-500/20">
                           {ITEMS[s.itemId]?.icon}
                        </div>
                        <div>
                           <h4 className="text-white font-black text-sm uppercase tracking-tight">{ITEMS[s.itemId]?.name || 'Cổ vật'}</h4>
                           <div className="flex items-center gap-3 mt-1">
                              <span className="text-[8px] font-black text-amber-500 uppercase">{s.price} ĐIỂM</span>
                              <span className="text-[8px] font-black text-slate-500 uppercase">KHO: {s.stock === -1 ? '∞' : s.stock}</span>
                           </div>
                        </div>
                     </div>
                     <button 
                        onClick={() => removeShopItem(s.id)} 
                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"
                     >
                       Thu hồi
                     </button>
                  </motion.div>
                ))}
             </div>
             
             {shopItems.length === 0 && (
                <div className="text-center py-20 text-slate-600 font-black uppercase italic tracking-widest text-[10px]">Thế giới đang thiếu hàng hóa... Hãy khởi tạo ngay!</div>
             )}
          </div>
       </div>
    </motion.div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}


