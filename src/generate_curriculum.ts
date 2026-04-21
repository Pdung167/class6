import * as fs from 'fs';
import * as path from 'path';

// Workaround for import resolution with Node.ts execution if needed.
// We'll read the files and evaluate/import them, but since we are running TSX, we can import them directly.
import { LESS_MATH, LESS_LIT, LESS_HIST } from './data/lessonText1';
import { LESS_GEO, LESS_PHYS, LESS_ENG } from './data/lessonText2';

function createQ(chapterId: string, qText: string, ans: string, w1: string, w2: string, w3: string, difficulty: 'easy'|'medium'|'hard', reward: number) {
  const options = [ans, w1, w2, w3];
  const correctAnswer = 0; 
  return {
    id: `${chapterId}_${Math.random().toString(36).substring(7)}`,
    chapterId,
    text: qText,
    options,
    correctAnswer,
    explanation: `Đáp án chuẩn theo SGK Lớp 6 là: ${ans}.`,
    difficulty,
    rewardXp: reward
  };
}

const chapters: any[] = [];
const allSubjectsQuestions: Record<string, any[]> = {
    math: [],
    literature: [],
    history: [],
    geography: [],
    physics: [],
    english: []
};

// ==========================================
// 1. NGỮ VĂN 6
// ==========================================
const litTopics = ["Truyền Thuyết", "Cổ Tích", "Thơ Lục Bát", "Truyện Đồng Thoại", "Hồi Ký - Du Ký", "Điểm Tựa Tinh Thần", "Từ Đơn & Từ Phức", "Biện Pháp Tu Từ", "Cụm Danh Từ & Động Từ", "Tổng Ôn Văn 6"];
const litData = [
  { q: "Truyền thuyết là thể loại truyện dân gian kể về điều gì?", a: "Nhân vật và sự kiện lịch sử có yếu tố kì ảo", w: ["Câu chuyện giải trí hàng ngày", "Truyện cười châm biếm", "Cuộc đời loài vật"] },
  { q: "Văn bản 'Thánh Gióng' khắc họa người anh hùng phản ánh ước mơ gì của nhân dân?", a: "Chống giặc ngoại xâm", w: ["Trở nên giàu có", "Chinh phục thiên nhiên", "Có phép thuật bất tử"] },
  { q: "Văn bản 'Bài học đường đời đầu tiên' được trích từ tác phẩm nào?", a: "Dế Mèn phiêu lưu ký", w: ["Đất rừng phương Nam", "Quê nội", "Kính vạn hoa"] },
  { q: "Tác giả của 'Dế Mèn phiêu lưu ký' là ai?", a: "Tô Hoài", w: ["Nam Cao", "Ngô Tất Tố", "Vũ Trọng Phụng"] },
  { q: "Truyện cổ tích 'Sọ Dừa' đề cao phẩm chất gì?", a: "Vẻ đẹp bên trong và lòng nhân hậu", w: ["Sức mạnh thể chất", "Sự thông minh gian xảo", "Phép thuật vô song"] },
  { q: "Bài thơ 'À ơi tay mẹ' được viết theo thể thơ nào?", a: "Lục bát", w: ["Thơ tự do", "Thơ ngũ ngôn", "Thơ Đường luật"] },
  { q: "Trong phân loại tiếng Việt 6, từ gồm hai (hoặc nhiều hơn) tiếng tạo thành được gọi là gì?", a: "Từ phức", w: ["Từ đơn", "Thành ngữ", "Từ đa nghĩa"] },
  { q: "Từ nào dưới đây là từ láy?", a: "Lung linh", w: ["Học tập", "Quần áo", "Gia đình"] },
  { q: "Câu 'Trẻ em như búp trên cành' sử dụng biện pháp tu từ gì?", a: "So sánh", w: ["Ẩn dụ", "Nhân hóa", "Hoán dụ"] },
  { q: "Dế Mèn đã gián tiếp gây ra cái chết cho nhân vật nào vì thói kiêu ngạo?", a: "Dế Choắt", w: ["Chị Cốc", "Anh Xiến Tóc", "Nhện góa"] },
  { q: "Văn bản 'Đồng Tháp Mười mùa nước nổi' thuộc thể loại nào?", a: "Du ký", w: ["Truyện ngắn", "Tiểu thuyết", "Thơ"] },
  { q: "Thành phần chính của một cụm danh từ đầy đủ nhất gồm mấy phần?", a: "3 phần (Phụ trước, trung tâm, phụ sau)", w: ["2 phần", "4 phần", "1 phần duy nhất"] }
];

