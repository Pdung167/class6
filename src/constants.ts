import { SubjectId, Item, Question, Chapter, Monster, Skill, Pet } from './types';

export const INITIAL_XP_FOR_LEVEL = 100;

export const SKILLS: Record<string, Skill> = {
  'math-freeze': {
    id: 'math-freeze',
    name: 'Đóng Băng Logic',
    description: 'Sử dụng hệ thức vĩnh cửu để đóng băng quái vật trong 1 lượt.',
    icon: '❄️',
    manaCost: 40,
    type: 'control',
    effect: () => ({ freeze: true })
  },
  'literature-burst': {
    id: 'literature-burst',
    name: 'Lời Ru Băng Giá',
    description: 'Những vần thơ sắc lẹm gây sát thương lớn lên tâm trí kẻ thù.',
    icon: '🖋️',
    manaCost: 30,
    type: 'damage',
    effect: (p) => ({ mDamage: p.attack * 2 })
  },
  'sage-heal': {
    id: 'sage-heal',
    name: 'Hơi Thở Tự Nhiên',
    description: 'Hồi phục vết thương bằng năng lượng thảo mộc.',
    icon: '🌿',
    manaCost: 50,
    type: 'heal',
    effect: (p) => ({ heal: p.health * 0.5 })
  },
  'aura-wisdom': {
    id: 'aura-wisdom',
    name: 'Hào Quang Trí Tuệ',
    description: 'Tăng cường khả năng phòng ngự trong thời gian ngắn.',
    icon: '✨',
    manaCost: 20,
    type: 'buff',
    effect: () => ({ buff: { defense: 10 } })
  }
};

export const PETS: Record<string, Pet> = {
  'owl-wisdom': {
    id: 'owl-wisdom',
    name: 'Cú Hiền Triết',
    subjectId: 'literature',
    level: 1,
    xp: 0,
    maxXp: 100,
    icon: '🦉',
    bonus: { agility: 5 }
  },
  'robot-logic': {
    id: 'robot-logic',
    name: 'Robot Turing',
    subjectId: 'math',
    level: 1,
    xp: 0,
    maxXp: 100,
    icon: '🤖',
    bonus: { attack: 5 }
  }
};

export const SUBJECTS: Record<SubjectId, { name: string; color: string; icon: string }> = {
  math: { name: 'Toán học', color: 'blue', icon: 'Calculator' },
  physics: { name: 'Vật lý', color: 'yellow', icon: '⚡' },
  chemistry: { name: 'Hóa học', color: 'purple', icon: 'Beaker' },
  literature: { name: 'Tiếng Việt', color: 'red', icon: '📖' },
  english: { name: 'Tiếng Anh', color: 'green', icon: 'Languages' },
  chinese: { name: 'Tiếng Trung', color: 'orange', icon: 'Type' },
  biology: { name: 'Sinh học', color: 'emerald', icon: 'Dna' },
  history: { name: 'Lịch sử', color: 'amber', icon: 'History' },
  geography: { name: 'Địa lý', color: 'cyan', icon: '🌍' },
  civics: { name: 'GD Công dân', color: 'pink', icon: 'Shield' },
  informatics: { name: 'Tin học', color: 'indigo', icon: 'Monitor' },
  technology: { name: 'Công nghệ', color: 'slate', icon: 'Settings' },
  music: { name: 'Âm nhạc', color: 'rose', icon: '🎵' },
  art: { name: 'Mỹ thuật', color: 'violet', icon: '🎨' },
};

export const ITEMS: Record<string, Item> = {
  'potion-1': {
    id: 'potion-1',
    name: 'Thần dược Tri thức',
    description: 'Hồi phục 50 HP sau khi giải sai một câu hỏi.',
    icon: '💧',
    type: 'consumable',
  },
  'crystal-light': {
    id: 'crystal-light',
    name: 'Kính Quang Học',
    description: 'Bẻ cong ánh sáng để che mắt kẻ thù.',
    icon: '☀️',
    type: 'equipment',
    slot: 'head',
    baseStats: { agility: 25, speed: 10 },
  },
  'ancient-relic': {
    id: 'ancient-relic',
    name: 'Áo Choàng Cổ Đại',
    description: 'Mảnh vỡ từ thời hoàng kim của vương quốc.',
    icon: '🧥',
    type: 'equipment',
    slot: 'shoulders',
    baseStats: { defense: 20, health: 30 },
  },
  'master-wrench': {
    id: 'master-wrench',
    name: 'Búa Công Nghệ',
    description: 'Công cụ có thể sửa chữa mọi thiết bị cơ khí.',
    icon: '🔧',
    type: 'equipment',
    slot: 'mainHand',
    baseStats: { attack: 20, defense: 10 },
  },
};

export const MONSTERS: Monster[] = [
  {
    id: 'slime-1',
    name: 'Slime Lười Biếng',
    level: 1,
    hp: 50,
    maxHp: 50,
    attack: 5,
    defense: 2,
    rewardPoints: 10,
    rewardXp: 50,
    icon: 'Ghost',
    description: 'Một con quái vật sinh ra từ sự lười biếng. Yếu đuối nhưng phiền phức.',
  },
  {
    id: 'goblin-1',
    name: 'Goblin Hay Quên',
    level: 3,
    hp: 80,
    maxHp: 80,
    attack: 12,
    defense: 5,
    rewardPoints: 25,
    rewardXp: 120,
    icon: 'Skull',
    description: 'Chuyên đánh cắp trí nhớ của học sinh.',
  },
  {
    id: 'dragon-1',
    name: 'Rồng Mất Gốc',
    level: 10,
    hp: 300,
    maxHp: 300,
    attack: 45,
    defense: 20,
    rewardPoints: 100,
    rewardXp: 500,
    icon: 'Flame',
    description: 'Kẻ thù lớn nhất của sự hiểu biết.',
  },
];

