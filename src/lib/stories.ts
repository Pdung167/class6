import { SubjectId } from '../types';

export interface StoryFragment {
  chapterIndex: number;
  content: string;
}

export interface SubjectStory {
  subjectId: SubjectId;
  title: string;
  intro: string;
  fragments: StoryFragment[];
  ending: string;
}

export const SUBJECT_STORIES: Partial<Record<SubjectId, SubjectStory>> = {
  math: {
    subjectId: 'math',
    title: 'Kỷ Nguyên Số: Điểm Khởi Nguyên',
    intro: `### 🌌 **Lời Ngỏ Từ Không Gian Đa Chiều**\n\nTrong một ngày bầu trời rực màu tím lịm, những định luật vật lý bắt đầu méo mó. Trọng lực đứt gãy, kiến trúc vỡ vụn.\n\n### 🧙‍♂️ **Giáo Sư Pythagoras (hiện ra từ hư không):**\n"Trật tự của thế giới đang sụp đổ! Hỡi người mang dòng máu Kiến Thiết, Kẻ Phản Nghịch đã lấy cắp các 'Đại Phương Trình' cốt lõi của vũ trụ."\n\n### 👤 **Bạn (Học trò):**\n"Đại Phương Trình? Tại sao nó lại quan trọng đến vậy? Khắp nơi toàn là con số nhàm chán!"\n\n### 🧙‍♂️ **Giáo Sư Pythagoras:**\n"Nhàm chán ư? Khờ khạo! Con nghĩ máy chủ Google hoạt động bằng gì? Cầu treo Golden Gate vững chắc nhờ đâu? AI và Blockchain – tất thảy tương lai của nhân loại đều được xây đắp từ TOÁN LÝ THUYẾT! Toán học không chỉ là thứ trên giấy, nó là **Bộ Mã Nguồn (Source Code)** của cả Trái Đất. Kẻ Phản Nghịch muốn xóa sổ nguồn mạch này để đưa tất cả về thời kỳ Đồ Đá. Cầm lấy Thanh Gươm Logic này, hãy đi thu hồi Hệ Tiên Đề!"`,
    fragments: [],
    ending: 'Với toàn bộ tri thức phục hồi, Mạng Lưới Toán Học Toàn Cầu khởi động lại. Bạn nay là Đại Tân Kiến Thiết - một Kỹ Sư Toán Học thao túng dữ liệu!'
  },
  literature: {
    subjectId: 'literature',
    title: 'Hồn Chữ: Vũ Điệu Của Lửa',
    intro: `### 📜 **Vương Quốc Băng Giá Lặng Câm**\n\nNhững cuốn sách bất ngờ bốc cháy, biến thành tàn tro không chữ. Con người ra đường không còn lời chào, ánh mắt lạnh lẽo, cõi đời vô cảm.\n\n### 🌸 **Thiên Thần Truyện Kiều (Giáng xuống):**\n"Hỡi hiệp sĩ, thế tử Quỷ Sứ đã phong ấn 'Vương Quốc Văn Hiến'. Hắn muốn phá nát cảm xúc của loài người."\n\n### 👤 **Bạn:**\n"Con người bây giờ chỉ cần Tiền và Công nghệ, cần gì dăm ba bài văn mẫu?"\n\n### 📜 **Thi Nhân Nguyễn Trãi (Sải bước tới):**\n"Lầm to! Cậu nghĩ các nhà lãnh đạo tập đoàn, các chính trị gia kiệt xuất dùng vũ lực để thu phục lòng người sao? Không! Họ dùng **Ngôn Từ và Sự Thấu Cảm**. Văn học rèn cho cậu Trí Tuệ Cảm Xúc (EQ). Cậu không thể bán một mớ sắt vụn thành một chiếc xe sang nếu không biết 'Kể Một Câu Chuyện' (Storytelling). Bọn Quỷ Sứ muốn cắt đứt ngôn tình, triệt hạ sự thấu hiểu (Empathy) để con người tự xâu xé lẫn nhau! Hãy dùng ngòi bút làm đòn bẩy xoay chuyển vũ trụ!"`,
    fragments: [],
    ending: 'Ngòi bút của bạn đã thức tỉnh hàng tỷ con tim. Bạn nay là Bậc Thầy Cảm Xúc, có khả năng điều binh khiển tướng bằng Sức Mạnh Ngôn Từ!'
  },
  history: {
    subjectId: 'history',
    title: 'Vòng Lặp Thời Gian: Phán Xét Quá Khứ',
    intro: `### ⏳ **Chớp Nhoáng Xuyên Thế Kỷ**\n\nMọi đồng hồ trên thế giới bắt đầu quay ngược. Lũ trẻ con quên mất tên tổ tiên, các di tích tự động sụp đổ để nhường chỗ cho bãi hư vô.\n\n### 🦅 **Hoàng Đế Quang Trung (Tay cưỡi ngựa sắt, mắt sáng như sao):**\n"Lũ giặc Đánh Mất Ký Ức đang định xóa sổ tên của chúng ta khỏi bản đồ Thời Gian! Lịch sử của một dân tộc biến mất, đồng nghĩa dân tộc đó sẽ bị diệt vong!"\n\n### 👤 **Bạn:**\n"Nhưng nhớ năm nào tháng nào thì có ích gì cho con ở thế kỷ hiện đại?"\n\n### ⚔️ **Đại Tướng Võ Nguyên Giáp (Từ chiếc JEEP bước xuống):**\n"Ta không bắt cháu nhớ con số! Lịch sử là **Khoa Học Về Sai Lầm Và Thành Công**. Mọi cuộc biểu tình kinh tế, mọi đợt khủng hoảng tài chính đều tuân theo quy luật của quá khứ. Học Lịch sử là học **Tư Duy Vĩ Mô (Macro Thinking)**! Chỉ người thấu hiểu quá khứ mới có thể làm Chủ Tịch Tập Đoàn hay Nhà Định Hướng Tương Lai. Cầm lấy Bản Đồ Thời Gian này và khôi phục dòng chảy Mạch Thống!"`,
    fragments: [],
    ending: 'Bạn đã chiến thắng lũ giặc Ký Ức, bảo toàn dòng máu tự hào kiêu hãnh của lịch sử. Tương lai giờ nằm vững vàng trong tay bạn!'  
  },
  geography: {
    subjectId: 'geography',
    title: 'Bản Đồ Sinh Mệnh: Tiếng Gọi Trái Đất',
    intro: `### 🌋 **Mặt Đất Rung Chuyển**\n\nThiên nhiên nổi giận. Cực băng tan vỡ trong chớp mắt, lục địa trôi dạt đâm vào nhau. Mạng lưới Logistics toàn cầu tê liệt hoàn toàn.\n\n### 🌍 **Nhà Thám Hiểm Columbus:**\n"Dòng Hải Lưu đã bị quỷ Địa Chấn nguyền rủa! Nếu không mở lại Mắt Thần Không Gian, tàu thuyền sẽ chìm vào vực thẳm."\n\n### 👤 **Bạn:**\n"Bây giờ đã có Google Maps và GPS, học Địa Lý để làm gì nữa chứ?"\n\n### 🌿 **Mẹ Thiên Nhiên (Giọng nói vang vọng từ đại ngàn):**\n"Hỡi sinh linh nhỏ bé, Địa Lý không chỉ là xác định phương hướng! Nó là **Nghệ thuật Sống Còn và Quy Hoạch**. Muốn xây dựng Đế Chế Công Ty Đa Quốc Gia, con phải hiểu chuỗi cung ứng, tài nguyên, và cấu tạo kinh tế vùng miền. Đới khí hậu thay đổi sẽ khiến vụ mùa tiền tỷ thất thu. Không có kiến thức Địa Lý, con chỉ là kẻ mộng du giữa thế giới rộng lớn! Hãy cứu lấy Long Mạch!"`,
    fragments: [],
    ending: 'Bản đồ Trái Đất sáng rực lên. Bạn thành công định vị và cân bằng dòng vật chất của nhân loại. Bạn là Thống Lĩnh Trái Đất!'
  },
  physics: {
    subjectId: 'physics',
    title: 'Lực Và Phản Lực: Trật Tự Thiên Hà',
    intro: `### ⚡ **Hiện Tượng Bóp Méo Không Gian**\n\nMọi thứ đột nhiên mất trọng lượng trôi lơ lửng, điện năng biến mất vĩnh viễn trên toàn thế giới. Nhân loại chìm trong tăm tối.\n\n### 🔭 **Nhà Khoa Học Albert Einstein (Rít tẩu thuốc):**\n"Trời đất quỷ thần ơi! Phương trình E=mc² của ta đang dần rã ra! Thực thể Hỗn Mang đang bòn rút Động Năng của Trái Đất!"\n\n### 👤 **Bạn:**\n"Lý thuyết Vật lý toàn là ma sát với mặt phẳng nghiêng, con chỉ muốn làm lập trình hoặc thương nhân, Vật lý giúp ích gì cho con?"\n\n### ⚡ **Ngài Nikola Tesla (Hai tai phóng điện):**\n"Phát ngôn ngông cuồng! Từ cáp quang Internet dưới đáy biển, đến con chip silicon siêu nhỏ trong điện thoại của cậu, tất cả đều là thành tựu vĩ đại của Vật Lý Điện Từ và Cơ Lượng Tử! Nếu không có Vật Lý, chúng ta sẽ mãi là lũ khỉ nhặt trái cây! Khoác bộ giáp Cốt Vật Lý này vào, nạp đầy Động Năng và lấy lại ánh sáng cho Địa cầu!"`,
    fragments: [],
    ending: 'Dòng điện hồi sinh. Vạn vật rơi trở lại quỹ đạo. Bạn trở thành Nhà Điều Phối Vũ Trụ tối cao!'
  },
  english: {
    subjectId: 'english',
    title: 'Tháp Babel Cuối Cùng: Ngôn Ngữ Liên Kết',
    intro: `### 🌐 **Cơn Rung Chấn Giao Tiếp**\n\nTháp Babel Giao Tiếp Tương Lai bị nguyền rủa, nhân loại đột ngột không thể hiểu nhau nói gì. Các hợp đồng quốc tế xé bỏ, AI phản loạn vì không hiểu câu lệnh tiếng Anh.\n\n### 🗣️ **Người Gác Đền Phương Tây:**\n"Thế giới đang sụp đổ thành những hòn đảo cô lập! Mã nguồn tiếng Anh trên toàn cõi Cyber đã bị hack mất các chữ cái gốc."\n\n### 👤 **Bạn:**\n"Nhưng AI dịch thuật mạnh lắm rồi, con học ngoại ngữ làm gì cho tốn sức?"\n\n### 💻 **Trí Tuệ Nhân Tạo Tối Cao (Hiện hình Hologram):**\n"Nhân loại ngu ngốc! Dịch thuật AI chỉ truyền đạt Bề Mặt. Tiếng Anh là cầu nối của **Tư Duy Toàn Cầu**. Người làm chủ tiếng Anh không chỉ nói ngôn ngữ, mà dùng nó để truy cập vào kho báu học thuật của 90% nhân loại, kết nối bạn bè thập phương và phá vỡ rào cản quốc tế, tự xây dựng những AI như tôi đây! Nếu không biết Tiếng Anh, sinh mệnh của bạn sẽ vĩnh viễn bị ràng buộc bởi sự phiên dịch chậm chạp của người khác! Khởi hành đi, Dịch Giả Huyền Thoại!"`,
    fragments: [],
    ending: 'Hệ thống ngôn ngữ khôi phục mạnh mẽ. Mọi rào cản quốc gia bị gỡ bỏ, bạn trở thành Công Dân Toàn Cầu!'
  }
};

