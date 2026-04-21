const fs = require('fs');

const constantsPath = './src/constants.ts';
let text = fs.readFileSync(constantsPath, 'utf8');

const ch1_lesson = `Tập hợp là một nhóm các đối tượng (phần tử) có chung một đặc điểm. 
Ví dụ: Tập hợp đồ dùng học tập của bạn gồm: bút, thước, tẩy.

Trong toán học, chúng ta có các tập hợp số quan trọng:
• Tập hợp số tự nhiên (ký hiệu là N): { 0; 1; 2; 3; 4; 5; ... }
• Tập hợp số tự nhiên khác 0 (N*): { 1; 2; 3; 4; 5; ... }

Hệ thập phân là hệ thống ghi số sử dụng 10 chữ số từ 0 đến 9.`;

const ch2_lesson = `Mét (m) đo độ dài, Kilôgam (kg) đo khối lượng. Chính xác trong phép đo là nền tảng của mọi thí nghiệm vật lý. Đo đạc chính xác giúp ta khám phá thế giới xung quanh một cách khách quan.`;

const ch3_lesson = `Tế bào là cấu trúc cơ bản cấu tạo nên mọi sinh vật sống. Cơ thể chúng ta được cấu tạo từ hàng tỷ tế bào, mỗi tế bào thực hiện một chức năng riêng biệt.`;

text = text.replace("lesson: 'Số tự nhiên là các số 0, 1, 2, ... dùng để đếm. Tập hợp N* không chứa số 0. Chúng ta dùng hệ thập phân (cơ số 10) để ghi số.',", `lesson: \`${ch1_lesson}\`,`);
text = text.replace("lesson: 'Mét (m) đo độ dài, Kilôgam (kg) đo khối lượng. Chính xác trong phép đo là nền tảng của mọi thí nghiệm vật lý.',", `lesson: \`${ch2_lesson}\`,`);
text = text.replace("lesson: 'Tế bào là đơn vị sống cơ bản. Mọi sinh vật đều được tạo thành từ tế bào. Hiểu về tế bào là hiểu về chính mình.',", `lesson: \`${ch3_lesson}\`,`);

fs.writeFileSync(constantsPath, text);
console.log('Expanded lessons in constants.ts');