export const CHAPTERS: Chapter[] = [
  {
    "id": "lit_c1",
    "title": "Ngữ Văn 6: Truyền Thuyết",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 1",
    "requiredLevel": 1,
    "subjectId": "literature",
    "isUnlocked": true,
    "lesson": "### 📜 **Thi Nhân Nguyễn Trãi - Bài 1: Truyền Thuyết**\n\n**\"Truyền thuyết không phải để ru ngủ học trò. Truyền thuyết là vũ khí ngoại giao!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- **Truyền Thuyết** (VD: *Thánh Gióng, Sơn Tinh Thủy Tinh*) kể về nhân vật & sự kiện lịch sử qua lăng kính kỳ ảo.\n- Nhằm: Phản ánh ước mơ giữ nước, trị thủy của nhân dân Đại Việt.\n- Yếu tố kì ảo làm nổi bật sức mạnh phi thường.\n\n### 🌟 **Bí Kíp Tương Lai:**\nBiết tạo ra câu chuyện có yếu tố truyền thuyết chính là nghệ thuật Marketing Thần Thoại! Các tập đoàn khổng lồ (như Apple) đều xây dựng cốt truyện về nhà sáng lập (Steve Jobs) như một vị thần để thu phục lòng trung thành của khách hàng.",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c2",
    "title": "Ngữ Văn 6: Cổ Tích",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 2",
    "requiredLevel": 2,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 📜 **Thi Nhân Nguyễn Trãi - Bài 2: Cổ Tích**\n\n**\"Quả báo nhãn tiền, ở hiền gặp lành. Có phải Cổ tích dạy ta mơ mộng viển vông?\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- **Truyện Cổ Tích** (VD: *Thạch Sanh, Sọ Dừa*) mang đậm tính giáo dục nhân cách.\n- Mô típ quen thuộc: Người mồ côi, chịu nhiều oan ức -> Vượt qua thử thách -> Được đổi đời hạnh phúc.\n\n### 🌟 **Bí Kíp Tương Lai:**\nĐạo đức trong cổ tích là nền mống của Ngành Luật Pháp. Khát vọng công lý \"cái thiện chiến thắng cái ác\" rèn luyện tư duy phản kháng trước bất công, kỹ năng cần thiết nếu con muốn làm Luật Sư hay Thẩm Phán.",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c3",
    "title": "Ngữ Văn 6: Thơ Lục Bát",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 3",
    "requiredLevel": 3,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 📜 **Cô Gíao Ngữ Văn - Bài 3: Thơ Lục Bát**\n\n**\"Vần điệu lục bát chảy trong máu con dân đất Việt. Nó mạnh hơn mọi thứ nhạc điện tử!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- **Thể Thơ Lục Bát**: Câu trên 6 chữ, câu dưới 8 chữ.\n- Chữ thứ 6 của câu lục vần với chữ thứ 6 của câu bát. Chữ thứ 8 câu bát vần với chữ thứ 6 câu lục tiếp theo.\n- Nhịp điệu dạt dào, dễ thuộc dễ nhớ (VD: *À ơi tay mẹ*).\n\n### 🌟 **Bí Kíp Tương Lai:**\nSự \"dễ nhớ, dễ lan truyền\" của Lục Bát được các nhà làm Copywriting, Báo chí áp dụng để tạo ra các Slogan Quảng Cáo bắt tai (Viral Marketing) khiến người xem nghe một lần là nhớ suốt đời!",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c4",
    "title": "Ngữ Văn 6: Truyện Đồng Thoại",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 4",
    "requiredLevel": 4,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 🎭 **Tâm Lý Gia Nam Cao - Bài 4: Truyện Đồng Thoại**\n\n**\"Con Dế Mèn khệnh khạng dạy cho ta bài học gì về cái tôi cá nhân?\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- **Truyện Đồng Thoại**: Viết cho thiếu nhi, nhân vật là loài vật được **Nhân Hóa** có cảm xúc, lời nói như con người (VD: *Dế Mèn phiêu lưu ký*).\n- Dế Mèn kiêu căng gây họa cho Dế Choắt để lại bài học đau xót về \"sự thấu cảm\".\n\n### 🌟 **Bí Kíp Tương Lai:**\nKỹ năng \"Thấu hiểu nỗi đau của người khác\" (Empathy) là kỹ năng đỉnh cao của Thiết Kế Trải Nghiệm Người Dùng (UX Designer) và Quản Trị Nhân Sự. Không biết đặt mình vào vị trí kẻ khác thì chẳng thể lãnh đạo một đội ngũ 100 người!",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c5",
    "title": "Ngữ Văn 6: Hồi Ký - Du Ký",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 5",
    "requiredLevel": 5,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 🎭 **Tâm Lý Gia Nam Cao - Bài 5: Hồi Ký - Du Ký**\n\n**\"Sách vở cung cấp lý thuyết, còn đôi chân viết nên Cuộc Cuốn Du Ký thực thụ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- **Du ký**: Thể loại văn xuôi ghi chép lại những cảnh quan chân thực, con người, phong tục nơi tác giả đi qua (VD: *Đồng Tháp Mười Mùa Nước Nổi*).\n- Cần kết hợp miêu tả tinh tế với cảm xúc và trí tưởng tượng.\n\n### 🌟 **Bí Kíp Tương Lai:**\nPhóng sự nhật kí du lịch chính là tiền thân của nghề Vlogger, Reviewer, Travel Blogger hiện đại ngày nay. Ghi chép có hồn và sinh động sẽ thu hút hàng triệu lượt theo dõi (Tiktoker/Youtuber)!",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c6",
    "title": "Ngữ Văn 6: Điểm Tựa Tinh Thần",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 6",
    "requiredLevel": 6,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 🎭 **Tâm Lý Gia - Bài 6: Điểm Tựa Tinh Thần**\n\n**\"Giông bão cuộc đời ập tới, con nhắm mắt chịu đựng hay tìm một hàng cây lá rợp?\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- Chủ đề \"Điểm Tựa Tinh Thần\" gồm những áng văn, bài thơ về tình mẫu tử, tình cảm gia đình, quê hương.\n- Khẳng định: Gia đình là nơi ta được yêu thương mà không cần điều kiện, là sức mạnh động viên lớn lao nhất.\n\n### 🌟 **Bí Kíp Tương Lai:**\nTâm lý học lâm sàng chứng minh: Chỉ số vượt khó (AQ - Adversity Quotient) bị ảnh hưởng trực tiếp bởi giá trị tinh thần gốc. Học cách biết ơn gia đình, con sẽ rèn được một Tinh Thần Thép để vượt qua những thất bại khởi nghiệp trong thế kỷ thay đổi vũ bão này.",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c7",
    "title": "Ngữ Văn 6: Từ Đơn & Từ Phức",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 7",
    "requiredLevel": 7,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 🖋️ **Nhà Ngôn Ngữ Học - Bài 7: Từ Đơn & Từ Phức**\n\n**\"Muốn xây cung điện, phải hiểu kĩ từng viên gạch nhỏ bé!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- Nhận diện phân loại tiếng Việt:\n  + **Từ Đơn**: Gồm 1 tiếng tạo thành.\n  + **Từ Phức**: Gồm 2 hoặc nhiều tiếng tạo thành (được chia làm Từ Ghép và Từ Láy).\n- Từ Láy có sự phối âm đặc biệt giúp tăng biểu cảm (VD: Lấp lánh, mỏng manh).\n\n### 🌟 **Bí Kíp Tương Lai:**\nDùng từ vựng tinh tế chính là cách Viết Email Chuyên Nghiệp. Khi con gửi CV xin việc hay đàm phán hợp đồng, sự tinh gọn trong Từ Đơn và nhịp điệu trong Từ Phức sẽ thuyết phục mọi đối tác khó tính nhất.",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c8",
    "title": "Ngữ Văn 6: Biện Pháp Tu Từ",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 8",
    "requiredLevel": 8,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 🖋️ **Nhà Ngôn Ngữ Học - Bài 8: Biện Pháp Tu Từ**\n\n**\"Nói thẳng thì quá thô. Nghệ thuật ngôn ngữ nằm ở phép Tu Từ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- **So Sánh**: Đối chiếu 2 sự vật (VD: Trẻ em như búp trên cành).\n- **Ẩn Dụ**: So sánh ngầm 2 sự vật tương đồng (Sao anh không về chơi thôn vĩ).\n- **Nhân Hóa**: Gắn tính năng con người cho sự vật vô tri.\n\n### 🌟 **Bí Kíp Tương Lai:**\nBiện pháp Tu từ là vũ khí thao túng tâm lý đỉnh cao. Các chính trị gia tranh cử Tổng Thống, các CEO như Elon Musk đều dùng phép Ấn Dụ và So Sánh mạnh mẽ trong kỹ năng Thuyết trình Hùng Biện (Public Speaking) để gọi vốn hàng tỷ đô la.",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c9",
    "title": "Ngữ Văn 6: Cụm Danh Từ & Động Từ",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 9",
    "requiredLevel": 9,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 🖋️ **Nhà Ngôn Ngữ Học - Bài 9: Cụm Danh Từ & Động Từ**\n\n**\"Tàu bay cần cánh để lượn, câu nói cần cụm từ để cất cánh mang ý nghĩa!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- Thay vì dùng 1 từ, Tiếng Việt kết hợp các từ để làm rõ ý, cấu thành **Cụm Danh Từ**, **Cụm Động Từ**.\n- Cấu trúc đầy đủ gồm 3 phần: Phần Phụ Trước, Phần Trung Tâm, Phần Phụ Sau (VD: *Tất cả những bông hoa hồng nhung ấy*).\n\n### 🌟 **Bí Kíp Tương Lai:**\nNắm vững tư duy Cấu Trúc Ngữ Pháp là thứ phân tách một luật sư giỏi và một người thường. Trong việc đàm phán hợp đồng, sai một cụm phụ ngữ là mất trắng hàng xưởng kinh doanh!",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "lit_c10",
    "title": "Ngữ Văn 6: Tổng Ôn Văn 6",
    "description": "Khám phá Kiến Thức Lớp 6 - Phần 10",
    "requiredLevel": 10,
    "subjectId": "literature",
    "isUnlocked": false,
    "lesson": "### 📜 **Thi Nhân Nguyễn Trãi - Bài 10: Tổng Ôn Văn 6**\n\n**\"Tri thức là đòn bẩy. Nhưng Văn Học cung cấp cho con điểm tựa để nâng thế giới lên!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Văn 6:**\n- Bức trường thành Văn học 6 trang bị cho em cả Kỹ năng Đọc - Viết - Nói và Nghe.\n- Từ câu chuyện truyền thuyết hào hùng, đến đồng thoại thấu cảm, đến những thể thơ dân tộc ngọt ngào.\n\n### 🌟 **Bí Kíp Tương Lai:**\nKỷ nguyên AI, trí tuệ nhân tạo có thể viết code, vẽ tranh, phân tích dữ liệu, nhưng AI không có \"Cảm xúc\". Sự đồng cảm, hiểu biết về con người là Vũ Khí Vĩ Đại Nhất mà chỉ Học sinh Ngữ Văn thực thụ mới giữ vững được vị thế độc tôn của mình!",
    "content": "Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!"
  },
  {
    "id": "math_c1",
    "title": "Toán 6: Tập Hợp Số",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 1,
    "subjectId": "math",
    "isUnlocked": true,
    "lesson": "### 🧙‍♂️ **Giáo Sư Alan Turing - Bài 1: Tập Hợp Số**\n\n**\"Tập hợp không chỉ là lý thuyết, nó là cách con lập trình nên vũ trụ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **Tập hợp (Set)** là nhóm các đối tượng chung tính chất. Các đối tượng đó gọi là **Phần tử**.\n- Kí hiệu: $A = \\{1; 2; 3\\}$. Dùng ngoặc nhọn $\\{\\}$ và dấu chấm phẩy.\n- $x \\in A$ nghĩa là x thuộc tập hợp A.\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhi thiết kế ứng dụng (như TikTok hay Facebook), lập trình viên dùng Tập hợp (Arrays/Lists) để gom nhóm dữ liệu người dùng. Yếu Tập hợp thì không thể viết Code!",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c2",
    "title": "Toán 6: Tính Lũy Thừa",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 2,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Giáo Sư Alan Turing - Bài 2: Tính Lũy Thừa**\n\n**\"Cộng trừ nhân chia là của quá khứ. Lũy thừa là tốc độ của tương lai!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- Lũy thừa bậc $n$ của $a$ (kí hiệu $a^n$) là tích của $n$ thừa số $a$.\n- Ví dụ: $2^3 = 2 \\times 2 \\times 2 = 8$.\n- Quy tắc nhân: $a^m \\times a^n = a^{m+n}$. Quy tắc chia: $a^m : a^n = a^{m-n}$.\n\n### 🌟 **Bí Kíp Tương Lai:**\nThuật toán mọc theo cấp số nhân! Từ sự phân bào của vi khuẩn y học đến sức mạnh của Trí tuệ nhân tạo (AI), hiểu về Lũy thừa giúp con quản lý tốc độ nhân bản của dữ liệu khổng lồ.",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c3",
    "title": "Toán 6: ƯCLN & BCNN",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 3,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Giáo Sư Alan Turing - Bài 3: ƯCLN & BCNN**\n\n**\"Muốn đồng bộ hóa cỗ máy thời gian, con phải hiểu luật của Vòng Lặp!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **ƯCLN** (Ước Chung Lớn Nhất): Số lớn nhất chia được cho các số đang xét. Dùng để chia đều đồ vật, cắt gỗ sao cho không thừa.\n- **BCNN** (Bội Chung Nhỏ Nhất): Số nhỏ nhất chia hết cho các số đang xét. Dùng để tìm chu kỳ lặp lại (ví dụ đèn nháy, ca trực).\n\n### 🌟 **Bí Kíp Tương Lai:**\nCác kỹ sư chế tạo đồng hồ thụy sĩ hoặc lập trình cơ sở dữ liệu Blockchain dùng thuật toán BCNN để tìm chu kỳ mã hóa tốt nhất. Đừng xem thường sự phân chia này!",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c4",
    "title": "Toán 6: Số Nguyên Âm",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 4,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Giáo Sư Alan Turing - Bài 4: Số Nguyên Âm**\n\n**\"Chuyện gì xảy ra khi con có mười đồng mà lại muốn tiêu mười hai đồng?\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **Số Nguyên Âm** (Mang dấu trừ, VD: -3, -5): Dùng để biểu diễn nhiệt độ dưới $0^\\circ C$, độ sâu dưới mực nước biển, hoặc số tiền nợ.\n- Tập hợp **Số Nguyên (Z)**: Gồm số nguyên dương, số 0 và số nguyên âm.\n\n### 🌟 **Bí Kíp Tương Lai:**\nNgành Tài chính Kế toán quốc tế sụp đổ nếu không có số Âm. Các Chuyên viên phân tích dòng tiền (Cashflow) vận dụng Số Nguyên Âm mỗi ngày để dự báo nguy cơ phá sản của các tập đoàn nghìn tỷ!",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c5",
    "title": "Toán 6: Phép Tính Số Nguyên",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 5,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Giáo Sư Alan Turing - Bài 5: Phép Tính Số Nguyên**\n\n**\"Cân bằng âm dương, vạn vật chuyển dời!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- Cộng 2 số trái dấu: $(-10) + 7 = -3$ (Nợ 10 đồng, trả 7 đồng => Còn nợ 3 đồng).\n- Phép nhân trái dấu luôn ra âm: $(-5) \\times 4 = -20$.\n- Nhớ quy tắc: Trừ đi một số là cộng với số đối của nó: $a - b = a + (-b)$.\n\n### 🌟 **Bí Kíp Tương Lai:**\nTrong Game Development (Thiết kế game), số máu (HP) của quái vật bị trừ đi sát thương (Damage) có thể tạo ra số âm. Kiểm soát chuẩn giới hạn Số Nguyên quyết định thuật toán cân bằng game (Balance) của con!",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c6",
    "title": "Toán 6: Phân Số - Số Thập Phân",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 6,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Giáo Sư Alan Turing - Bài 6: Phân Số - Số Thập Phân**\n\n**\"Thế giới vi mô không chấp nhận sai số dù chỉ một milimet.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **Phân số**: Gồm tử số và mẫu số. Tỉ lệ hoàn hảo phản ánh phép chia.\n- Hai phân số bằng nhau nếu tích chéo bằng nhau: $\\frac{a}{b} = \\frac{c}{d}$ nếu $a \\times d = b \\times c$.\n- **Số thập phân**: Cách viết gọn, ví dụ $\\frac{1}{2} = 0.5$.\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhi thiết kế Dược phẩm và Vaccine, tỷ lệ thuốc pha chế được tính bằng con số thập phân và phân số cực tiểu. Chệch $0.001\\%$ sẽ gây hậu quả khôn lường. Toán học dạy ta sự chính xác tuyệt đối!",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c7",
    "title": "Toán 6: Tam Giác & Hình Thoi",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 7,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Kỹ Sư Euclid - Bài 7: Tam Giác & Hình Thoi**\n\n**\"Tọa độ không gian chính là viên gạch nền móng của kiến trúc Trái Đất.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **Tam Giác Đều**: 3 cạnh bằng nhau, 3 góc bằng nhau (mỗi góc $60^\\circ$). Là cấu trúc cứng cáp nhất trong vật lý.\n- **Hình Thoi**: Tứ giác có 4 cạnh bằng nhau. Diện tích hình thoi bằng nửa tích hai đường chéo $S = \\frac{m \\times n}{2}$.\n\n### 🌟 **Bí Kíp Tương Lai:**\nNhìn kĩ Tháp Eiffel hay bất kì cây cầu thép nào, con đều thấy cấu trúc khung lưới Tam giác! Các kiến trúc sư vẽ đồ họa 3D (Graphic Design) xây dựng mọi cảnh game hay hoạt hình đều bắt đầu từ việc nối các đỉnh tam giác.",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c8",
    "title": "Toán 6: Lục Giác Đều",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 8,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Kỹ Sư Euclid - Bài 8: Lục Giác Đều**\n\n**\"Vì sao ong lại làm tổ hình Lục Giác? Mẹ Thiên nhiên chính là nhà toán học vĩ đại nhất!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **Lục Giác Đều**: Hình có 6 cạnh bằng nhau và 6 góc bằng nhau. Có thể ghép khít vừa vặn vào nhau không chừa một khe hở.\n- Số trục đối xứng của lục giác đều lớn hơn hẳn các hình thường gặp.\n\n### 🌟 **Bí Kíp Tương Lai:**\nỨng dụng trong vật liệu học (như Graphene) siêu cứng và siêu nhẹ, hoặc thiết kế bản đồ chiến thuật game dàn trận (Hex Map). Việc chọn thiết kế Lục Giác giúp tối ưu hóa diện tích cực đỉnh trong ngành kho vận (Logistics).",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c9",
    "title": "Toán 6: Tính Đối Xứng",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 9,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Kỹ Sư Euclid - Bài 9: Tính Đối Xứng**\n\n**\"Cái đẹp của cái ác và cái thiện đôi khi chỉ nằm ở Trục Đối Xứng.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **Trục Đối Xứng**: Đường thẳng chia hình thành 2 nửa giống hệt, úp vừa khít lên nhau (Ví dụ chữ A, H).\n- **Tâm Đối Xứng**: Điểm mà khi vặn hình $180^\\circ$ quanh nó, hình không đổi dạng (Ví dụ chữ N, O).\n\n### 🌟 **Bí Kíp Tương Lai:**\nSự đối xứng là cốt lõi của Thiết Kế Giao Diện Tương Tác (UI/UX) và Thiết kế Thời trang. Một logo thương hiệu đẹp (như logo xe Audi, Volkswagen) đều dựa trên hệ quy chiếu đối xứng để thu hút não bộ khách hàng!",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "math_c10",
    "title": "Toán 6: Thống Kê Cơ Bản",
    "description": "Khám phá sách giáo khoa Toán 6",
    "requiredLevel": 10,
    "subjectId": "math",
    "isUnlocked": false,
    "lesson": "### 🧙‍♂️ **Giáo Sư Alan Turing - Bài 10: Thống Kê Cơ Bản**\n\n**\"Dữ liệu là dầu mỏ của thế kỷ 21. Kẻ nào nắm Thống Kê, kẻ đó thao túng tương lai!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Toán 6:**\n- **Thu thập dữ liệu**: Bảng thống kê, Biểu đồ tranh, Biểu đồ hình quạt.\n- Phân tích số liệu để tìm xu hướng (số đông), hoặc tìm điểm khác biệt.\n\n### 🌟 **Bí Kíp Tương Lai:**\nBig Data (Dữ Liệu Lớn)! Để gợi ý chính xác video con thích xem trên YouTube, thuật toán AI chạy liên tục các biểu đồ Thống Kê Cơ Bản hàng triệu lần mỗi giây. Học kỹ thống kê, con sẽ trở thành một Chuyên Viên Phân Tích Dữ Liệu siêu phàm!",
    "content": "Toán học 6 đã nằm gọn trong bàn tay bạn!"
  },
  {
    "id": "hist_c1",
    "title": "Lịch Sử 6: Học Lịch Sử Kì Thú",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 1,
    "subjectId": "history",
    "isUnlocked": true,
    "lesson": "### ⚔️ **Đại Tướng Võ Nguyên Giáp - Bài 1: Lịch Sử Là Gì?**\n\n**\"Lịch sử không phải để học vẹt ngày tháng, nó là Khoa Học Giải Mã Quá Khứ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Lịch sử là môn khoa học nghiên cứu những gì diễn ra trong quá khứ của loài người.\n- Dựa trên 3 loại tư liệu chính: Tư liệu truyền miệng, tư liệu hiện vật (khảo cổ), và tư liệu chữ viết.\n\n### 🌟 **Bí Kíp Tương Lai:**\nGiám đốc điều hành các tập đoàn đa quốc gia phân tích Lịch Sử để dự báo rủi ro kinh doanh (Big Data của thế kỷ cũ). Kỹ năng \"so sánh đối chiếu tư liệu\" chính là tư duy Tự Nghiên Cứu và Lọc Thông Tin (Critical Thinking) chống lại Fake News!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c2",
    "title": "Lịch Sử 6: Thời Nguyên Thủy",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 2,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng Võ Nguyên Giáp - Bài 2: Thời Nguyên Thủy**\n\n**\"Từ vượn thành người, nhân loại đã phải tự lực tự cường chế ngự thiên nhiên!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Tiến hóa nhân loại đi từ: vượn cổ -> người tối cổ -> người tinh khôn.\n- Con người phát minh ra cách tạo Lửa, chế tác Công cụ bằng đá, sau đó là công cụ Kim Loại giúp nông nghiệp phát triển.\n\n### 🌟 **Bí Kíp Tương Lai:**\nSự tiến hóa trong cách chế tác từ Đá sang Đồng, Sắt minh chứng cho kỹ năng \"Khả Năng Thích Nghi/Adaptability\". Trong thời đại chuyển đổi số hiện nay, doanh nghiệp nào không thay đổi công cụ bằng quy trình công nghệ sẽ bị diệt vong y như người nguyên thủy lạc bầu non!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c3",
    "title": "Lịch Sử 6: Ai Cập Cổ Đại",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 3,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng Võ Nguyên Giáp - Bài 3: Ai Cập Cổ Đại**\n\n**\"Những Kim Tự Tháp chĩa thẳng lên trời xanh đại diện cho tầm nhìn toán học vĩ đại!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Ai Cập cổ khởi nguồn dọc lưu vực Sông Nile.\n- Thành tựu rực rỡ: Chữ tượng hình, Kỹ thuật ướp xác, Kim Tự Tháp Pharaon khổng lồ đòi hỏi trình độ toán học cao.\n\n### 🌟 **Bí Kíp Tương Lai:**\nCách người Ai Cập cổ đại trị thủy Sông Nile và xây Kim tự tháp chứng minh Kỹ Năng Quản Lý Dự Án quy mô lớn. Làm Kỹ Sư hay CEO ngày nay đều phải học cách vận hành hàng chục ngàn nhân viên đồng lóng nhất trí y như tổ tiên ngàn năm!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c4",
    "title": "Lịch Sử 6: Lưỡng Hà & Ấn Độ",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 4,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng - Bài 4: Lưỡng Hà & Ấn Độ**\n\n**\"Tại sao chữ viết lại giống như những cái góc nêm? Đó là sự tối ưu công cụ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Lưỡng Hà nằm giữa hai con sông lớn, phát minh ra Chữ Hình Nêm viết trên đất sét.\n- Ấn Độ là cái nôi của hai tôn giáo khổng lồ: Phật giáo và Ấn Độ giáo, sáng tạo ra hệ thống Số 0.\n\n### 🌟 **Bí Kíp Tương Lai:**\nPhát minh chữ số, đặc biệt là số 0, thay đổi toàn bộ toán học thế giới. Chữ viết lưu giữ luật bộ luật Hammurabi vĩ đại. Qua Lịch sử, ta học được tầm quan trọng của hệ thống văn bản pháp luật đối với Cấu trúc Nhà nước hiện đại.",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c5",
    "title": "Lịch Sử 6: Trung Quốc Cổ Đại",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 5,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng - Bài 5: Trung Quốc Cổ Đại**\n\n**\"Vạn Lý Trường Thành - kiệt tác bảo vệ biên cương của triều đại phong kiến.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Hình thành bên dòng Hoàng Hà và Trường Giang. Quá trình thống nhất bởi Tần Thủy Hoàng.\n- Phát minh thay đổi lịch sử: Chữ Giáp cốt, Thuốc Súng, La bàn, Giấy.\n\n### 🌟 **Bí Kíp Tương Lai:**\nPhân tích cách nhà Tần thống nhất văn tự và tiền tệ, ta học được một trong những nguyên lý Kinh Tế Vĩ Mô cốt lõi: Khối kinh tế vững mạnh phải xây dựng trên một quy chuẩn Đồng Nhất. Cực kì quan trọng trong thiết lập Thương mại thế giới WTO!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c6",
    "title": "Lịch Sử 6: Hy Lạp & La Mã",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 6,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng - Bài 6: Hy Lạp & La Mã**\n\n**\"Phương Tây trở nên hùng cường bắt đầu từ cái nôi Triết học và Dân chủ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Phát triển trên vùng lãnh thổ ven biển rải rác: Quen với thương mại biển.\n- Sáng tạo hệ tư tưởng Dân chủ Athens, phong trào thi đấu Olympic.\n- Dấu ấn để lại: Đấu trường La Mã Cô-li-xê hùng vĩ.\n\n### 🌟 **Bí Kíp Tương Lai:**\nĐến hiện tại phương Tây vẫn áp dụng bộ Luật La Mã và triết lý Dân Chủ vào cấu trúc Nhà Nước. Ai đi làm Quản trị Cộng Đồng Quốc Tế và Ngành Luật Quốc tế đều phải nắm vững nền giáo dục từ thế kỷ Cổ đại này.",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c7",
    "title": "Lịch Sử 6: Đông Nam Á",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 7,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng - Bài 7: Đông Nam Á**\n\n**\"Ngã tư của các con đường hương liệu đại dương!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Vị trí địa lí vàng, giao thoa của hai nền văn minh tột đỉnh: Ấn Độ và Trung Hoa.\n- Sinh ra vô số các tiểu vương quốc, phát triển nông nghiệp và mậu dịch hàng hải.\n\n### 🌟 **Bí Kíp Tương Lai:**\nHiểu Lịch sử Đông Nam Á giúp ta nhận thức cực rõ Lợi Thế Địa Chính Trị (Geopolitics). Việt Nam và các nước lân cận được thừa hưởng ưu thế Logistic cảng biển vô giá. Đầu tư vào Xuất Nhập Khẩu và Quan hệ Quốc Tế (IR) là chiến lược giàu to của kinh tế Đông Nam Á!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c8",
    "title": "Lịch Sử 6: Văn Lang - Âu Lạc",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 8,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng Võ Nguyên Giáp - Bài 8: Văn Lang - Âu Lạc**\n\n**\"Bản sắc dân tộc Việt Nam sinh ra từ những cánh đồng lúa nước!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Nhà nước Văn Lang ra đời gắn với vua Hùng, lấy nông nghiệp làm gốc, tín ngưỡng thờ cúng tổ tiên, Trống đồng Đông Sơn.\n- Nhà nước Âu Lạc với An Dương Vương xây thành Cổ Loa, dùng nỏ Liên Châu nhiều mũi tên chống Triệu Đà.\n\n### 🌟 **Bí Kíp Tương Lai:**\nNỏ thần của Cao Lỗ và Thành Cổ Loa uốn lượn chứng minh tư duy Quân Sự và Kỹ thuật luyện kim đúc đồng đáng kinh ngạc của tổ tiên ta. Kế thừa ý chí Độc lập - Tự chủ, đó là bản lĩnh khởi nghiệp Quốc gia!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c9",
    "title": "Lịch Sử 6: Khởi nghĩa Hai Bà Trưng",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 9,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng Võ Nguyên Giáp - Bài 9: Khởi Nghĩa Hai Bà Trưng**\n\n**\"Thù nhà, nợ nước, phận nữ nhi phất cờ khởi nghĩa rung chuyển giang sơn!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Bùng nổ năm 40 khởi xướng bởi Trưng Trắc, Trưng Nhị sau khi Thái thú Tô Định thi hành chính sách bóc lột dã man.\n- Thể hiện khát vọng độc lập cháy bỏng, lật đổ chính quyền đô hộ ròng rã suốt nhiều năm.\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhởi nghĩa Hai Bà Trưng được cả phương Tây nhìn nhận là biểu tượng cực lớn của Nữ Quyền (Feminism) ngay từ thời cổ đại. Bài học kinh doanh lãnh đạo: Phụ nữ một khi kiên định vượt rào cản thì năng lực quản lý dự án mang sức công phá vĩ đại!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "hist_c10",
    "title": "Lịch Sử 6: Ngô Quyền & Bạch Đằng",
    "description": "Dòng chảy Lịch Sự cổ đại đến thế kỉ X",
    "requiredLevel": 10,
    "subjectId": "history",
    "isUnlocked": false,
    "lesson": "### ⚔️ **Đại Tướng Võ Nguyên Giáp - Bài 10: Ngô Quyền & Bạch Đằng 938**\n\n**\"Một trận đánh, giập tắt nghìn năm Bắc thuộc hắc ám!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Lịch Sử 6:**\n- Dựa vào thủy triều và cọc gỗ bịt sắt ngầm, Ngô Quyền thành công nhử phản tặc Lưu Hoằng Tháo vào cửa sông Bạch Đằng diệt gọn.\n- Năm 938, đánh dấu bước ngoặt vĩnh viễn chấm dứt ách thống trị tàn khốc của phương Bắc ngót ngàn năm.\n\n### 🌟 **Bí Kíp Tương Lai:**\nChiến thắng Bạch Đằng dựa trên phân tích số liệu về Khí Hậu, Địa Hình & Con Nước (Thủy Triều). Ngày nay gọi là: Đánh úp dựa trên Phân Tích Dữ Liệu Thời Gian Thực (Real-time Data Analytics). Có Dữ liệu là nắm phần thắng!",
    "content": "Bạn đã khắc ghi những trận đánh hào hùng!"
  },
  {
    "id": "geo_c1",
    "title": "Địa Lí 6: Kí Hiệu Bản Đồ",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 1,
    "subjectId": "geography",
    "isUnlocked": true,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 1: Kí Hiệu Bản Đồ**\n\n**\"Đừng lạc lối mù quáng. Bản đồ chính là ngôn ngữ của phương hướng!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Bản đồ dùng Hệ thống kí hiệu (Đường nét, Màu sắc, Điểm) để biểu hiện sự vật (sông ngòi, đường ray, ranh giới mỏ Than).\n- Có 3 loại kí hiệu chính: Điểm, Đường, Diện tích. Đi kèm Tỉ Lệ Bản Đồ để thu nhỏ.\n\n### 🌟 **Bí Kíp Tương Lai:**\nỨng dụng Grab, Google Maps hoặc Uber đều chạy thuật toán Quản lý Bản đồ Kỹ thuật số (GIS). Đọc hiểu kí hiệu bản đồ đa lớp giúp dân Logistic tối ưu chi phí vận chuyển toàn cầu!",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c2",
    "title": "Địa Lí 6: Tọa Độ Địa Lí",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 2,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 2: Tọa Độ Địa Lí**\n\n**\"Trái đất hình khối cầu khổng lồ. Làm sao ta cấp định vị chính xác cho nó?\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Lưới Kinh Vĩ Tuyến: \n  + **Kinh tuyến**: Các nửa đường tròn nối Bắc Cực và Nam Cực (Kinh tuyến gốc 0 độ ở Greenwich, Anh).\n  + **Vĩ tuyến**: Các vòng tròn vắt ngang (Xích đạo là Vĩ tuyến lớn nhất: 0 độ).\n- Tọa độ địa lí chính là điểm giao nhau của Kinh Độ và Vĩ Độ.\n\n### 🌟 **Bí Kíp Tương Lai:**\nVệ tinh bay quanh Trái Đất cung cấp Hệ thống Định vị toàn cầu (GPS) dựa trên mạng lưới Tọa Độ này. Gửi tọa độ cấp cứu, bắn tên lửa hay tìm kho báu đáy biển đều dùng nguyên lý vĩ đại này!",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c3",
    "title": "Địa Lí 6: Trái Đất Quanh Mặt Trời",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 3,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 3: Trái Đất Quanh Mặt Trời**\n\n**\"Sự chuyển động luân phiên vòng tròn quyết định Vận Mệnh của các sinh linh!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Trái Đất tự quay quanh trục nghiêng Tây - Đông tạo ra hiện tượng Ngày Đêm luân phiên.\n- Trái Đất xoay quanh Mặt Trời ($365.25$ ngày/vòng) gây ra sự đổi bóng râm Mùa màng: Xuân Hạ Thu Đông.\n\n### 🌟 **Bí Kíp Tương Lai:**\nTư duy Không Gian và Thời Gian: Việc chênh lệch Múi giờ do quỹ đạo tự quay bắt buộc các Chuyên Viên Ngân Hàng Đầu Tư Quốc Tế (Banking Investment) phải trực đêm thao thức để mua/bán cổ phiếu khi chứng khoán Mỹ mở cửa!",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c4",
    "title": "Địa Lí 6: Nội Lực & Ngoại Lực",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 4,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 4: Nội Lực & Ngoại Lực**\n\n**\"Kẻ xây đắp, người phá hủy. Đó là nghệ thuật điêu khắc bề mặt Trái Đất.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- **Nội lực**: Sức mạnh sinh ra từ trong lòng Trái đất, tạo nên núi non, uốn nếp gồ ghề dâng cao đứt gãy.\n- **Ngoại lực**: Yếu tố mài mòn từ bên ngoài (Nước chảy, gió thổi, nhiệt độ, phong hóa) san phẳng và khắc sâu khe rãnh.\n\n### 🌟 **Bí Kíp Tương Lai:**\nHọc kĩ nguyên lý địa chất, con sẽ là tài sản quý báu cho ngành Kỹ Thuật Dầu Khí Cốt Lõi. Việc tìm ra mỏ Khí Đốt ngầm đòi hỏi phải nội suy cấu trúc uốn nếp từ Nội Lực Trái Đất triệu năm trước.",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c5",
    "title": "Địa Lí 6: Động Đất - Núi Lửa",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 5,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 5: Động Đất - Núi Lửa**\n\n**\"Một cái hắt xì của lòng đất, ngàn vạn tòa nhà đổ nát. Hãy ứng phó!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Nguyên nhân chủ yếu từ hoạt động các Mảng Kiến Tạo đứt hoặc va chạm đẩy Magma trào lên.\n- **Núi Lửa**: Phun tro và Magma ra bề mặt.\n- **Động đất**: Tâm chấn lan tỏa sóng địa chấn gây rung lắc mạnh trên diện rộng.\n\n### 🌟 **Bí Kíp Tương Lai:**\nĐất nước Nhật Bản chống chịu Động Đất ưu việt là nhờ ứng dụng khoa học Vành Đai Lửa Thái Bình Dương vào Thiết Kế Xây Dựng (đổi nền móng thành đệm cao su lò xo). Kiến trúc sư tài ba phải thuận theo lòng đất!",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c6",
    "title": "Địa Lí 6: Thành Phần Khí Quyển",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 6,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 6: Bầu Khí Quyển**\n\n**\"Tấm khiên vô hình bảo vệ Trái Đất khỏi tia tử thần vũ trụ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Thành phần Khí Khuyển chứa **$78\\%$ Nitrogen (Nitơ)**, $21\\%$ Oxygen (Ô-xy) và $1\\%$ các khí khác.\n- Lớp Troposphere (Tầng đối lưu) là nơi xảy ra mây mưa sấm chớp bão bùng.\n- Tầng bình lưu có chứa tấm chắn Tầng Ozone lọc tia cực tím UV Mặt Trời.\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhí quyển bị Thủng Ozone và Hiệu Ứng Nhà Kính đang làm tan băng toàn cầu. Ngành Khoa Học Môi Trường và Kỹ Thuật Giảm Khí Thải Carbon (Carbon Credit) đang là thị trường việc làm tỉ Đô lớn nhất Châu Âu!",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c7",
    "title": "Địa Lí 6: Nhiệt Độ Khí Hậu",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 7,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 7: Nhiệt Độ & Khí Hậu**\n\n**\"Yếu tố chia sẻ tài nguyên sinh thái của vạn vật!\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Nhiệt độ hạ thấp khi lên cao (Cứ vút $100m$ lại giảm trung bình $0.6^\\circ C$).\n- Thế giới chia thành nhiều đới khí hậu: Đới Nóng (Nhiệt Đới), Đới Ôn Hòa (Tuyệt Cảnh), Đới Lạnh.\n- Thời tiết là trạng thái nhất thời - Khí hậu là chu kỳ dài hạn.\n\n### 🌟 **Bí Kíp Tương Lai:**\nChuỗi Cung Ứng Lương Thực Phẩm thế giới định hình bằng Đới Khí Hậu. Dòng chảy Kinh Doanh vắc xin hoặc Nông Sản Phân Bón đều phụ thuộc vào Nhiệt Độ Quốc Gia. Người giỏi địa lý thao túng giá lúa mì toàn cầu.",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c8",
    "title": "Địa Lí 6: Thủy Quyển & Biển",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 8,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 8: Thủy Quyển & Băng Tuyết**\n\n**\"Hành tinh xanh của chúng ta rực rỡ là do 97% nguồn nước muối mặn chát.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Nước Tồn tại 3 thể: Mây (Khí) -> Mưa (Lỏng) -> Băng hai cực (Rắn). Tạo thành Chu Trình Nước khép kín vĩnh cửu.\n- Dòng Hải Lưu (Ocean Currents) nóng và lạnh di chuyển nhiệt trên hệ thống Đại Tây Dương/Thái Bình Dương, ổn định khí hậu TĐ.\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhủng hoảng nước ngọt đang cận kề! Các chuyên gia công nghệ Israel biến Nước Biển (Thủy Quyển) thành Nước Đun Tinh Khiết nhờ học thẩm thấu ngược RO. Kĩ sư Nước Ngọt sẽ thống trị thị trường Khát Nước tương lai!",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c9",
    "title": "Địa Lí 6: Thổ Nhưỡng Lớp Đất",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 9,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 9: Thổ Nhưỡng Lớp Đất**\n\n**\"Ti Da vỡ vụn sinh ra đất bùn. Đất bùn tạo nền kinh tế.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Thổ nhưỡng là lớp mỏng bao bọc bề mặt Trái Đất.\n- Cấu tạo thành phần: Vô cơ (khoáng), hữu cơ (sinh vật chết mục nát), nước và Không khí.\n- Đặc tính quan trọng nhất: Độ Phì Nhiêu nuôi lớn cây trồng.\n\n### 🌟 **Bí Kíp Tương Lai:**\nNgành Bất Động Sản (Real Estate) và Nông Nghiệp Công Nghệ Mới (Smart Farm) luôn phải định giá đất dựa trên kết cấu Thổ Nhưỡng Địa Chất. Nông trang thủy canh, đất thông minh là một ngành khoa học triệu đô la.",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "geo_c10",
    "title": "Địa Lí 6: Sinh Vật & Dân Cư",
    "description": "Trái Đất, Các Hệ Tọa Độ & Khí Quyển",
    "requiredLevel": 10,
    "subjectId": "geography",
    "isUnlocked": false,
    "lesson": "### 🌍 **Mẹ Trái Đất - Bài 10: Dân Cư & Sinh Vật**\n\n**\"Sự bùng nổ dân số đè bẹp hệ sinh thái Mẹ Thiên Nhiên.\"**\n\n### 📚 **Bài Giảng Cốt Lõi Địa Lí 6:**\n- Sinh vật trên Trái Đất bị giới hạn bởi đai cao và vĩ độ (Gấu Bắc Cực không sống trên Xích Đạo).\n- Con người (Số lướng khổng lồ) phân bổ dân cư không đồng đều. Vùng Á - Âu mọc lên các Đô thị siêu khổng lồ (Siêu Đô Thị).\n\n### 🌟 **Bí Kíp Tương Lai:**\nNắm vững phân bổ dân cư là nghệ thuật của Dân Số Học (Demographics). Quản lý quy hoạch cấu trúc Thành Phố Thông Minh (Urban Planning) hay kinh doanh siêu thị đều lấy số liệu này làm nền móng phân khúc khách hàng.",
    "content": "Bạn đã nắm vững khoa học thám hiểm!"
  },
  {
    "id": "phys_c1",
    "title": "KHTN 6: Mở Đầu KHTN",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 1,
    "subjectId": "physics",
    "isUnlocked": true,
    "lesson": "### 🧪 **Nhà Khao Học - Bài 1: Mở Đầu KHTN**\n\n**\"Khoa học tự nhiên là chìa khóa mở khóa quy luật thiết kế nên Vũ Trụ!\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Khoa học tự nhiên (Lý Sinh Hóa) nghiên cứu đặc tính và quy luật của tự nhiên.\n- Tuân thủ cực kì nghiêm ngặt các Phương Pháp Quan Sát - Đo Lường và **Quy tắc An Toàn Phòng Thí Nghiệm** (Không đổ acid lung tung).\n\n### 🌟 **Bí Kíp Tương Lai:**\nTư duy Khoa Học Thực Nghiệm là Cốt Lõi! Việc ra quyết định của Kĩ sư lập trình hay Y khoa đều không dựa trên phỏng đoán, phải có chứng cứ Dữ Liệu (A/B Testing, Phân tích chỉ số). Cẩn trọng mang lại thành tựu lớn!",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c2",
    "title": "KHTN 6: Dụng Cụ Đo Lường",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 2,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Khoa Học - Bài 2: Dụng Cụ Đo Lường**\n\n**\"Chênh 1 Nanomet trong chíp điện tử, toàn bộ rác máy móc vứt sọt!\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Muốn học KHTN, phải dùng Dụng cụ để đo (ước lượng bằng mắt hay sai lầm).\n- Cân để đo khối lượng. Nhiệt kế đo độ nóng lạnh. Ống đong thể tích.\n- Kính lúp (phóng vài chục lần) -> Kính hiển vi quang học (Phóng to tế bào hàng nghìn lần).\n\n### 🌟 **Bí Kíp Tương Lai:**\nKiểm Soát Sai Số Công Nghiệp cực kì khốc liệt. Kỹ sư điện tử sản xuất vi mạch bán dẫn đo đạc bằng Micromet. Một sai số trong thiết bị đo trên tên lửa Falcon 9 có thể bốc hơi 300 triệu USD!",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c3",
    "title": "KHTN 6: Trạng Thái Vật Chất",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 3,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Khoa Học - Bài 3: Trạng Thái Vật Chất**\n\n**\"Rắn lỏng hay khí, suy cho cùng chỉ là tốc độ di chuyển của nguyên tử.\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Vật chất tồn tại 3 thể chính: Thể Rắn (Cứng, giữ hình dạng), Thể Lỏng (Len lỏi, đổi hình theo bình chứa), Thể Khí (Khuyếch tán vô tận).\n- Tăng Nhiệt hoặc Giảm Nhiệt sinh ra sự chuyển pha: Bay Hơi, Ngưng Tụ, Nóng Chảy, Đông đặc, Thăng Hoa.\n\n### 🌟 **Bí Kíp Tương Lai:**\nỨng dụng Nóng chảy đúc Kim Loại chế tạo vỏ xe Hơi. Khí gas hóa lỏng tiết kiệm không gian Logistics bình nguyên liệu Oxi trong Hàng Không Vũ Trụ. Vật lý nhiệt học đổi đời!",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c4",
    "title": "KHTN 6: Oxygen & Không Khí",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 4,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Khoa Học - Bài 4: Oxygen & Không Khí**\n\n**\"Oxygen (Oxi) là hơi thở cũng là Ngọn Lửa thiêu cháy.\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Dưỡng khí Oxygen là khí không màu, không mùi tạo cấu trúc cháy và hấp thụ sống sinh học.\n- Quá trình Cháy cần: Vật liệu gây cháy, Nguồn Nhiệt (đạt chuẩn nhiệt) và Oxygen liên tục.\n- Nguyên tắc của Bình Chữa Cháy là Ngăn cách Oxygen khỏi đám ngọn lửa!\n\n### 🌟 **Bí Kíp Tương Lai:**\nKĩ sư phòng hóa Công Nghệ Nhiệt dùng hóa chất ngăn chặn sự bắt cháy an toàn trong Chung cư (Foam chữa cháy). Hoặc sử dụng Lò Oxi y tế trong Hồi sức tích cực cứu mạng con người.",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c5",
    "title": "KHTN 6: Tế Bào Sự Sống",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 5,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Khoa Học - Bài 5: Tế Bào Sự Sống**\n\n**\"Bóc tách một tòa nhà cao tầng, ta thấy Tế Bào là những viên gạch khép lại!\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Mọi vật sống trên trái đất cấu tạo bằng Tế Bào (Đơn hình - tế bào, Đa hình - nhiều bộ Tế bào).\n- Cấu trúc chung 3 phần: Màng tế bào (cửa giữ), Tế Bào Chất (bên trong nuôi cấy), và Nhân (Mã ADN gen điều khiển).\n\n### 🌟 **Bí Kíp Tương Lai:**\nChỉnh sửa Gen (CRISPR) và Sinh Phân Tử (Biotech) ra đời từ khoa học Nhân tế bào. Cấy ghép mô tái sinh chân tay cắt cụt cho con người đang là thực tế. Đây là Y Khoa Quyền Năng Tiên Phong của Loài Người Thế Kỷ 21!",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c6",
    "title": "KHTN 6: Thế Giới Sinh Vật",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 6,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Sinh Vật Học - Bài 6: Thế Giới Sinh Vật**\n\n**\"Hệ sinh thái liên kết chặt chẽ bởi chuỗi Thức Ăn!\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Sinh vật xếp thành Các Phân Khóa: Vi sinh vật siêu vi, Nấm, Động vật có xương sống / Không xương sống.\n- Cây xanh nhờ Lá và ánh sáng Quang Hợp, lọc CO2 và nhà nhả Oxygen làm sạch bầu không khí.\n\n### 🌟 **Bí Kíp Tương Lai:**\nÔ nhiễm Môi trường, Hóa chất làm Chết rễ Đất sẽ phá hủy Sinh Thái Nông Nghiệp, đứt gãy Nguồn Cung. Học tốt Vi sinh vật để tìm ra Thuốc Kháng Sinh chữa Bệnh Dịch vi khuẩn cho loài người.",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c7",
    "title": "KHTN 6: Lực & Biểu Diễn Lực",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 7,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Vật Lí Liều Lĩnh - Bài 7: Lực & Biểu Diễn Lực**\n\n**\"Không có chuyển động hay dừng lại, mọi mũi tên đâm đi là Lực.\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Lực tác động sinh ra Kéo, Đẩy, Ép. Dẫn tới Biến dạng vật thể (Vỡ bóng) hoặc thay đổi vận tốc.\n- Biểu diễn vector Lực bằng Mũi chiều có Điểm Đặt, Phương Di Chuyển, Chiều chạy, và Độ Mạnh Yếu (Đơn vị Niutơn N).\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhi Thiết kế nhà cao tầng chống gió hay chế tạo siêu xe F1 chống cản từ luồng khí tĩnh, mọi Kỹ Sư Cơ Học đều thao tác bảng đồ Vector Lực Cơ Bản này ngàn lần. Phương và Chiều lực là kiến trúc Thể Thao Cao Cấp!",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c8",
    "title": "KHTN 6: Trọng Lực - Lực Ma Sát",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 8,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Vật Lí Thiên Tài - Bài 8: Trọng Lực & Lực Ma Sát**\n\n**\"Quả Táo rơi xuống hay Ma Sát lốp xe khét lẹt đều tuân thủ 1 định luật.\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Trọng lực P là Lực hút từ tâm Trái Đất (Phương trút dọc, Chiều rơi xuống).\n- Lực Ma Sát sinh ra cản trở sự chuyển dịch, Ma Sát Trượt và Lăn. Đôi khi nó hại bào mòn máy móc, đôi khi bảo lưu cứu mạng lúc Đạp Phanh.\n\n### 🌟 **Bí Kíp Tương Lai:**\nĐộng cơ ô tô hiện hành cực kì phụ thuộc vào kĩ thuật ma sát lốp xe để không trượt bánh trên đường ướt. Vật Đệm Điện tử và Tản Nhiệt cho Laptop mạnh đều tính tới cấu trúc Ma Sát Cơ học Nền tảng. ",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c9",
    "title": "KHTN 6: Năng Lượng Di Chuyển",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 9,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Khoa Học Không Gian - Bài 9: Năng Lượng Di Chuyển**\n\n**\"Năng lượng vô hình, nó không sinh ra không mất đi, chỉ Chuyển Hóa.\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Động năng (chạy nhảy), Nhiệt năng (Lửa lò), Hóa năng (Phân lân), Quang năng (Từ Mắt trời).\n- Năng lượng hao phí luôn sinh ra (Tỏa nhiệt). Mức năng lượng nhiên liệu hóa thạch sắp tuyệt chủng cần Tiết Kiệm.\n\n### 🌟 **Bí Kíp Tương Lai:**\nXây dựng Năng lượng Gió tái tạo, Pin quang điện Mặt Trời Tesla là đích ngắm của Cách mạng công nghiệp mới 4.0. Không nắm vững Định luật Chuyển hóa Năng lượng thì không thể Chế tạo Xe Ô-tô Điện (EV Car).",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "phys_c10",
    "title": "KHTN 6: Hệ Mặt Trời",
    "description": "Khám phá Khoa Học Tự Nhiên (SGD Mới)",
    "requiredLevel": 10,
    "subjectId": "physics",
    "isUnlocked": false,
    "lesson": "### 🧪 **Nhà Khoa Học Vũ Trụ - Bài 10: Trái Đất và Bầu Trời**\n\n**\"Trái đất quá bé nhỏ giữa Hệ Mặt Trời Ngân Hà.\"**\n\n### 📚 **Bài Giảng Cốt Lõi KHTN 6:**\n- Hệ mặt trời gồm Ngôi Sao trung tâm (Mặt trời sinh Ra ánh sáng) và 8 hệ Hành Tinh xoay quanh (Trái Đất là Hành tinh Đá số 3).\n- Mực Nước thủy triều do Lực Hấp Dẫn của Vệ Tinh (Mặt Trăng) uốn mình xoay vòng.\n\n### 🌟 **Bí Kíp Tương Lai:**\nSăn tìm nguồn tài nguyên Mới (Đất Hiếm) trên Mặt Trăng, hoặc kế hoạch Khai thác thuộc địa Hành Tinh Đỏ Sao Hỏa của công ty Space-X do Elon Musk vận hành. Giấc mơ Không Gian đang vĩ đại hơn lúc nào hết!",
    "content": "Bạn đã thu thập mã gen khoa học thành công!"
  },
  {
    "id": "eng_c1",
    "title": "Tiếng Anh 6: My New School",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 1,
    "subjectId": "english",
    "isUnlocked": true,
    "lesson": "### 🇬🇧 **Mr. David (Chuyên Gia Anh Ngữ) - Bài 1: My New School**\n\n**\"Lời chào là chìa khóa mở kết nối trong Ngôi Trường Mới!\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- **Thì Hiện Tại Đơn (Present Simple)** dùng miêu tả thói quen lặp lại thường xuyên: *I often play soccer. She gets up early.*\n- Nhớ thêm *s / es* cho đại từ số ít (He/She/It).\n- Nhóm từ vựng học tiếng Anh lớp 6: Subject, compass, calculate, schoolbag.\n\n### 🌟 **Bí Kíp Tương Lai:**\nPhỏng vấn tuyển dụng quốc tế hay xin học bổng, Kỹ năng Tự giới thiệu (Self-introduction) dùng Thì Hiện tại đơn là bước tối quan trọng để Xây dựng Thương Hiệu (Personal Branding)!",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c2",
    "title": "Tiếng Anh 6: My House",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 2,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 2: My House**\n\n**\"Mô tả không gian và kiến trúc của tổ ấm.\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- Đảo ngữ chỉ nơi chốn: **Prepositions of Place** (Giới Từ Vị Trí). Vd: *in, on, under, pre, next to, behind, in front of.*\n- Câu trúc miêu tả đồ vật trong phòng dùng **There is / There are**: *There is a picture on the wall.*\n- Chữ *C* có thể phát âm /k/ hoặc /s/.\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhi con đi du học nước ngoài hay mua đồ IKEA tự xếp trên sổ tay hướng dẫn, việc đọc thành thạo các Giới từ Layout (Preposition) là kĩ năng phân biệt không gian, tránh sắp xếp sai kết cấu kĩ thuật nhà trọ của mình.",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c3",
    "title": "Tiếng Anh 6: My Friends",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 3,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 3: My Friends**\n\n**\"Xây dựng vòng kết nối cộng sự (Network). Bạn là ai sẽ bị phán qua người bạn chọn!\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- Mở cực điểm miêu tả Tính cách con người (Tính từ Adjective): *Kind (tử tế), Confident (tự tin), Hard-working (chăm chỉ), Creative (Sáng tạo).*\n- **Thì Hiện Tại Tiếp Diễn (Present Continuous)** mô tả hành động đang diễn ra tại lúc nói (Now/At the moment): *Tobe + V(ing).* VD: *She is dancing right now.*\n\n### 🌟 **Bí Kíp Tương Lai:**\nTừ vựng Đánh Giá Tính Cách Nhân Xưng là kho kỹ năng của nghề Đánh Giá Nhân Sự CEO (HR Manager). Phải dùng chính xác Tính Từ Tiếng Anh để viết thư Giới Thiệu Xin Việc (Reference Letter) trên LinkedIn!",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c4",
    "title": "Tiếng Anh 6: Our Neighborhood",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 4,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 4: Our Neighborhood**\n\n**\"Khám phá thế giới, bước ra khỏi khu phố quen, làm sao để hỏi ngã rẽ?\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- Cách chỉ đường (Asking for giving directions): *Go straight, turn left, take the second turning...*\n- Tính từ dùng So Sánh Hơn (Comparative Adjective) miêu tả khu xóm: *This street is noisier than that street. The city is more exciting than the countryside.*\n\n### 🌟 **Bí Kíp Tương Lai:**\nTự tin xách Ba Lô bay sang Singapore hay Mỹ (Du Lịch Tự Túc) không cần mượn người phiên dịch! Thể hiện Dẫn đường chuyên nghiệp làm Tour Guide hoặc Điều phối viên quốc tế (Travel Consultant).",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c5",
    "title": "Tiếng Anh 6: Natural Wonders",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 5,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 5: Natural Wonders of the World**\n\n**\"Sức mạnh vô hạn và kì quan ngút sáng rực vũ trụ cần được miêu tả Cực Đỉnh Nhất!\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- Câu so sánh Cấp Bậc Cao Nhất (**Superlative**): Dùng cho vật đứng Top. *Mount Fansipan is the highest mountain. Ha Long is the most beautiful bay.*\n- Khuyên nhủ Du Lịch cần Dùng Động từ khuyết thiếu: **Must** (phải) và **Mustn't** (cấm).\n\n### 🌟 **Bí Kíp Tương Lai:**\nKĩ Năng Trình bày Sản Phẩm Quảng Bá Cực Phẩm (Product Pitches). Nếu con mở một Startup, con phải giới thiệu dịch vụ tốt nhất của mình với câu cửa miệng So sánh nhất để thuyết phục vốn Đầu Tư!",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c6",
    "title": "Tiếng Anh 6: Our Tet Holiday",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 6,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 6: Our TET Holiday**\n\n**\"Giữ gìn bản sắc Việt, lan tỏa Tinh Hoa sang thế giới.\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- Động từ Khuyên Nhủ: **Should / Shouldn't** (Nên và Không Nên): *Children should behave well. You shouldn't break things.*\n- Cách diễn ý sự chuẩn bị đón năm mới, Chúc và Phát Lì xì (Lucky Money), Peach blossoms (Hoa Đào).\n\n### 🌟 **Bí Kíp Tương Lai:**\nKhi làm việc Đa Lãnh Địa Đa Quốc Gia, Đại Sứ Văn Hóa và Sự Lịch Thiệp Giao tiếp Văn Hóa Phương Đông (Cross-culture PR) giúp con thắt chặt tình Hữu Nghị, Giao kèo kí kết dễ dàng hơn so găng lợi nhuận.",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c7",
    "title": "Tiếng Anh 6: Television",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 7,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 7: Television & Media**\n\n**\"Quản lý thông Tin Media, làm Truyền Hình không chỉ là nằm xem Tivi.\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- Cách kết nối ý nghĩa Hai Mệnh Đề bằng Từ Nối Liên Từ (Conjunctions): **And, But, So, Because, Although**.\n- Hiểu kênh truyền hình Quốc gia và Quốc tế, Dạng tin tức Documentary.\n\n### 🌟 **Bí Kíp Tương Lai:**\nLàm truyền thông Đại Chúng (Mass Communications). Các nhà biên kịch hay Streamer nổi tiếng đều sử dụng Liên từ chuẩn rành Mạch để Cắt và Giữ nhịp câu Kể Chuyện lôi cuốn người coi trên sóng Trực Tiếp YouTube.",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c8",
    "title": "Tiếng Anh 6: Sports & Games",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 8,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 8: Sports & Games**\n\n**\"Tinh thần đồng đội TeamWork và Xả Chắn Khỏe Phục.\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- **Thì Quá Khứ Đơn (Past Simple)** để kể lại một sự kiện giải đấu Đã Xảy Ra kết thúc hoàn toàn (Thêm đuôi *ed* hoặc tra Bất Quy Tắc).\n- *We played football yesterday. They won the gold medal in 2012.*\n- Dùng chuẩn: Go (cho Mảng bơi lội), Do (Võ), Play (đá Cầu).\n\n### 🌟 **Bí Kíp Tương Lai:**\nThì Quá Khứ Đơn chính là thuật Ngâm Kể Chuyện Hài Hước, Nhớ về Kỉ Niệm. Làm CV báo cáo Doanh số tháng cũ cho Kế toán Tài chính là ứng dụng cứng rắn của các Bảng Report Thời điểm Cũ.",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c9",
    "title": "Tiếng Anh 6: Cities of the World",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 9,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 9: Cities of the World**\n\n**\"Không gian rộng Lớn ngập tràn Các Thủ Đô Thế Giới.\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- **Thì Hiện Tại Hoàn Thành (Present Perfect):** Miêu tả trải nghiệm (Tôi Đã Từng). *I have been to London.* hoặc Hoạt động Xảy Dài chưa Ngắt (Since / For).\n- Biểu đạt Cấu trúc Tính từ Đa dạng: Historic, Fantastic, Expensive.\n\n### 🌟 **Bí Kíp Tương Lai:**\nBiết tiếng Anh là Khát vọng khám phá hội nhập Kinh tế Không Biên Biên! Hội nhập Xuyên Quốc Gia giúp em trở thành Đại Diện Bán Hàng vùng Khu vực Âu Mỹ với Lương Cao Ngất ngưởng so với nhân công nội bộ.",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  },
  {
    "id": "eng_c10",
    "title": "Tiếng Anh 6: Future Houses",
    "description": "Khám phá ngôn ngữ cùng Global Success 6",
    "requiredLevel": 10,
    "subjectId": "english",
    "isUnlocked": false,
    "lesson": "### 🇬🇧 **Mr. David - Bài 10: Future Houses**\n\n**\"Ngôi nhà mơ ước có Cánh Robot hay Nổi Trôi Giữa Chân Mây?\"**\n\n### 📚 **Bài Giảng Ngữ Pháp Sách Global Success:**\n- Khai tác **Thì Tương Lai Đơn (Future Simple)** dùng Cụm Trợ Động Từ *Will / Won't* : Dự đoán hoặc ý nghĩ lóe lên.\n- *I will live in a Smart Home. Robots will do the housework.*\n- Luyện từ vựng về Appliances Năng lượng Mặt trời Máy chiếu Hologram.\n\n### 🌟 **Bí Kíp Tương Lai:**\nỨng Dụng Thiết Kế Mô Hình StartUP: Trình Bày Vision Giải pháp Dự Án. Việc vẽ Viễn cảnh Tương lai bằng Từ 'Will / Be going to' kích hoạt Trí Tưởng tượng Nhà Đầu Tư rót Tiền, định Hướng ngành Kỹ thuật Điện Trí Tuệ Nhân Tạo Sinh Thái Học!",
    "content": "Excellent Job! Grammar Mastery Unlocked!"
  }
];

