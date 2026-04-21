const fs = require('fs');

const constantsPath = './src/constants.ts';
let text = fs.readFileSync(constantsPath, 'utf8');

const newQuestions = `export const QUESTIONS: Record<SubjectId, Question[]> = {
  math: [
    {
      id: 'm1_1', chapterId: 'ch1',
      text: 'Viết tập hợp A các số tự nhiên lớn hơn 3 và nhỏ hơn hoặc bằng 7.',
      options: ['A = {3; 4; 5; 6; 7}', 'A = {4; 5; 6; 7}', 'A = {3; 4; 5; 6}', 'A = {4; 5; 6}'],
      correctAnswer: 1,
      explanation: 'Tập hợp các số tự nhiên lớn hơn 3 bắt đầu từ 4, và nhỏ hơn hoặc bằng 7 tính cả số 7.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'm1_2', chapterId: 'ch1',
      text: 'Kết quả của phép tính 5^2 * 5^3 là?',
      options: ['5^5', '5^6', '25^5', '25^6'],
      correctAnswer: 0,
      explanation: 'Khi nhân hai lũy thừa cùng cơ số, ta giữ nguyên cơ số và cộng các số mũ: 2+3=5.',
      difficulty: 'medium',
      rewardXp: 30,
    },
    {
      id: 'm1_3', chapterId: 'ch1',
      text: 'Tập hợp nào sau đây là tập hợp N* (số tự nhiên khác 0)?',
      options: ['{0; 1; 2;...}', '{1; 2; 3;...}', '{-1; 0; 1;...}', '{2; 4; 6;...}'],
      correctAnswer: 1,
      explanation: 'Tập hợp N* bắt đầu từ số 1 trở đi, không bao gồm số 0.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'm1_4', chapterId: 'ch1',
      text: 'Cho x thỏa mãn 20 - x = 8. Giá trị của x là?',
      options: ['x = 28', 'x = -12', 'x = 12', 'x = 8'],
      correctAnswer: 2,
      explanation: 'x = 20 - 8 = 12.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'm1_5', chapterId: 'ch1',
      text: 'Số nào sau đây chia hết cho cả 2, 3 và 5?',
      options: ['120', '125', '130', '135'],
      correctAnswer: 0,
      explanation: 'Số tận cùng là 0 (chia hết cho 2 và 5) và có tổng các chữ số 1+2+0=3 chia hết cho 3.',
      difficulty: 'medium',
      rewardXp: 30,
    },
    {
      id: 'm1_6', chapterId: 'ch1',
      text: 'Giá trị của chữ số 5 trong số 354 210 là?',
      options: ['500', '5 000', '50 000', '500 000'],
      correctAnswer: 2,
      explanation: 'Chữ số 5 đứng ở hàng chục nghìn, nên có giá trị là 50 000.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'm1_7', chapterId: 'ch1',
      text: 'Trong các số sau, số nào là số nguyên tố?',
      options: ['15', '17', '21', '27'],
      correctAnswer: 1,
      explanation: 'Số nguyên tố là số chỉ chia hết cho 1 và chính nó. 17 là số nguyên tố.',
      difficulty: 'medium',
      rewardXp: 30,
    },
    {
      id: 'm1_8', chapterId: 'ch1',
      text: 'UCLN (Ước chung lớn nhất) của 12 và 18 là?',
      options: ['4', '6', '36', '12'],
      correctAnswer: 1,
      explanation: 'Ước của 12: 1, 2, 3, 4, 6, 12. Ước của 18: 1, 2, 3, 6, 9, 18. Ước chung lớn nhất là 6.',
      difficulty: 'hard',
      rewardXp: 40,
    },
    {
      id: 'm7_1', chapterId: 'ch7',
      text: 'Số thập phân 0,25 viết dưới dạng phân số tối giản là?',
      options: ['1/4', '1/2', '2/5', '1/5'],
      correctAnswer: 0,
      explanation: '0,25 = 25/100 = 1/4.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'm8_1', chapterId: 'ch8',
      text: 'Hai đường thẳng có duy nhất một điểm chung được gọi là?',
      options: ['Song song', 'Trùng nhau', 'Cắt nhau', 'Vuông góc'],
      correctAnswer: 2,
      explanation: 'Theo định nghĩa, hai đường thẳng cắt nhau nếu chúng có duy nhất một điểm chung.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'm15_1', chapterId: 'ch15',
      text: 'Số đối của -5 là?',
      options: ['-5', '5', '0', '1/5'],
      correctAnswer: 1,
      explanation: 'Số đối của một số nguyên a là -a. Số đối của -5 là -(-5) = 5.',
      difficulty: 'easy',
      rewardXp: 20,
    },
  ],
  physics: [
    {
      id: 'p1_1', chapterId: 'ch2',
      text: 'Đơn vị đo độ dài chính thức của nước ta là?',
      options: ['Centimet (cm)', 'Met (m)', 'Kilomet (km)', 'Milimet (mm)'],
      correctAnswer: 1,
      explanation: 'Theo hệ đo lường quốc tế (SI) và quy định Việt Nam, mét (m) là đơn vị đo độ dài cơ bản.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'p15_1', chapterId: 'ch16',
      text: 'Năng lượng nào sau đây là năng lượng tái tạo?',
      options: ['Than đá', 'Dầu mỏ', 'Gió', 'Khí đốt'],
      correctAnswer: 2,
      explanation: 'Năng lượng gió có thể tự phục hồi, không bị cạn kiệt nên gọi là năng lượng tái tạo.',
      difficulty: 'medium',
      rewardXp: 30,
    },
  ],
  chemistry: [
    {
      id: 'c1_1', chapterId: 'ch5',
      text: 'Sự nóng chảy là quá trình chuyển từ thể nào sang thể nào?',
      options: ['Lỏng sang rắn', 'Rắn sang lỏng', 'Lỏng sang khí', 'Khí sang lỏng'],
      correctAnswer: 1,
      explanation: 'Nóng chảy là sự chuyển thể từ thể rắn sang thể lỏng của một chất.',
      difficulty: 'easy',
      rewardXp: 20,
    },
  ],
  literature: [
    {
      id: 'l1_1', chapterId: 'ch6',
      text: 'Chi tiết nào sau đây cho thấy Thánh Gióng là một vị thần?',
      options: ['Ăn rất nhiều cơm', 'Lớn nhanh như thổi', 'Cưỡi ngựa sắt phun lửa', 'Tất cả đều đúng'],
      correctAnswer: 3,
      explanation: 'Tất cả các chi tiết kỳ ảo trên đều làm nên vẻ đẹp thần thánh của dũng sĩ Thánh Gióng.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'l15_1', chapterId: 'ch17',
      text: 'Dòng nào sau đây nêu đúng đặc điểm của thơ lục bát?',
      options: ['Câu 6 chữ và 7 chữ', 'Câu 6 chữ và 8 chữ', 'Toàn câu 6 chữ', 'Toàn câu 8 chữ'],
      correctAnswer: 1,
      explanation: 'Thơ lục bát gồm các cặp câu: một câu 6 tiếng (lục) và một câu 8 tiếng (bát) xen kẽ.',
      difficulty: 'easy',
      rewardXp: 20,
    },
  ],
  english: [
    {
      id: 'e1_1', chapterId: 'ch1',
      text: 'I ___ a student at Knowledge Academy.',
      options: ['am', 'is', 'are', 'be'],
      correctAnswer: 0,
      explanation: 'Với chủ ngữ là "I", ta dùng động từ to-be là "am".',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'e15_1', chapterId: 'ch15',
      text: 'What do you like doing in your free time?',
      options: ['I am 10 years old', 'I like reading books', 'I play football at school', "No, I don\\'t"],
      correctAnswer: 1,
      explanation: 'Câu hỏi về sở thích nên trả lời về hoạt động yêu thích.',
      difficulty: 'easy',
      rewardXp: 20,
    },
  ],
  chinese: [
    {
      id: 'zh1_1', chapterId: 'ch4',
      text: 'Cách chào "Xin chào" trong tiếng Trung là gì?',
      options: ['再见 (Zàijiàn)', '你好 (Nǐ hǎo)', '谢谢 (Xièxiè)', '对不起 (Duìbùqǐ)'],
      correctAnswer: 1,
      explanation: '"你好" (Nǐ hǎo) có nghĩa là "Xin chào".',
      difficulty: 'easy',
      rewardXp: 20,
    },
  ],
  biology: [
    {
      id: 'b1_1', chapterId: 'ch3',
      text: 'Đơn vị cấu tạo nên cơ thể sinh vật là gì?',
      options: ['Mô', 'Cơ quan', 'Tế bào', 'Hệ cơ quan'],
      correctAnswer: 2,
      explanation: 'Tế bào là đơn vị cơ bản cấu tạo nên mọi sinh vật sống.',
      difficulty: 'easy',
      rewardXp: 20,
    },
  ],
  history: [
    {
      id: 'h1_1', chapterId: 'ch10',
      text: 'Lịch sử giúp chúng ta hiểu về điều gì?',
      options: ['Tương lai', 'Quá khứ', 'Địa điểm', 'Thời tiết'],
      correctAnswer: 1,
      explanation: 'Lịch sử là những gì đã xảy ra trong quá khứ của xã hội loài người.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'h1_2', chapterId: 'ch10',
      text: 'Người xưa dùng cách nào để tính thời gian?',
      options: ['Đồng hồ điện tử', 'Lịch', 'Điện thoại', 'Máy tính'],
      correctAnswer: 1,
      explanation: 'Người xưa quan sát các quy luật tự nhiên (Mặt Trăng, Mặt Trời) để làm ra lịch.',
      difficulty: 'easy',
      rewardXp: 20,
    }
  ],
  geography: [
    {
      id: 'g1_1', chapterId: 'ch11',
      text: 'Để xác định vị trí của một điểm trên bản đồ, người ta dùng gì?',
      options: ['Tên điểm', 'Tọa độ địa lí', 'Màu sắc', 'Ký hiệu'],
      correctAnswer: 1,
      explanation: 'Tọa độ địa lí (kinh độ và vĩ độ) giúp xác định vị trí chính xác của một điểm.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'g1_2', chapterId: 'ch11',
      text: 'Trái Đất có hình dạng gì?',
      options: ['Hình vuông', 'Hình tròn phẳng', 'Hình cầu', 'Hình tam giác'],
      correctAnswer: 2,
      explanation: 'Trái Đất có hình cầu hơi dẹt ở hai cực.',
      difficulty: 'easy',
      rewardXp: 20,
    }
  ],
  civics: [
    {
      id: 'civ1_1', chapterId: 'ch12',
      text: 'Lòng nhân ái là gì?',
      options: ['Sự giàu có', 'Yêu thương con người', 'Thông minh', 'Dũng cảm'],
      correctAnswer: 1,
      explanation: 'Lòng nhân ái là biết yêu thương, chia sẻ và giúp đỡ người khác.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'civ1_2', chapterId: 'ch12',
      text: 'Hành động nào sau đây thể hiện sự tôn trọng người khác?',
      options: ['Ngắt lời khi người khác nói', 'Lắng nghe khi được góp ý', 'Chế giễu bạn bè', 'Nói xấu sau lưng'],
      correctAnswer: 1,
      explanation: 'Lắng nghe là biểu hiện cơ bản của sự tôn trọng sự khác biệt và ý kiến của người khác.',
      difficulty: 'easy',
      rewardXp: 20,
    }
  ],
  informatics: [
    {
      id: 'inf1_1', chapterId: 'ch13',
      text: 'Máy tính là công cụ để?',
      options: ['Lưu trữ thông tin', 'Xử lý thông tin', 'Truyền thông tin', 'Tất cả đều đúng'],
      correctAnswer: 3,
      explanation: 'Máy tính thực hiện tất cả các thao tác trên với dữ liệu và thông tin.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'inf1_2', chapterId: 'ch13',
      text: 'Thiết bị nào sau đây là thiết bị vào của máy tính?',
      options: ['Màn hình', 'Loa', 'Bàn phím', 'Máy in'],
      correctAnswer: 2,
      explanation: 'Bàn phím dùng để nhập dữ liệu vào máy tính nên là thiết bị vào.',
      difficulty: 'easy',
      rewardXp: 20,
    }
  ],
  technology: [
    {
      id: 'tech1_1', chapterId: 'ch14',
      text: 'Trong gia đình, đèn điện là thiết bị dùng để?',
      options: ['Nấu ăn', 'Chiếu sáng', 'Giải trí', 'Giặt đồ'],
      correctAnswer: 1,
      explanation: 'Đèn điện là thiết bị công nghệ dùng để chiếu sáng trong gia đình.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'tech1_2', chapterId: 'ch14',
      text: 'Thiết bị nào giúp bảo quản thực phẩm lâu hơn?',
      options: ['Tủ lạnh', 'Lò vi sóng', 'Bếp ga', 'Máy xay sinh tố'],
      correctAnswer: 0,
      explanation: 'Tủ lạnh giữ nhiệt độ thấp để làm chậm sự phát triển của vi khuẩn.',
      difficulty: 'easy',
      rewardXp: 20,
    }
  ],
  music: [
    {
      id: 'mu1_1', chapterId: 'ch21',
      text: 'Nốt nhạc nào sau đây nằm ở dòng thứ nhất của khuông nhạc?',
      options: ['Đô', 'Rê', 'Mi', 'Pha'],
      correctAnswer: 2,
      explanation: 'Trong khuông nhạc khóa Sol, nốt Mi nằm ở dòng kẻ thứ nhất.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'mu1_2', chapterId: 'ch21',
      text: 'Bài hát "Tiến quân ca" do ai sáng tác?',
      options: ['Phạm Tuyên', 'Văn Cao', 'Trịnh Công Sơn', 'Hoàng Vân'],
      correctAnswer: 1,
      explanation: '"Tiến quân ca" là Quốc ca Việt Nam, do nhạc sĩ Văn Cao sáng tác.',
      difficulty: 'easy',
      rewardXp: 20,
    }
  ],
  art: [
    {
      id: 'art1_1', chapterId: 'ch22',
      text: 'Màu nào sau đây là màu cơ bản?',
      options: ['Cam', 'Tím', 'Vàng', 'Xanh lá'],
      correctAnswer: 2,
      explanation: 'Ba màu cơ bản (màu gốc) là Đỏ, Vàng và Lam.',
      difficulty: 'easy',
      rewardXp: 20,
    },
    {
      id: 'art1_2', chapterId: 'ch22',
      text: 'Đâu là một loại hình nghệ thuật dân gian Việt Nam?',
      options: ['Sơn mài', 'Tranh Đông Hồ', 'Điêu khắc Hy Lạp', 'Hội họa Phục hưng'],
      correctAnswer: 1,
      explanation: 'Tranh Đông Hồ là dòng tranh dân gian truyền thống nổi tiếng của Việt Nam.',
      difficulty: 'easy',
      rewardXp: 20,
    }
  ],
};`

const startIdx = text.indexOf('export const QUESTIONS: Record<SubjectId, Question[]> = {');
const endIdx = text.indexOf('export const MONSTERS: Monster[] = [');

if (startIdx !== -1 && endIdx !== -1) {
  text = text.substring(0, startIdx) + newQuestions + '\n\n' + text.substring(endIdx);
  fs.writeFileSync(constantsPath, text);
  console.log('Successfully updated QUESTIONS');
} else {
  console.log('Could not find start or end index');
}
