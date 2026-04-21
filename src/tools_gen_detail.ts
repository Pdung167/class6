import * as fs from 'fs';
import * as path from 'path';

const constantsFile = path.resolve(process.cwd(), 'src/constants.ts');
let cur = fs.readFileSync(constantsFile, 'utf8');

// Helper to generate explanation
function getDetailedExplanation(qText: string, ans: string): string {
    if (qText.includes('+')) return `Để giải phép tính ${qText.split('=?')[0]}, ta thực hiện cộng hai số này lại, kết quả là ${ans}.`;
    if (qText.includes('-')) return `Để tìm hiệu của phép tính ${qText.split('=?')[0]}, lấy số lớn trừ đi số bé, kết quả là ${ans}.`;
    if (qText.includes('x')) return `Phép nhân ${qText.split('=?')[0]} thực chất là cộng liên tiếp, hoặc sử dụng bảng nhân, kết quả là ${ans}.`;
    if (qText.includes(':')) return `Phép chia ${qText.split('=?')[0]} là tìm xem số thứ nhất gấp mấy lần số thứ hai, kết quả là ${ans}.`;
    if (qText.includes('^')) return `Lũy thừa là phép nhân số đó với chính nó nhiều lần, với ${qText.split('=?')[0]}, ta được ${ans}.`;
    return `Đáp án chính xác là ${ans}, hãy xem lại các bước giải nhé!`;
}

// Very simple regex-based patch for all math questions in constants.ts
const mathQuestionsRegex = /math: \[\s*([\s\S]*?)\s*\],\n  physics:/;
const qMatch = cur.match(mathQuestionsRegex);

if (qMatch) {
    let qContent = qMatch[1];
    
    // This is risky because of the structure, but let's try a simpler approach by just replacing the whole block with the same objects but updated explanation
    // Actually, it's safer to not mess with the JSON structure via regex directly if I can avoid it.
    // The previous generation script had the data in an array. Let's just create a quick patcher.
}
console.log('Patching explanations...');