for (let c=1; c<=10; c++) {
    const cid = `lit_c${c}`;
    chapters.push({
        id: cid, title: `Ngữ Văn 6: ${litTopics[c-1]}`, description: `Khám phá Kiến Thức Lớp 6 - Phần ${c}`, requiredLevel: c, subjectId: 'literature', isUnlocked: c === 1,
        lesson: LESS_LIT[c-1] || 'Sắp ra mắt...', content: 'Chúc mừng bạn đã rèn luyện thành công kỹ năng Ngôn từ Lớp 6!'
    });
    const shuffled = [...litData].sort(() => 0.5 - Math.random());
    for(let q=0; q<10; q++) {
        const qD = shuffled[q % shuffled.length];
        allSubjectsQuestions.literature.push(createQ(cid, qD.q, qD.a, qD.w[0], qD.w[1], qD.w[2], 'medium', 15));
    }
}

// ==========================================
// 2. TOÁN HỌC 6
// ==========================================
const mathTopics = ["Tập Hợp Số", "Tính Lũy Thừa", "ƯCLN & BCNN", "Số Nguyên Âm", "Phép Tính Số Nguyên", "Phân Số - Số Thập Phân", "Tam Giác & Hình Thoi", "Lục Giác Đều", "Tính Đối Xứng", "Thống Kê Cơ Bản"];
const mathData = [
  { q: "Tập hợp A = {x ∈ ℕ | 1 < x ≤ 5}. Các phần tử của A là?", a: "{2; 3; 4; 5}", w: ["{1; 2; 3; 4; 5}", "{2; 3; 4}", "{1; 2; 3; 4}"] },
  { q: "Kết quả của phép tính lũy thừa 2³ là?", a: "8", w: ["6", "5", "9"] },
  { q: "Trong các số sau, số nào là số nguyên tố?", a: "17", w: ["15", "21", "9"] },
  { q: "Ước chung lớn nhất (ƯCLN) của 12 và 18 là?", a: "6", w: ["3", "12", "36"] },
  { q: "Tính tổng hai số nguyên: (-15) + 8 = ?", a: "-7", w: ["-23", "23", "7"] },
  { q: "Kết quả của (-5) × (-4) là?", a: "20", w: ["-20", "-9", "9"] },
  { q: "Rút gọn phân số 15/20 ta được phân số tối giản là?", a: "3/4", w: ["3/5", "1/2", "5/4"] },
  { q: "Hình lục giác đều có bao nhiêu trục đối xứng?", a: "6 trục", w: ["3 trục", "12 trục", "Không có"] },
  { q: "Công thức tính diện tích hình thoi có độ dài hai đường chéo là m và n là?", a: "(m × n) / 2", w: ["m × n", "2 × (m + n)", "(m + n) / 2"] },
  { q: "Chữ cái nào sau đây có tâm đối xứng?", a: "Chữ H, O, I, N", w: ["Chữ A, B, C", "Chữ M, E, V", "Chữ C, D, K"] },
  { q: "Nhiệt độ buổi sáng là -5°C, trưa tăng thêm 8°C. Nhiệt độ buổi trưa là?", a: "3°C", w: ["13°C", "-13°C", "-3°C"] },
  { q: "Phân số nghịch đảo của 2/3 là?", a: "3/2", w: ["-2/3", "-3/2", "1/3"] }
];

