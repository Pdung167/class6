import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export async function getHint(question: string, options: string[], subject: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Bạn là linh hồn của Thư viện Tri thức. Một học sinh lớp 6 đang gặp khó khăn với câu hỏi này trong môn ${subject}:
      "${question}"
      Các lựa chọn là: ${options.join(', ')}.
      
      Hãy đưa ra lời giải chi tiết từng bước (step-by-step) theo phong cách hướng dẫn học tập (đơn giản, dễ hiểu), kết hợp với yếu tố cốt truyện RPG. 
      Hãy phân tích lý do tại sao các lựa chọn khác có thể sai và hướng dẫn cách tư duy để tìm ra đáp án đúng.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching hint:", error);
    return "Linh hồn thư viện đang ngủ say... Bạn phải tự mình vượt qua thử thách này.";
  }
}

export async function getLessonExplanation(lessonTitle: string, lessonContent: string, subject: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Bạn là linh hồn của Thư viện Tri thức. Một học sinh lớp 6 đang đọc bài giảng về "${lessonTitle}" trong môn ${subject}.
      
      Nội dung bài giảng:
      "${lessonContent}"
      
      Hãy giải thích rõ hơn về nội dung này. Đặc biệt là giải thích các thuật ngữ khó, đưa ra ví dụ thực tế trong cuộc sống lớp 6, và giải thích tại sao kiến thức này lại quan trọng cho tương lai của các em. 
      Phong cách: Thân thiện, truyền cảm hứng, như một vị hiền triết hướng dẫn học trò.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching lesson explanation:", error);
    return "Linh hồn thư viện đang bận rộn sắp xếp sách... Hãy thử lại sau nhé!";
  }
}