// Selection of generic RPG elements for subjects not fully implemented yet
export const getGenericStory = (subjectId: SubjectId, name: string): SubjectStory => ({
  subjectId,
  title: `Biên Niên Sử ${name}: Đỉnh Cao Trí Tuệ`,
  intro: `### ✨ **Lời Mời Gọi Tuyệt Mật**\n\nBạn là người được chọn! Vương quốc ${name} đang nắm giữ một mảnh ghép lượng tử quan trọng để giúp nhân loại đột phá khỏi thảm họa diệt chủng 100 năm tới.\n\n### 🧙‍♂️ **Hội Trưởng Tri Thức:**\n"Dẫu cậu nghĩ môn ${name} này xa rời thực tế, nhưng nó là rễ cây sâu dưới lòng đất giúp cái cây Khoa Học Kỹ Thuật đơm hoa trái kết.\n\nKhông có học thuyết cơ bản, sẽ không có các Thung Lũng Silicon, không có kỷ nguyên số hóa! Hãy vượt qua thử thách này để mở khóa 100% tiềm năng bộ não của chính cậu!"`,
  fragments: [],
  ending: `Bạn đã thức tỉnh 100% linh lực. Mọi câu trả lời của môn ${name} giờ đều ở trong bản đồ gien của bạn. Hãy đi cứu thế giới!`
});

export const getStoryForSubject = (subjectId: SubjectId, name: string): SubjectStory => {
  return SUBJECT_STORIES[subjectId] || getGenericStory(subjectId, name);
};