for (let c=1; c<=10; c++) {
    const cid = `math_c${c}`;
    chapters.push({
        id: cid, title: `Toán 6: ${mathTopics[c-1]}`, description: `Khám phá sách giáo khoa Toán 6`, requiredLevel: c, subjectId: 'math', isUnlocked: c === 1,
        lesson: LESS_MATH[c-1] || 'Sắp ra mắt...', content: 'Toán học 6 đã nằm gọn trong bàn tay bạn!'
    });
    const shuffled = [...mathData].sort(() => 0.5 - Math.random());
    for(let q=0; q<10; q++) {
        const qD = shuffled[q % shuffled.length];
        allSubjectsQuestions.math.push(createQ(cid, qD.q, qD.a, qD.w[0], qD.w[1], qD.w[2], 'medium', 20));
    }
}

// ==========================================
// 3. LỊCH SỬ 6
// ==========================================
const histTopics = ["Học Lịch Sử Kì Thú", "Thời Nguyên Thủy", "Ai Cập Cổ Đại", "Lưỡng Hà & Ấn Độ", "Trung Quốc Cổ Đại", "Hy Lạp & La Mã", "Đông Nam Á", "Văn Lang - Âu Lạc", "Khởi nghĩa Hai Bà Trưng", "Ngô Quyền & Bạch Đằng"];
const histData = [
  { q: "Trong phương pháp học Lịch Sử 6, tư liệu truyền miệng, tư liệu hiện vật và tư liệu chữ viết để làm gì?", a: "Phục dựng lại lịch sử", w: ["Dự đoán tương lai", "Nghiên cứu sinh học", "Tính toán toán học"] },
  { q: "Quá trình tiến hóa của loài người trải qua các hình dáng nào?", a: "Vượn cổ -> Người tối cổ -> Người tinh khôn", w: ["Người tối cổ -> Vượn cổ", "Người tinh khôn -> Người tinh khôn cao", "Đột biến gen ngay lập tức"] },
  { q: "Công trình kiến trúc đồ sộ là lăng mộ của các Pharaon do người Ai Cập cổ đại xây dựng là?", a: "Kim tự tháp", w: ["Vạn lí trường thành", "Đấu trường Cô-li-dê", "Thành Babylon"] },
  { q: "Khoảng thiên niên kỉ III TCN, người cưỡi ngựa vùng Lưỡng Hà đã sáng tạo ra chữ viết gì?", a: "Chữ hình nêm (hình góc)", w: ["Chữ tượng hình", "Chữ quốc ngữ", "Chữ Phạn"] },
  { q: "Nhà nước đầu tiên trong lịch sử Việt Nam có tên gọi là gì?", a: "Nhà nước Văn Lang", w: ["Nhà nước Âu Lạc", "Nhà nước Vạn Xuân", "Nhà nước Đại Cồ Việt"] },
  { q: "Kinh đô của nhà nước Văn Lang được đặt ở vị trí nào hiện nay?", a: "Phong Châu (Phú Thọ)", w: ["Cổ Loa (Đông Anh)", "Thăng Long", "Hoa Lư"] },
  { q: "Trong lịch sử nước Âu Lạc, ai là người đã chế tạo ra nỏ Liên Châu bắn được nhiều mũi tên?", a: "Cao Lỗ", w: ["Nhan Hồi", "Triệu Đà", "An Dương Vương"] },
  { q: "Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào mùa xuân năm nào?", a: "Năm 40", w: ["Năm 938", "Năm 248", "Năm 542"] },
  { q: "Ai là người đã chỉ huy nghệ thuật đóng cọc gỗ, đại phá quân Nam Hán trên sông Bạch Đằng năm 938?", a: "Ngô Quyền", w: ["Lý Nam Đế", "Khúc Thừa Dụ", "Mai Thúc Loan"] },
  { q: "Người Trung Quốc cổ đại dùng để ghi chép trên mai rùa, xương thú gọi là gì?", a: "Chữ giáp cốt", w: ["Chữ hình nêm", "Chữ Phạn", "Hệ thống alphabet"] }
];

for (let c=1; c<=10; c++) {
    const cid = `hist_c${c}`;
    chapters.push({
        id: cid, title: `Lịch Sử 6: ${histTopics[c-1]}`, description: `Dòng chảy Lịch Sự cổ đại đến thế kỉ X`, requiredLevel: c, subjectId: 'history', isUnlocked: c === 1,
        lesson: LESS_HIST[c-1] || 'Sắp ra mắt...', content: 'Bạn đã khắc ghi những trận đánh hào hùng!'
    });
    const shuffled = [...histData].sort(() => 0.5 - Math.random());
    for(let q=0; q<10; q++) {
        const qD = shuffled[q % shuffled.length];
        allSubjectsQuestions.history.push(createQ(cid, qD.q, qD.a, qD.w[0], qD.w[1], qD.w[2], 'medium', 20));
    }
}