export const QUESTIONS: Record<SubjectId, Question[]> = {
  "math": [
  {
    "id": "math_c1_ih7mds",
    "chapterId": "math_c1",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_xpinh",
    "chapterId": "math_c1",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_p1bn9q",
    "chapterId": "math_c1",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_c0uja0g",
    "chapterId": "math_c1",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_m6ihiqg",
    "chapterId": "math_c1",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_ctx1w",
    "chapterId": "math_c1",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_7325t9",
    "chapterId": "math_c1",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_2zdqa",
    "chapterId": "math_c1",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_kg3mdo",
    "chapterId": "math_c1",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c1_gvo1x8",
    "chapterId": "math_c1",
    "text": "Kết quả của (-5) × (-4) là?",
    "options": [
      "20",
      "-20",
      "-9",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 20.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_o2por9",
    "chapterId": "math_c2",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_zix58e",
    "chapterId": "math_c2",
    "text": "Kết quả của (-5) × (-4) là?",
    "options": [
      "20",
      "-20",
      "-9",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 20.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_56th7j",
    "chapterId": "math_c2",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_x5liro",
    "chapterId": "math_c2",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_see20d",
    "chapterId": "math_c2",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_qs9rbd",
    "chapterId": "math_c2",
    "text": "Phân số nghịch đảo của 2/3 là?",
    "options": [
      "3/2",
      "-2/3",
      "-3/2",
      "1/3"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_dft3ip",
    "chapterId": "math_c2",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_hgz0oa",
    "chapterId": "math_c2",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_8mvow7",
    "chapterId": "math_c2",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c2_b3qyrd",
    "chapterId": "math_c2",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_6ea18",
    "chapterId": "math_c3",
    "text": "Phân số nghịch đảo của 2/3 là?",
    "options": [
      "3/2",
      "-2/3",
      "-3/2",
      "1/3"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_df4cm",
    "chapterId": "math_c3",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_h0wv4n",
    "chapterId": "math_c3",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_0csq8",
    "chapterId": "math_c3",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_g1kap",
    "chapterId": "math_c3",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_nbwo5s",
    "chapterId": "math_c3",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_yggsrr",
    "chapterId": "math_c3",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_luyw8r",
    "chapterId": "math_c3",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_42wkaf",
    "chapterId": "math_c3",
    "text": "Kết quả của (-5) × (-4) là?",
    "options": [
      "20",
      "-20",
      "-9",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 20.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c3_wzzdle",
    "chapterId": "math_c3",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_063in",
    "chapterId": "math_c4",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_fd9yuy",
    "chapterId": "math_c4",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_ois8sp",
    "chapterId": "math_c4",
    "text": "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?",
    "options": [
      "3°C",
      "13°C",
      "-13°C",
      "-3°C"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3°C.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_tfih9l",
    "chapterId": "math_c4",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_6liee",
    "chapterId": "math_c4",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_8rjswp",
    "chapterId": "math_c4",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_79nr",
    "chapterId": "math_c4",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_jgn9wn",
    "chapterId": "math_c4",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_2xbz9",
    "chapterId": "math_c4",
    "text": "Phân số nghịch đảo của 2/3 là?",
    "options": [
      "3/2",
      "-2/3",
      "-3/2",
      "1/3"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c4_fsq5es",
    "chapterId": "math_c4",
    "text": "Kết quả của (-5) × (-4) là?",
    "options": [
      "20",
      "-20",
      "-9",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 20.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_aa17ir",
    "chapterId": "math_c5",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_m71znw",
    "chapterId": "math_c5",
    "text": "Kết quả của (-5) × (-4) là?",
    "options": [
      "20",
      "-20",
      "-9",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 20.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_o6ay42",
    "chapterId": "math_c5",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_nwaov",
    "chapterId": "math_c5",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_u91ip",
    "chapterId": "math_c5",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_0840oh",
    "chapterId": "math_c5",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_6h41yw",
    "chapterId": "math_c5",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_2dl6al",
    "chapterId": "math_c5",
    "text": "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?",
    "options": [
      "3°C",
      "13°C",
      "-13°C",
      "-3°C"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3°C.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_gd2tb",
    "chapterId": "math_c5",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c5_qvm5qi",
    "chapterId": "math_c5",
    "text": "Phân số nghịch đảo của 2/3 là?",
    "options": [
      "3/2",
      "-2/3",
      "-3/2",
      "1/3"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_jutoa",
    "chapterId": "math_c6",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_6aa7fd",
    "chapterId": "math_c6",
    "text": "Phân số nghịch đảo của 2/3 là?",
    "options": [
      "3/2",
      "-2/3",
      "-3/2",
      "1/3"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_ua05m8",
    "chapterId": "math_c6",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_1bi1og",
    "chapterId": "math_c6",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_jijrf4o",
    "chapterId": "math_c6",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_g22z47",
    "chapterId": "math_c6",
    "text": "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?",
    "options": [
      "3°C",
      "13°C",
      "-13°C",
      "-3°C"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3°C.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_sohpyp",
    "chapterId": "math_c6",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_xyana9",
    "chapterId": "math_c6",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_8j6teq",
    "chapterId": "math_c6",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c6_5m4m6t",
    "chapterId": "math_c6",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_k0p2lp",
    "chapterId": "math_c7",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_8ecv0x",
    "chapterId": "math_c7",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_dspa7",
    "chapterId": "math_c7",
    "text": "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?",
    "options": [
      "3°C",
      "13°C",
      "-13°C",
      "-3°C"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3°C.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_88g39d",
    "chapterId": "math_c7",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_7l0fkb",
    "chapterId": "math_c7",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_pd6l6",
    "chapterId": "math_c7",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_mzcftc",
    "chapterId": "math_c7",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_fgbf2l",
    "chapterId": "math_c7",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_wtt7s",
    "chapterId": "math_c7",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c7_7qjnx",
    "chapterId": "math_c7",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_35yy19",
    "chapterId": "math_c8",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_hnqlnh",
    "chapterId": "math_c8",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_ohkbek",
    "chapterId": "math_c8",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_x2czz",
    "chapterId": "math_c8",
    "text": "Phân số nghịch đảo của 2/3 là?",
    "options": [
      "3/2",
      "-2/3",
      "-3/2",
      "1/3"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_ymkdb8",
    "chapterId": "math_c8",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_0dip3",
    "chapterId": "math_c8",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_907dvj",
    "chapterId": "math_c8",
    "text": "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?",
    "options": [
      "3°C",
      "13°C",
      "-13°C",
      "-3°C"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3°C.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_1bvdoo",
    "chapterId": "math_c8",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_9i7gq",
    "chapterId": "math_c8",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c8_tm6wi",
    "chapterId": "math_c8",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_av6a39",
    "chapterId": "math_c9",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_24mnuh",
    "chapterId": "math_c9",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_fnmmm4",
    "chapterId": "math_c9",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_vvarrh",
    "chapterId": "math_c9",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_zz70yd4",
    "chapterId": "math_c9",
    "text": "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?",
    "options": [
      "3°C",
      "13°C",
      "-13°C",
      "-3°C"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3°C.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_b55499",
    "chapterId": "math_c9",
    "text": "Chữ cái nào sau đây có tâm đối xứng?",
    "options": [
      "Chữ H, O, I, N",
      "Chữ A, B, C",
      "Chữ M, E, V",
      "Chữ C, D, K"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ H, O, I, N.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_qjfcq9",
    "chapterId": "math_c9",
    "text": "Kết quả của (-5) × (-4) là?",
    "options": [
      "20",
      "-20",
      "-9",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 20.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_t44q7g",
    "chapterId": "math_c9",
    "text": "Phân số nghịch đảo của 2/3 là?",
    "options": [
      "3/2",
      "-2/3",
      "-3/2",
      "1/3"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_vait9",
    "chapterId": "math_c9",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c9_ba3vko",
    "chapterId": "math_c9",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_npxscp",
    "chapterId": "math_c10",
    "text": "Tính tổng hai số nguyên: (-15) + 8 = ?",
    "options": [
      "-7",
      "-23",
      "23",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: -7.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_atr0bh",
    "chapterId": "math_c10",
    "text": "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?",
    "options": [
      "6",
      "3",
      "12",
      "36"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_ar6scy",
    "chapterId": "math_c10",
    "text": "Trong các số sau, số nào là số nguyên tố?",
    "options": [
      "17",
      "15",
      "21",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 17.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_9n3w5q",
    "chapterId": "math_c10",
    "text": "Kết quả của phép tính lũy thừa 2³ là?",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 8.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_oizzni",
    "chapterId": "math_c10",
    "text": "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?",
    "options": [
      "(m × n) / 2",
      "m × n",
      "2 × (m + n)",
      "(m + n) / 2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: (m × n) / 2.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_ih9mz",
    "chapterId": "math_c10",
    "text": "Rút gọn phân số 15/20 ta được phân số tối giản là?",
    "options": [
      "3/4",
      "3/5",
      "1/2",
      "5/4"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3/4.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_yb3v78",
    "chapterId": "math_c10",
    "text": "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?",
    "options": [
      "{2; 3; 4; 5}",
      "{1; 2; 3; 4; 5}",
      "{2; 3; 4}",
      "{1; 2; 3; 4}"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: {2; 3; 4; 5}.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_ibdn1e",
    "chapterId": "math_c10",
    "text": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "6 trục",
      "3 trục",
      "12 trục",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 6 trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_vq0uqd",
    "chapterId": "math_c10",
    "text": "Kết quả của (-5) × (-4) là?",
    "options": [
      "20",
      "-20",
      "-9",
      "9"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 20.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "math_c10_ix3cs",
    "chapterId": "math_c10",
    "text": "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?",
    "options": [
      "3°C",
      "13°C",
      "-13°C",
      "-3°C"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3°C.",
    "difficulty": "medium",
    "rewardXp": 20
  }
],
  "literature": [
  {
    "id": "lit_c1_4jr0kk",
    "chapterId": "lit_c1",
    "text": "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?",
    "options": [
      "Từ phức",
      "Từ đơn",
      "Thành ngữ",
      "Từ đa nghĩa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ phức.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_twx5ip",
    "chapterId": "lit_c1",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_cn4td5",
    "chapterId": "lit_c1",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_lwzzip",
    "chapterId": "lit_c1",
    "text": "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?",
    "options": [
      "Du ký",
      "Truyện ngắn",
      "Tiểu thuyết",
      "Thơ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Du ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_vw3p1p",
    "chapterId": "lit_c1",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_xc9kl",
    "chapterId": "lit_c1",
    "text": "Tác giả của 'Dế Mèn phiêu lưu ký' là ai?",
    "options": [
      "Tô Hoài",
      "Nam Cao",
      "Ngô Tất Tố",
      "Vũ Trọng Phụng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tô Hoài.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_azy21q",
    "chapterId": "lit_c1",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_4okrz",
    "chapterId": "lit_c1",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_8jxcdm4",
    "chapterId": "lit_c1",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c1_2npbgo",
    "chapterId": "lit_c1",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_o3q26",
    "chapterId": "lit_c2",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_s4lsg",
    "chapterId": "lit_c2",
    "text": "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?",
    "options": [
      "Từ phức",
      "Từ đơn",
      "Thành ngữ",
      "Từ đa nghĩa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ phức.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_r2saas",
    "chapterId": "lit_c2",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_r7jtjm",
    "chapterId": "lit_c2",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_8xy54",
    "chapterId": "lit_c2",
    "text": "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?",
    "options": [
      "Du ký",
      "Truyện ngắn",
      "Tiểu thuyết",
      "Thơ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Du ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_w7f8mp",
    "chapterId": "lit_c2",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_x6le8m",
    "chapterId": "lit_c2",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_qnc1ta",
    "chapterId": "lit_c2",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_o6v0d7",
    "chapterId": "lit_c2",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c2_d0ka2i",
    "chapterId": "lit_c2",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_zd6wqt",
    "chapterId": "lit_c3",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_58rz0v",
    "chapterId": "lit_c3",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_idbey5",
    "chapterId": "lit_c3",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_icjeo",
    "chapterId": "lit_c3",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_650fob",
    "chapterId": "lit_c3",
    "text": "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?",
    "options": [
      "Từ phức",
      "Từ đơn",
      "Thành ngữ",
      "Từ đa nghĩa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ phức.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_89ud54",
    "chapterId": "lit_c3",
    "text": "Tác giả của 'Dế Mèn phiêu lưu ký' là ai?",
    "options": [
      "Tô Hoài",
      "Nam Cao",
      "Ngô Tất Tố",
      "Vũ Trọng Phụng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tô Hoài.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_gg2h4e",
    "chapterId": "lit_c3",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_6eu1d",
    "chapterId": "lit_c3",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_8nmau",
    "chapterId": "lit_c3",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c3_lhe2t",
    "chapterId": "lit_c3",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_z2yc",
    "chapterId": "lit_c4",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_p5by66",
    "chapterId": "lit_c4",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_n3su88",
    "chapterId": "lit_c4",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_fr8z3",
    "chapterId": "lit_c4",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_5mv6tb",
    "chapterId": "lit_c4",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_f3cdxe",
    "chapterId": "lit_c4",
    "text": "Tác giả của 'Dế Mèn phiêu lưu ký' là ai?",
    "options": [
      "Tô Hoài",
      "Nam Cao",
      "Ngô Tất Tố",
      "Vũ Trọng Phụng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tô Hoài.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_o9lapn",
    "chapterId": "lit_c4",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_6501e8",
    "chapterId": "lit_c4",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_o7fmq",
    "chapterId": "lit_c4",
    "text": "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?",
    "options": [
      "Từ phức",
      "Từ đơn",
      "Thành ngữ",
      "Từ đa nghĩa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ phức.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c4_fu3lg",
    "chapterId": "lit_c4",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_4io4hm",
    "chapterId": "lit_c5",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_ciymsl",
    "chapterId": "lit_c5",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_q1k0f4",
    "chapterId": "lit_c5",
    "text": "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?",
    "options": [
      "Từ phức",
      "Từ đơn",
      "Thành ngữ",
      "Từ đa nghĩa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ phức.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_90eufb",
    "chapterId": "lit_c5",
    "text": "Tác giả của 'Dế Mèn phiêu lưu ký' là ai?",
    "options": [
      "Tô Hoài",
      "Nam Cao",
      "Ngô Tất Tố",
      "Vũ Trọng Phụng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tô Hoài.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_lpaixq",
    "chapterId": "lit_c5",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_o977x",
    "chapterId": "lit_c5",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_iw812e",
    "chapterId": "lit_c5",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_2pqn1u",
    "chapterId": "lit_c5",
    "text": "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?",
    "options": [
      "Du ký",
      "Truyện ngắn",
      "Tiểu thuyết",
      "Thơ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Du ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_ewom38",
    "chapterId": "lit_c5",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c5_prvj3h",
    "chapterId": "lit_c5",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_s7pizm",
    "chapterId": "lit_c6",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_5a0zb",
    "chapterId": "lit_c6",
    "text": "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?",
    "options": [
      "Du ký",
      "Truyện ngắn",
      "Tiểu thuyết",
      "Thơ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Du ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_xfegp5",
    "chapterId": "lit_c6",
    "text": "Tác giả của 'Dế Mèn phiêu lưu ký' là ai?",
    "options": [
      "Tô Hoài",
      "Nam Cao",
      "Ngô Tất Tố",
      "Vũ Trọng Phụng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tô Hoài.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_x55o3",
    "chapterId": "lit_c6",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_bvbhw",
    "chapterId": "lit_c6",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_9r9sjl",
    "chapterId": "lit_c6",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_0icz99",
    "chapterId": "lit_c6",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_l3shlj",
    "chapterId": "lit_c6",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_5m4it",
    "chapterId": "lit_c6",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c6_13vvkv",
    "chapterId": "lit_c6",
    "text": "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?",
    "options": [
      "Từ phức",
      "Từ đơn",
      "Thành ngữ",
      "Từ đa nghĩa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ phức.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_ze8nc8",
    "chapterId": "lit_c7",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_2stbu",
    "chapterId": "lit_c7",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_v7suon",
    "chapterId": "lit_c7",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_ob1q9f",
    "chapterId": "lit_c7",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_iet97g",
    "chapterId": "lit_c7",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_g4ovib",
    "chapterId": "lit_c7",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_gk8ly5",
    "chapterId": "lit_c7",
    "text": "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?",
    "options": [
      "Du ký",
      "Truyện ngắn",
      "Tiểu thuyết",
      "Thơ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Du ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_rtxwra",
    "chapterId": "lit_c7",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_p7zp45",
    "chapterId": "lit_c7",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c7_74icvr",
    "chapterId": "lit_c7",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_lzb7yj",
    "chapterId": "lit_c8",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_ud5kcv",
    "chapterId": "lit_c8",
    "text": "Tác giả của 'Dế Mèn phiêu lưu ký' là ai?",
    "options": [
      "Tô Hoài",
      "Nam Cao",
      "Ngô Tất Tố",
      "Vũ Trọng Phụng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tô Hoài.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_0ln6s",
    "chapterId": "lit_c8",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_1ho1rm",
    "chapterId": "lit_c8",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_i9dn7m",
    "chapterId": "lit_c8",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_uqbijl",
    "chapterId": "lit_c8",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_95ryb",
    "chapterId": "lit_c8",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_zy81dw",
    "chapterId": "lit_c8",
    "text": "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?",
    "options": [
      "Du ký",
      "Truyện ngắn",
      "Tiểu thuyết",
      "Thơ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Du ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_iqpbo",
    "chapterId": "lit_c8",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c8_i2ogvh",
    "chapterId": "lit_c8",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_ljkj9o",
    "chapterId": "lit_c9",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_ztxbv8",
    "chapterId": "lit_c9",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_8pszfu",
    "chapterId": "lit_c9",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_z1our8",
    "chapterId": "lit_c9",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_6rlcgn",
    "chapterId": "lit_c9",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_n06xdi",
    "chapterId": "lit_c9",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_eyqnzs",
    "chapterId": "lit_c9",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_cmd8jk",
    "chapterId": "lit_c9",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_woioln",
    "chapterId": "lit_c9",
    "text": "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?",
    "options": [
      "Từ phức",
      "Từ đơn",
      "Thành ngữ",
      "Từ đa nghĩa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ phức.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c9_uxz2kj",
    "chapterId": "lit_c9",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_8c0vdd",
    "chapterId": "lit_c10",
    "text": "Truyền thuyết là thể loại truyện dân gian kể về điều gì?",
    "options": [
      "Nhân vật và sự kiện lịch sử có yếu tố kì ảo",
      "Câu chuyện giải trí hàng ngày",
      "Truyện cười châm biếm",
      "Cuộc đời loài vật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhân vật và sự kiện lịch sử có yếu tố kì ảo.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_80v7rs",
    "chapterId": "lit_c10",
    "text": "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?",
    "options": [
      "Dế Choắt",
      "Chị Cốc",
      "Anh Xiến Tóc",
      "Nhện góa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Choắt.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_bd8mrg",
    "chapterId": "lit_c10",
    "text": "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?",
    "options": [
      "3 phần (Phụ trước, trung tâm, phụ sau)",
      "2 phần",
      "4 phần",
      "1 phần duy nhất"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 3 phần (Phụ trước, trung tâm, phụ sau).",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_5fse2a",
    "chapterId": "lit_c10",
    "text": "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?",
    "options": [
      "Du ký",
      "Truyện ngắn",
      "Tiểu thuyết",
      "Thơ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Du ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_wpq9n",
    "chapterId": "lit_c10",
    "text": "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?",
    "options": [
      "Chống giặc ngoại xâm",
      "Trở nên giàu có",
      "Chinh phục thiên nhiên",
      "Có phép thuật bất tử"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chống giặc ngoại xâm.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_d1s6gd",
    "chapterId": "lit_c10",
    "text": "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?",
    "options": [
      "Vẻ đẹp bên trong và lòng nhân hậu",
      "Sức mạnh thể chất",
      "Sự thông minh gian xảo",
      "Phép thuật vô song"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vẻ đẹp bên trong và lòng nhân hậu.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_s73cw",
    "chapterId": "lit_c10",
    "text": "Từ nào dưới đây là từ láy?",
    "options": [
      "Lung linh",
      "Học tập",
      "Quần áo",
      "Gia đình"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lung linh.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_7ni3kl",
    "chapterId": "lit_c10",
    "text": "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?",
    "options": [
      "Lục bát",
      "Thơ tự do",
      "Thơ ngũ ngôn",
      "Thơ Đường luật"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Lục bát.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_69ugyq",
    "chapterId": "lit_c10",
    "text": "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?",
    "options": [
      "Dế Mèn phiêu lưu ký",
      "Đất rừng phương Nam",
      "Quê nội",
      "Kính vạn hoa"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Dế Mèn phiêu lưu ký.",
    "difficulty": "medium",
    "rewardXp": 15
  },
  {
    "id": "lit_c10_jxt43d",
    "chapterId": "lit_c10",
    "text": "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh",
      "Ẩn dụ",
      "Nhân hóa",
      "Hoán dụ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: So sánh.",
    "difficulty": "medium",
    "rewardXp": 15
  }
],
  "history": [
  {
    "id": "hist_c1_gg5ccw",
    "chapterId": "hist_c1",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_cn24tg",
    "chapterId": "hist_c1",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_xnc8zj",
    "chapterId": "hist_c1",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_dcx4d",
    "chapterId": "hist_c1",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_ku8jom",
    "chapterId": "hist_c1",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_tif7r",
    "chapterId": "hist_c1",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_i7nhsc",
    "chapterId": "hist_c1",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_5cvq88",
    "chapterId": "hist_c1",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_zm6hl8",
    "chapterId": "hist_c1",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c1_mfdhro",
    "chapterId": "hist_c1",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_1ct5m",
    "chapterId": "hist_c2",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_u6noh",
    "chapterId": "hist_c2",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_xzkw9e",
    "chapterId": "hist_c2",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_rolqfb",
    "chapterId": "hist_c2",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_f34vue",
    "chapterId": "hist_c2",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_lj7sn",
    "chapterId": "hist_c2",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_ye2gulf",
    "chapterId": "hist_c2",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_j0th7k",
    "chapterId": "hist_c2",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_0hj2eg",
    "chapterId": "hist_c2",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c2_q9qedm",
    "chapterId": "hist_c2",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_anxn3o",
    "chapterId": "hist_c3",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_7wj198",
    "chapterId": "hist_c3",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_nui0ep",
    "chapterId": "hist_c3",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_t11zfe",
    "chapterId": "hist_c3",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_vhegqq",
    "chapterId": "hist_c3",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_cywy67",
    "chapterId": "hist_c3",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_i6ew2",
    "chapterId": "hist_c3",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_5lhheh",
    "chapterId": "hist_c3",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_nsn97n",
    "chapterId": "hist_c3",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c3_aacbhl",
    "chapterId": "hist_c3",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_pe2xfs",
    "chapterId": "hist_c4",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_bf7qi9",
    "chapterId": "hist_c4",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_m7wfzn",
    "chapterId": "hist_c4",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_eksrka",
    "chapterId": "hist_c4",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_be91b",
    "chapterId": "hist_c4",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_iwafw8",
    "chapterId": "hist_c4",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_z8zqj",
    "chapterId": "hist_c4",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_eyjqc5",
    "chapterId": "hist_c4",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_vuy327",
    "chapterId": "hist_c4",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c4_8pmt",
    "chapterId": "hist_c4",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_q4aqog",
    "chapterId": "hist_c5",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_gzgjbti",
    "chapterId": "hist_c5",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_v1wdhd",
    "chapterId": "hist_c5",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_zso4tk",
    "chapterId": "hist_c5",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_sqnwvi",
    "chapterId": "hist_c5",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_7zock6",
    "chapterId": "hist_c5",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_4ids4",
    "chapterId": "hist_c5",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_flpyh",
    "chapterId": "hist_c5",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_wmskla",
    "chapterId": "hist_c5",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c5_a9lf38",
    "chapterId": "hist_c5",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_ouz3o",
    "chapterId": "hist_c6",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_d883lj",
    "chapterId": "hist_c6",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_j8wyqa",
    "chapterId": "hist_c6",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_6q728d",
    "chapterId": "hist_c6",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_0e013g",
    "chapterId": "hist_c6",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_2g3i2r",
    "chapterId": "hist_c6",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_d39exs",
    "chapterId": "hist_c6",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_aimylm6",
    "chapterId": "hist_c6",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_fkbb6",
    "chapterId": "hist_c6",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c6_yj259i",
    "chapterId": "hist_c6",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_ziccj",
    "chapterId": "hist_c7",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_qd6lan",
    "chapterId": "hist_c7",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_960yob",
    "chapterId": "hist_c7",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_zhj4q7",
    "chapterId": "hist_c7",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_d9pdvf",
    "chapterId": "hist_c7",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_yuo5o",
    "chapterId": "hist_c7",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_d057rd",
    "chapterId": "hist_c7",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_h0le88",
    "chapterId": "hist_c7",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_k6s3gc",
    "chapterId": "hist_c7",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c7_gqgbn6",
    "chapterId": "hist_c7",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_ihnt9",
    "chapterId": "hist_c8",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_9fchlm",
    "chapterId": "hist_c8",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_6hn2l",
    "chapterId": "hist_c8",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_93hsl5",
    "chapterId": "hist_c8",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_ho0yv",
    "chapterId": "hist_c8",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_h1lla8",
    "chapterId": "hist_c8",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_5wizu2",
    "chapterId": "hist_c8",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_sm4s4k",
    "chapterId": "hist_c8",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_5cs0yk",
    "chapterId": "hist_c8",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c8_zgdy36",
    "chapterId": "hist_c8",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_j9xn7",
    "chapterId": "hist_c9",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_zr2jz",
    "chapterId": "hist_c9",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_aexrp",
    "chapterId": "hist_c9",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_1xed82",
    "chapterId": "hist_c9",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_apegl",
    "chapterId": "hist_c9",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_owpi69",
    "chapterId": "hist_c9",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_0yj43",
    "chapterId": "hist_c9",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_hm2xt",
    "chapterId": "hist_c9",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_dybm5",
    "chapterId": "hist_c9",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c9_zmirzm",
    "chapterId": "hist_c9",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_ucruzx",
    "chapterId": "hist_c10",
    "text": "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?",
    "options": [
      "Phục dựng lại lịch sử",
      "Dự đoán tương lai",
      "Nghiên cứu sinh học",
      "Tính toán toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phục dựng lại lịch sử.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_38vjud",
    "chapterId": "hist_c10",
    "text": "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?",
    "options": [
      "Chữ hình nêm (hình góc)",
      "Chữ tượng hình",
      "Chữ quốc ngữ",
      "Chữ Phạn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ hình nêm (hình góc).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_ecosug",
    "chapterId": "hist_c10",
    "text": "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?",
    "options": [
      "Chữ giáp cốt",
      "Chữ hình nêm",
      "Chữ Phạn",
      "Hệ thống alphabet"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Chữ giáp cốt.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_r8ysibi",
    "chapterId": "hist_c10",
    "text": "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?",
    "options": [
      "Ngô Quyền",
      "Lý Nam Đế",
      "Khúc Thừa Dụ",
      "Mai Thúc Loan"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngô Quyền.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_awu5tq",
    "chapterId": "hist_c10",
    "text": "Quá trình tiến hóa của loài người trải qua các hình dáng nào?",
    "options": [
      "Vượn cổ -> Người tối cổ -> Người tinh khôn",
      "Người tối cổ -> Vượn cổ",
      "Người tinh khôn -> Người tinh khôn cao",
      "Đột biến gen ngay lập tức"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Vượn cổ -> Người tối cổ -> Người tinh khôn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_wakoxm",
    "chapterId": "hist_c10",
    "text": "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?",
    "options": [
      "Cao Lỗ",
      "Nhan Hồi",
      "Triệu Đà",
      "An Dương Vương"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cao Lỗ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_ayhsms",
    "chapterId": "hist_c10",
    "text": "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?",
    "options": [
      "Phong Châu (Phú Thọ)",
      "Cổ Loa (Đông Anh)",
      "Thăng Long",
      "Hoa Lư"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Phong Châu (Phú Thọ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_kmyw8q",
    "chapterId": "hist_c10",
    "text": "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?",
    "options": [
      "Năm 40",
      "Năm 938",
      "Năm 248",
      "Năm 542"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Năm 40.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_427yhi",
    "chapterId": "hist_c10",
    "text": "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?",
    "options": [
      "Nhà nước Văn Lang",
      "Nhà nước Âu Lạc",
      "Nhà nước Vạn Xuân",
      "Nhà nước Đại Cồ Việt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhà nước Văn Lang.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "hist_c10_hxw4ya",
    "chapterId": "hist_c10",
    "text": "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?",
    "options": [
      "Kim tự tháp",
      "Vạn lí trường thành",
      "Đấu trường Cô-li-dê",
      "Thành Babylon"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kim tự tháp.",
    "difficulty": "medium",
    "rewardXp": 20
  }
],
  "geography": [
  {
    "id": "geo_c1_n28f16",
    "chapterId": "geo_c1",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_twrbqb",
    "chapterId": "geo_c1",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_s1311",
    "chapterId": "geo_c1",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_v3qmql",
    "chapterId": "geo_c1",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_535wqw",
    "chapterId": "geo_c1",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_l2k71i",
    "chapterId": "geo_c1",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_jq5e6a",
    "chapterId": "geo_c1",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_d5x53",
    "chapterId": "geo_c1",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_a852wr",
    "chapterId": "geo_c1",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c1_femsla",
    "chapterId": "geo_c1",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_mhhmsu",
    "chapterId": "geo_c2",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_0iidck",
    "chapterId": "geo_c2",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_o5g3tr",
    "chapterId": "geo_c2",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_gap9w8",
    "chapterId": "geo_c2",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_o0idiu",
    "chapterId": "geo_c2",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_cgmskf",
    "chapterId": "geo_c2",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_ulmfr",
    "chapterId": "geo_c2",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_18jveq",
    "chapterId": "geo_c2",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_7cxrjj",
    "chapterId": "geo_c2",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c2_pgb0i9",
    "chapterId": "geo_c2",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_yi4g43",
    "chapterId": "geo_c3",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_dk9lmg",
    "chapterId": "geo_c3",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_rcujno",
    "chapterId": "geo_c3",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_he6ja8",
    "chapterId": "geo_c3",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_y5rjp8",
    "chapterId": "geo_c3",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_mdhw67",
    "chapterId": "geo_c3",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_ylhsks",
    "chapterId": "geo_c3",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_wov0m",
    "chapterId": "geo_c3",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_febfhe",
    "chapterId": "geo_c3",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c3_i1oxrq",
    "chapterId": "geo_c3",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_9nvv",
    "chapterId": "geo_c4",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_k74jsj",
    "chapterId": "geo_c4",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_lqnj2",
    "chapterId": "geo_c4",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_qk2k3j",
    "chapterId": "geo_c4",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_yo5xa9",
    "chapterId": "geo_c4",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_7u4pv",
    "chapterId": "geo_c4",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_rcjka7",
    "chapterId": "geo_c4",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_jm4269",
    "chapterId": "geo_c4",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_8sn13",
    "chapterId": "geo_c4",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c4_ltugad",
    "chapterId": "geo_c4",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_qp21el",
    "chapterId": "geo_c5",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_64qpkf",
    "chapterId": "geo_c5",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_mtu5sh",
    "chapterId": "geo_c5",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_9sqlcq",
    "chapterId": "geo_c5",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_mpsl6b",
    "chapterId": "geo_c5",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_up9g8m",
    "chapterId": "geo_c5",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_ueajz2",
    "chapterId": "geo_c5",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_i6o7dw",
    "chapterId": "geo_c5",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_p1r41z",
    "chapterId": "geo_c5",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c5_8yv7sm",
    "chapterId": "geo_c5",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_2lf0p",
    "chapterId": "geo_c6",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_mlw7tn",
    "chapterId": "geo_c6",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_bhixw",
    "chapterId": "geo_c6",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_cf7azk",
    "chapterId": "geo_c6",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_tjcy68",
    "chapterId": "geo_c6",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_g8p3n5",
    "chapterId": "geo_c6",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_vjp9qd",
    "chapterId": "geo_c6",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_i8f4tk",
    "chapterId": "geo_c6",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_ivspe",
    "chapterId": "geo_c6",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c6_awn7g",
    "chapterId": "geo_c6",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_vuufcj",
    "chapterId": "geo_c7",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_xdihq",
    "chapterId": "geo_c7",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_o9s5x",
    "chapterId": "geo_c7",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_mpd3g3",
    "chapterId": "geo_c7",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_4jngbj",
    "chapterId": "geo_c7",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_45efj",
    "chapterId": "geo_c7",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_y4c5k",
    "chapterId": "geo_c7",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_5yn2t",
    "chapterId": "geo_c7",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_ea28ws",
    "chapterId": "geo_c7",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c7_7qben",
    "chapterId": "geo_c7",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_r4lzkr",
    "chapterId": "geo_c8",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_tgywm8",
    "chapterId": "geo_c8",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_85e7jo",
    "chapterId": "geo_c8",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_38tdx",
    "chapterId": "geo_c8",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_ifgeet",
    "chapterId": "geo_c8",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_n7gg",
    "chapterId": "geo_c8",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_0y4f5",
    "chapterId": "geo_c8",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_48ocb",
    "chapterId": "geo_c8",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_ekasj3",
    "chapterId": "geo_c8",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c8_4ceemj",
    "chapterId": "geo_c8",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_v275krn",
    "chapterId": "geo_c9",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_rxzmuj",
    "chapterId": "geo_c9",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_qexk2g",
    "chapterId": "geo_c9",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_kxaw2",
    "chapterId": "geo_c9",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_5ddck",
    "chapterId": "geo_c9",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_93uh99",
    "chapterId": "geo_c9",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_jxbndp",
    "chapterId": "geo_c9",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_ojvjgn",
    "chapterId": "geo_c9",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_2l7eqh",
    "chapterId": "geo_c9",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c9_rcc3id",
    "chapterId": "geo_c9",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_0wjf7",
    "chapterId": "geo_c10",
    "text": "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?",
    "options": [
      "Từ 5 km đến 70 km",
      "Gần 3000 km",
      "Ngàn km",
      "Vài trăm trăm dặm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ 5 km đến 70 km.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_jxxk8h",
    "chapterId": "geo_c10",
    "text": "Trái Đất tự quay quanh trục của nó theo hướng nào?",
    "options": [
      "Từ Tây sang Đông",
      "Từ Đông sang Tây",
      "Từ Bắc xuống Nam",
      "Từ Nam lên Bắc"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Từ Tây sang Đông.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_17sg88",
    "chapterId": "geo_c10",
    "text": "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?",
    "options": [
      "78%",
      "21%",
      "1%",
      "50%"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 78%.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_46lher",
    "chapterId": "geo_c10",
    "text": "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?",
    "options": [
      "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)",
      "Thước kẻ",
      "Màu sắc chỉ vị trí",
      "Kí hiệu đường nét"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_cays0h",
    "chapterId": "geo_c10",
    "text": "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?",
    "options": [
      "0 độ",
      "90 độ",
      "180 độ",
      "360 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: 0 độ.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_j0cv4s",
    "chapterId": "geo_c10",
    "text": "Tâm chấn của một trận động đất nằm ở vị trí nào?",
    "options": [
      "Ngay trên mặt đất (ngay phía trên chấn tiêu)",
      "Sâu hàng ngàn km dưới lõi",
      "Trên khí quyển bị giáng bão",
      "Chỉ ở dọc bờ biển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Ngay trên mặt đất (ngay phía trên chấn tiêu).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_kqu4un",
    "chapterId": "geo_c10",
    "text": "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?",
    "options": [
      "Trái Đất tự quay quanh trục",
      "Trái Đất quay quanh Mặt Trời",
      "Do lực hấp dẫn của Mặt trăng",
      "Trục Trái Đất nghiêng 23,5 độ"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trái Đất tự quay quanh trục.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_1zesqb",
    "chapterId": "geo_c10",
    "text": "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?",
    "options": [
      "Núi lửa",
      "Động đất",
      "Sóng thần",
      "Sạt lở"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Núi lửa.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_oz9xwa",
    "chapterId": "geo_c10",
    "text": "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?",
    "options": [
      "Biển và Đại dương",
      "Nước ngầm",
      "Các con sông",
      "Băng ở Bắc và Nam cực"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Biển và Đại dương.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "geo_c10_nc7tg",
    "chapterId": "geo_c10",
    "text": "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?",
    "options": [
      "Nhiệt đới (Đới nóng)",
      "Ôn đới",
      "Hàn đới",
      "Cận nhiệt đới"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Nhiệt đới (Đới nóng).",
    "difficulty": "medium",
    "rewardXp": 20
  }
],
  "physics": [
  {
    "id": "phys_c1_txhosc",
    "chapterId": "phys_c1",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_y44cn8",
    "chapterId": "phys_c1",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_eaq6vs",
    "chapterId": "phys_c1",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_mj82e9",
    "chapterId": "phys_c1",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_2f52xb",
    "chapterId": "phys_c1",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_0z5ch",
    "chapterId": "phys_c1",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_r9429l",
    "chapterId": "phys_c1",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_e7ax",
    "chapterId": "phys_c1",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_orc1nj",
    "chapterId": "phys_c1",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c1_lpkk4t",
    "chapterId": "phys_c1",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_e9uawb",
    "chapterId": "phys_c2",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_d667h8",
    "chapterId": "phys_c2",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_5az8tc",
    "chapterId": "phys_c2",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_viy07o",
    "chapterId": "phys_c2",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_qjj50f",
    "chapterId": "phys_c2",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_wgykz",
    "chapterId": "phys_c2",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_bzqzhm",
    "chapterId": "phys_c2",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_stf7a",
    "chapterId": "phys_c2",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_g00q4e",
    "chapterId": "phys_c2",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c2_dwfaq",
    "chapterId": "phys_c2",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_za6n3",
    "chapterId": "phys_c3",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_r9g24a",
    "chapterId": "phys_c3",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_64h4hm",
    "chapterId": "phys_c3",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_ho9tj",
    "chapterId": "phys_c3",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_kjkagm",
    "chapterId": "phys_c3",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_wsbg26",
    "chapterId": "phys_c3",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_2y2o3",
    "chapterId": "phys_c3",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_qm468q",
    "chapterId": "phys_c3",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_93x25",
    "chapterId": "phys_c3",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c3_fd7n7",
    "chapterId": "phys_c3",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_h78yr",
    "chapterId": "phys_c4",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_833k6n5",
    "chapterId": "phys_c4",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_9638i1",
    "chapterId": "phys_c4",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_w64a7r",
    "chapterId": "phys_c4",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_xoj2h",
    "chapterId": "phys_c4",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_fljpja",
    "chapterId": "phys_c4",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_bkzo7v",
    "chapterId": "phys_c4",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_an04f",
    "chapterId": "phys_c4",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_owy5o",
    "chapterId": "phys_c4",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c4_m1qa6r",
    "chapterId": "phys_c4",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_tmgxin",
    "chapterId": "phys_c5",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_agvx4h",
    "chapterId": "phys_c5",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_1ud3j",
    "chapterId": "phys_c5",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_ln2a1",
    "chapterId": "phys_c5",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_gexz06",
    "chapterId": "phys_c5",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_bbdkcl",
    "chapterId": "phys_c5",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_dz4y8",
    "chapterId": "phys_c5",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_wxchm7",
    "chapterId": "phys_c5",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_gekk74",
    "chapterId": "phys_c5",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c5_ikbl2p",
    "chapterId": "phys_c5",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_4ufd7",
    "chapterId": "phys_c6",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_mp1pca",
    "chapterId": "phys_c6",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_fqqtbo",
    "chapterId": "phys_c6",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_3817t1",
    "chapterId": "phys_c6",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_pyxlcq",
    "chapterId": "phys_c6",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_zybmyir",
    "chapterId": "phys_c6",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_7n4nk",
    "chapterId": "phys_c6",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_57gz6qf",
    "chapterId": "phys_c6",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_rtx62q",
    "chapterId": "phys_c6",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c6_wycaw9",
    "chapterId": "phys_c6",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_pz64qn",
    "chapterId": "phys_c7",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_p5ikxb",
    "chapterId": "phys_c7",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_0xk54",
    "chapterId": "phys_c7",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_sxcge",
    "chapterId": "phys_c7",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_89g9jx",
    "chapterId": "phys_c7",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_nl5hn",
    "chapterId": "phys_c7",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_jj83e7",
    "chapterId": "phys_c7",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_ilc79p",
    "chapterId": "phys_c7",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_izrfm5a",
    "chapterId": "phys_c7",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c7_1oe2jw",
    "chapterId": "phys_c7",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_8cej95",
    "chapterId": "phys_c8",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_93gtk5",
    "chapterId": "phys_c8",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_fy082",
    "chapterId": "phys_c8",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_8qqc6d",
    "chapterId": "phys_c8",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_ff0aqm",
    "chapterId": "phys_c8",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_93tlld",
    "chapterId": "phys_c8",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_j8l03",
    "chapterId": "phys_c8",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_jf7yn7",
    "chapterId": "phys_c8",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_961xjh",
    "chapterId": "phys_c8",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c8_ev7tbu",
    "chapterId": "phys_c8",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_8m6eis",
    "chapterId": "phys_c9",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_oyr1w",
    "chapterId": "phys_c9",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_f3a8wf",
    "chapterId": "phys_c9",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_y2bjw",
    "chapterId": "phys_c9",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_idawp",
    "chapterId": "phys_c9",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_uuy0us",
    "chapterId": "phys_c9",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_a7di6l",
    "chapterId": "phys_c9",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_hml6o",
    "chapterId": "phys_c9",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_i0j09y",
    "chapterId": "phys_c9",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c9_ywh3pw",
    "chapterId": "phys_c9",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_1jw8h5",
    "chapterId": "phys_c10",
    "text": "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?",
    "options": [
      "Tế bào",
      "Giọt nước",
      "Nguyên tử sắt",
      "Hệ tuần hoàn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_o29n37",
    "chapterId": "phys_c10",
    "text": "Sự bay hơi là quá trình chất chuyển từ?",
    "options": [
      "Thể lỏng sang thể khí",
      "Thể rắn sang lỏng",
      "Thể khí sang thể lỏng",
      "Sự ngưng tụ của mây"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể lỏng sang thể khí.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_rsywlt",
    "chapterId": "phys_c10",
    "text": "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?",
    "options": [
      "Kính hiển vi",
      "Kính lúp",
      "Kính viễn vọng",
      "Kính thiên văn"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Kính hiển vi.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_wrrb6b",
    "chapterId": "phys_c10",
    "text": "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?",
    "options": [
      "Niutơn (Kí hiệu N)",
      "Kilôgam (kg)",
      "Jun (J)",
      "Oát (W)"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Niutơn (Kí hiệu N).",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_vdm4s9",
    "chapterId": "phys_c10",
    "text": "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?",
    "options": [
      "Màng tế bào, Tế bào chất, Nhân tế bào",
      "Rễ, Thân, Lá",
      "Lõi, Vỏ, Xương",
      "Tai, Mắt, Mũi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Màng tế bào, Tế bào chất, Nhân tế bào.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_9vrfc2",
    "chapterId": "phys_c10",
    "text": "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?",
    "options": [
      "Thể rắn",
      "Thể lỏng",
      "Thể khí",
      "Thể hỗn hợp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Thể rắn.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_qxw5ve",
    "chapterId": "phys_c10",
    "text": "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?",
    "options": [
      "Cân",
      "Thước mét",
      "Nhiệt kế",
      "Kính hiển vi quang học"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Cân.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_mzlzsk",
    "chapterId": "phys_c10",
    "text": "Khoa học tự nhiên nghiên cứu gì?",
    "options": [
      "Các sự vật, hiện tượng tự nhiên",
      "Hiện tượng xã hội con người",
      "Lịch sử của thế giới",
      "Ngôn ngữ giao tiếp"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Các sự vật, hiện tượng tự nhiên.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_5ucsw0i",
    "chapterId": "phys_c10",
    "text": "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?",
    "options": [
      "Bị biến dạng",
      "Thay đổi màu sắc",
      "Tăng khối lượng",
      "Thay đổi hướng di chuyển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Bị biến dạng.",
    "difficulty": "medium",
    "rewardXp": 20
  },
  {
    "id": "phys_c10_3xaqzc",
    "chapterId": "phys_c10",
    "text": "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?",
    "options": [
      "Trọng lực (Lực hút của Trái Đất)",
      "Lực ma sát của không khí",
      "Lực điện từ",
      "Lực đàn hồi"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Trọng lực (Lực hút của Trái Đất).",
    "difficulty": "medium",
    "rewardXp": 20
  }
],
  "english": [
  {
    "id": "eng_c1_wgpvtm",
    "chapterId": "eng_c1",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_qr2015",
    "chapterId": "eng_c1",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_le0ni",
    "chapterId": "eng_c1",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_n9ymu5",
    "chapterId": "eng_c1",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_dpnejb",
    "chapterId": "eng_c1",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_2rom2",
    "chapterId": "eng_c1",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_ap9xt",
    "chapterId": "eng_c1",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_gzm4ul",
    "chapterId": "eng_c1",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_e3u9vm",
    "chapterId": "eng_c1",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c1_wjg3g",
    "chapterId": "eng_c1",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_7670p",
    "chapterId": "eng_c2",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_pva5c",
    "chapterId": "eng_c2",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_syuq1d",
    "chapterId": "eng_c2",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_h9z89h",
    "chapterId": "eng_c2",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_jqpbhl",
    "chapterId": "eng_c2",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_8bnwwi",
    "chapterId": "eng_c2",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_jaq4g7",
    "chapterId": "eng_c2",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_i42j7ca",
    "chapterId": "eng_c2",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_od0dhf",
    "chapterId": "eng_c2",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c2_5u64xc",
    "chapterId": "eng_c2",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_hmlwzc",
    "chapterId": "eng_c3",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_zhyysa",
    "chapterId": "eng_c3",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_0r2ngp",
    "chapterId": "eng_c3",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_cpa",
    "chapterId": "eng_c3",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_y4b92",
    "chapterId": "eng_c3",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_08ey79",
    "chapterId": "eng_c3",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_63reu",
    "chapterId": "eng_c3",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_lsyrz",
    "chapterId": "eng_c3",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_ppj4y",
    "chapterId": "eng_c3",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c3_6liax4",
    "chapterId": "eng_c3",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_fumpzr",
    "chapterId": "eng_c4",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_4ypup",
    "chapterId": "eng_c4",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_91ng",
    "chapterId": "eng_c4",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_hz6vq",
    "chapterId": "eng_c4",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_qx83vh",
    "chapterId": "eng_c4",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_h5euyf",
    "chapterId": "eng_c4",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_1fzhrj",
    "chapterId": "eng_c4",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_9o4wxs",
    "chapterId": "eng_c4",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_wu088",
    "chapterId": "eng_c4",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c4_0uc48s",
    "chapterId": "eng_c4",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_yn3csg",
    "chapterId": "eng_c5",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_219c4t",
    "chapterId": "eng_c5",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_xojc9",
    "chapterId": "eng_c5",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_e7nqm",
    "chapterId": "eng_c5",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_ycezpk",
    "chapterId": "eng_c5",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_6blxf9pa",
    "chapterId": "eng_c5",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_eegi0b",
    "chapterId": "eng_c5",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_e42xp6",
    "chapterId": "eng_c5",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_l3dx8o",
    "chapterId": "eng_c5",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c5_g68m8c",
    "chapterId": "eng_c5",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_z0skzsh",
    "chapterId": "eng_c6",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_pfsx5",
    "chapterId": "eng_c6",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_ppbtu",
    "chapterId": "eng_c6",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_7x5kekg",
    "chapterId": "eng_c6",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_5g430j",
    "chapterId": "eng_c6",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_oz7oo",
    "chapterId": "eng_c6",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_ynael",
    "chapterId": "eng_c6",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_ohgf7m",
    "chapterId": "eng_c6",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_0vg27",
    "chapterId": "eng_c6",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c6_b5tvt",
    "chapterId": "eng_c6",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_bcu8bi",
    "chapterId": "eng_c7",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_czvgn",
    "chapterId": "eng_c7",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_u4klvh",
    "chapterId": "eng_c7",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_i6ad4l",
    "chapterId": "eng_c7",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_x09g3r",
    "chapterId": "eng_c7",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_dvqwa4",
    "chapterId": "eng_c7",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_67rn6n",
    "chapterId": "eng_c7",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_2zodur",
    "chapterId": "eng_c7",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_qmh9mr",
    "chapterId": "eng_c7",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c7_z26qng",
    "chapterId": "eng_c7",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_lvxoq",
    "chapterId": "eng_c8",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_p5w49",
    "chapterId": "eng_c8",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_z66yr9",
    "chapterId": "eng_c8",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_o68xcr",
    "chapterId": "eng_c8",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_fdcqrc",
    "chapterId": "eng_c8",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_qqgfze",
    "chapterId": "eng_c8",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_hpdx7o",
    "chapterId": "eng_c8",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_nuban9",
    "chapterId": "eng_c8",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_5kgz73",
    "chapterId": "eng_c8",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c8_redla9",
    "chapterId": "eng_c8",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_mx3yy",
    "chapterId": "eng_c9",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_4a059k",
    "chapterId": "eng_c9",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_5emodw",
    "chapterId": "eng_c9",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_gb7ffh",
    "chapterId": "eng_c9",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_jv89mr",
    "chapterId": "eng_c9",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_jfpdoj",
    "chapterId": "eng_c9",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_z5otx5",
    "chapterId": "eng_c9",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_on5j7l",
    "chapterId": "eng_c9",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_jj7xct",
    "chapterId": "eng_c9",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c9_ihtu9k",
    "chapterId": "eng_c9",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_p1pu5b",
    "chapterId": "eng_c10",
    "text": "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?",
    "options": [
      "h_o_t",
      "b_o_y",
      "c_o_in",
      "t_o_y"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: h_o_t.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_uf4lhb",
    "chapterId": "eng_c10",
    "text": "Thì Hiện Tại Đơn: 'My father ________ up early every day.'",
    "options": [
      "gets",
      "get",
      "getting",
      "is getting"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: gets.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_58r5un",
    "chapterId": "eng_c10",
    "text": "Grammar with There is/There are: '________ any pictures on the wall?'",
    "options": [
      "Are there",
      "Is there",
      "Do there",
      "Does there"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: Are there.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_rrx69b",
    "chapterId": "eng_c10",
    "text": "Tense Combination: 'He usually ________ football, but today he ________ badminton.'",
    "options": [
      "plays / is playing",
      "play / play",
      "is playing / plays",
      "played / has played"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: plays / is playing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_mbwlsr",
    "chapterId": "eng_c10",
    "text": "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'",
    "options": [
      "on",
      "in",
      "at",
      "to"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: on.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_opi73j",
    "chapterId": "eng_c10",
    "text": "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'",
    "options": [
      "is singing",
      "sings",
      "sing",
      "sang"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: is singing.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_vtq2at",
    "chapterId": "eng_c10",
    "text": "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'",
    "options": [
      "kind",
      "lazy",
      "bad",
      "selfish"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: kind.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_alqpm",
    "chapterId": "eng_c10",
    "text": "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'",
    "options": [
      "lucky money",
      "cakes",
      "books",
      "bad luck"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: lucky money.",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_rk2as7",
    "chapterId": "eng_c10",
    "text": "Modal verbs: 'When you go to the library, you ________ shout.'",
    "options": [
      "mustn't (không được phép)",
      "must",
      "can",
      "should"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: mustn't (không được phép).",
    "difficulty": "easy",
    "rewardXp": 15
  },
  {
    "id": "eng_c10_0zzgt",
    "chapterId": "eng_c10",
    "text": "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'",
    "options": [
      "highest",
      "high",
      "higher",
      "more high"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chuẩn theo SGK Lớp 6 là: highest.",
    "difficulty": "easy",
    "rewardXp": 15
  }
],
  "informatics": [],
  "chemistry": [],
  "biology": [],
  "chinese": [],
  "civics": [],
  "technology": [],
  "music": [],
  "art": []
};