// ==========================================
// 4. ĐỊA LÍ 6
// ==========================================
const geoTopics = ["Kí Hiệu Bản Đồ", "Tọa Độ Địa Lí", "Trái Đất Quanh Mặt Trời", "Nội Lực & Ngoại Lực", "Động Đất - Núi Lửa", "Thành Phần Khí Quyển", "Nhiệt Độ Khí Hậu", "Thủy Quyển & Biển", "Thổ Nhưỡng Lớp Đất", "Sinh Vật & Dân Cư"];
const geoData = [
  { q: "Trên quả Địa Cầu, kinh tuyến gốc (đi qua đài thiên văn Greenwich - London) có tọa độ bao nhiêu độ?", a: "0 độ", w: ["90 độ", "180 độ", "360 độ"] },
  { q: "Để xác định vị trí của một vật trên bản đồ người ta dùng gì?", a: "Hệ tọa độ Địa Lí (Kinh độ, Vĩ độ)", w: ["Thước kẻ", "Màu sắc chỉ vị trí", "Kí hiệu đường nét"] },
  { q: "Trái Đất tự quay quanh trục của nó theo hướng nào?", a: "Từ Tây sang Đông", w: ["Từ Đông sang Tây", "Từ Bắc xuống Nam", "Từ Nam lên Bắc"] },
  { q: "Sự luân phiên ngày và đêm liên tục trên bề mặt Trái Đất là kết quả của hiện tượng gì?", a: "Trái Đất tự quay quanh trục", w: ["Trái Đất quay quanh Mặt Trời", "Do lực hấp dẫn của Mặt trăng", "Trục Trái Đất nghiêng 23,5 độ"] },
  { q: "Lớp vỏ của Trái Đất - nơi chúng ta sinh sống, dày khoảng bao nhiêu?", a: "Từ 5 km đến 70 km", w: ["Gần 3000 km", "Ngàn km", "Vài trăm trăm dặm"] },
  { q: "Hiện tượng macma trào dâng phun trào lên mặt đất được gọi là gì?", a: "Núi lửa", w: ["Động đất", "Sóng thần", "Sạt lở"] },
  { q: "Tỉ lệ của khí Nitrogen (Ni-tơ) chiếm khoảng bao nhiêu % trong không khí?", a: "78%", w: ["21%", "1%", "50%"] },
  { q: "Đới khí hậu nằm ở vùng trung tâm xích đạo (từ Chí tuyến Bắc đến Chí tuyến Nam) gọi là gì?", a: "Nhiệt đới (Đới nóng)", w: ["Ôn đới", "Hàn đới", "Cận nhiệt đới"] },
  { q: "Lượng nước khổng lồ nhất trên Trái Đất (chiếm hơn 97%) nằm ở khu vực nào?", a: "Biển và Đại dương", w: ["Nước ngầm", "Các con sông", "Băng ở Bắc và Nam cực"] },
  { q: "Tâm chấn của một trận động đất nằm ở vị trí nào?", a: "Ngay trên mặt đất (ngay phía trên chấn tiêu)", w: ["Sâu hàng ngàn km dưới lõi", "Trên khí quyển bị giáng bão", "Chỉ ở dọc bờ biển"] }
];

for (let c=1; c<=10; c++) {
    const cid = `geo_c${c}`;
    chapters.push({
        id: cid, title: `Địa Lí 6: ${geoTopics[c-1]}`, description: `Trái Đất, Các Hệ Tọa Độ & Khí Quyển`, requiredLevel: c, subjectId: 'geography', isUnlocked: c === 1,
        lesson: LESS_GEO[c-1] || 'Sắp ra mắt...', content: 'Bạn đã nắm vững khoa học thám hiểm!'
    });
    const shuffled = [...geoData].sort(() => 0.5 - Math.random());
    for(let q=0; q<10; q++) {
        const qD = shuffled[q % shuffled.length];
        allSubjectsQuestions.geography.push(createQ(cid, qD.q, qD.a, qD.w[0], qD.w[1], qD.w[2], 'medium', 20));
    }
}

// ==========================================
// 5. KHOA HỌC TỰ NHIÊN 6
// ==========================================
const khtnTopics = ["Mở Đầu KHTN", "Dụng Cụ Đo Lường", "Trạng Thái Vật Chất", "Oxygen & Không Khí", "Tế Bào Sự Sống", "Thế Giới Sinh Vật", "Lực & Biểu Diễn Lực", "Trọng Lực - Lực Ma Sát", "Năng Lượng Di Chuyển", "Hệ Mặt Trời"];
const khtnData = [
  { q: "Khoa học tự nhiên nghiên cứu gì?", a: "Các sự vật, hiện tượng tự nhiên", w: ["Hiện tượng xã hội con người", "Lịch sử của thế giới", "Ngôn ngữ giao tiếp"] },
  { q: "Để đo khối lượng của một quả táo, ta nên sử dụng vật dụng đo nào?", a: "Cân", w: ["Thước mét", "Nhiệt kế", "Kính hiển vi quang học"] },
  { q: "Chất khí không có hình dạng cố định và khối lượng xác định. Theo KHTN 6, nước đá viên nằm ở thể (trạng thái) nào?", a: "Thể rắn", w: ["Thể lỏng", "Thể khí", "Thể hỗn hợp"] },
  { q: "Sự bay hơi là quá trình chất chuyển từ?", a: "Thể lỏng sang thể khí", w: ["Thể rắn sang lỏng", "Thể khí sang thể lỏng", "Sự ngưng tụ của mây"] },
  { q: "Thành phần cốt lõi nào là ĐƠN VỊ cơ bản cấu tạo nên mọi cơ thể sống?", a: "Tế bào", w: ["Giọt nước", "Nguyên tử sắt", "Hệ tuần hoàn"] },
  { q: "Tế bào nhân thực (như tế bào động vật, thực vật) bao gồm 3 thành phần chính nào?", a: "Màng tế bào, Tế bào chất, Nhân tế bào", w: ["Rễ, Thân, Lá", "Lõi, Vỏ, Xương", "Tai, Mắt, Mũi"] },
  { q: "Khi dùng tay ép chặt một lò xo, lực của tay đã làm cho lò xo?", a: "Bị biến dạng", w: ["Thay đổi màu sắc", "Tăng khối lượng", "Thay đổi hướng di chuyển"] },
  { q: "Khi con nai nhảy lên không trung, lực nào sẽ kéo con nai rơi xuống đất?", a: "Trọng lực (Lực hút của Trái Đất)", w: ["Lực ma sát của không khí", "Lực điện từ", "Lực đàn hồi"] },
  { q: "Trong hệ thống đo lường quốc tế SI, đơn vị của Lực là gì?", a: "Niutơn (Kí hiệu N)", w: ["Kilôgam (kg)", "Jun (J)", "Oát (W)"] },
  { q: "Dụng cụ dùng để quan sát những tế bào sinh vật vô cùng nhỏ bé là gì?", a: "Kính hiển vi", w: ["Kính lúp", "Kính viễn vọng", "Kính thiên văn"] }
];

for (let c=1; c<=10; c++) {
    const cid = `phys_c${c}`; // Keep ID physics for internal DB mapping
    chapters.push({
        id: cid, title: `KHTN 6: ${khtnTopics[c-1]}`, description: `Khám phá Khoa Học Tự Nhiên (SGD Mới)`, requiredLevel: c, subjectId: 'physics', isUnlocked: c === 1,
        lesson: LESS_PHYS[c-1] || 'Sắp ra mắt...', content: 'Bạn đã thu thập mã gen khoa học thành công!'
    });
    const shuffled = [...khtnData].sort(() => 0.5 - Math.random());
    for(let q=0; q<10; q++) {
        const qD = shuffled[q % shuffled.length];
        allSubjectsQuestions.physics.push(createQ(cid, qD.q, qD.a, qD.w[0], qD.w[1], qD.w[2], 'medium', 20));
    }
}

// ==========================================
// 6. TIẾNG ANH 6
// ==========================================
const engTopics = ["My New School", "My House", "My Friends", "Our Neighborhood", "Natural Wonders", "Our Tet Holiday", "Television", "Sports & Games", "Cities of the World", "Future Houses"];
const engData = [
  { q: "Thì Hiện Tại Đơn: 'My father ________ up early every day.'", a: "gets", w: ["get", "getting", "is getting"] },
  { q: "Hiện Tại Tiếp Diễn: 'Listen! The bird ________ in the tree.'", a: "is singing", w: ["sings", "sing", "sang"] },
  { q: "Pronunciation: Which word has the underlined part pronounced differently: 'b_o_y', 'c_o_in', 'h_o_t'?", a: "h_o_t", w: ["b_o_y", "c_o_in", "t_o_y"] },
  { q: "Preposition of Pacle: 'The cat is sleeping ________ the sofa.'", a: "on", w: ["in", "at", "to"] },
  { q: "Comparative Adv/Adj: 'Mount Fansipan is the ________ mountain in Vietnam.'", a: "highest", w: ["high", "higher", "more high"] },
  { q: "Modal verbs: 'When you go to the library, you ________ shout.'", a: "mustn't (không được phép)", w: ["must", "can", "should"] },
  { q: "Vocabulary about Friends: 'My best friend is very ________. She always helps everyone.'", a: "kind", w: ["lazy", "bad", "selfish"] },
  { q: "Grammar with There is/There are: '________ any pictures on the wall?'", a: "Are there", w: ["Is there", "Do there", "Does there"] },
  { q: "Vocabulary about Tet: 'We usually receive ________ from our parents at Tet.'", a: "lucky money", w: ["cakes", "books", "bad luck"] },
  { q: "Tense Combination: 'He usually ________ football, but today he ________ badminton.'", a: "plays / is playing", w: ["play / play", "is playing / plays", "played / has played"] }
];

for (let c=1; c<=10; c++) {
    const cid = `eng_c${c}`;
    chapters.push({
        id: cid, title: `Tiếng Anh 6: ${engTopics[c-1]}`, description: `Khám phá ngôn ngữ cùng Global Success 6`, requiredLevel: c, subjectId: 'english', isUnlocked: c === 1,
        lesson: LESS_ENG[c-1] || 'Sắp ra mắt...', content: 'Excellent Job! Grammar Mastery Unlocked!'
    });
    const shuffled = [...engData].sort(() => 0.5 - Math.random());
    for(let q=0; q<10; q++) {
        const qD = shuffled[q % shuffled.length];
        allSubjectsQuestions.english.push(createQ(cid, qD.q, qD.a, qD.w[0], qD.w[1], qD.w[2], 'easy', 15));
    }
}

// Write the updated data aggressively to constants.ts
const targetFile = path.join(process.cwd(), 'src/constants.ts');
let content = fs.readFileSync(targetFile, 'utf8');

// Generate entire constants.ts file to ensure it's not corrupted
let finalTs = `import { SubjectId, Item, Question, Chapter, Monster } from './types';

export const INITIAL_XP_FOR_LEVEL = 100;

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
    health: 50,
    maxHealth: 50,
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
    health: 80,
    maxHealth: 80,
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
    health: 300,
    maxHealth: 300,
    attack: 45,
    defense: 20,
    rewardPoints: 100,
    rewardXp: 500,
    icon: 'Flame',
    description: 'Kẻ thù lớn nhất của sự hiểu biết.',
  },
];

export const CHAPTERS: Chapter[] = ${JSON.stringify(chapters, null, 2)};

export const QUESTIONS: Record<SubjectId, Question[]> = {
`;

for (const [subj, ds] of Object.entries(allSubjectsQuestions)) {
    finalTs += `  "${subj}": ${JSON.stringify(ds, null, 2)},\n`;
}
finalTs += '};\n';

fs.writeFileSync(targetFile, finalTs);
console.log('Successfully injected highly accurate Grade 6 (Lớp 6) textbook curriculum into constants.ts!');