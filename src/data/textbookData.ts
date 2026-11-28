import type { Lesson, Topic } from '../types/learning';

export const BUILTIN_PDF_PATH =
  '/assets/aistudio/SGK_Gi_o_d_c_Kinh_t__v__Ph_p_lu_t_10-mau__1__7d1d1def.pdf';

export const TOPICS: Topic[] = [
  {
    id: 'cd-1',
    number: 1,
    title: 'Chủ đề 1: Nền kinh tế và các chủ thể của nền kinh tế',
    part: 'Phần một: Giáo dục Kinh tế',
  },
  {
    id: 'cd-2',
    number: 2,
    title: 'Chủ đề 2: Thị trường và cơ chế thị trường',
    part: 'Phần một: Giáo dục Kinh tế',
  },
  {
    id: 'cd-3',
    number: 3,
    title: 'Chủ đề 3: Ngân sách nhà nước và thuế',
    part: 'Phần một: Giáo dục Kinh tế',
  },
  {
    id: 'cd-4',
    number: 4,
    title: 'Chủ đề 4: Sản xuất kinh doanh và các mô hình sản xuất kinh doanh',
    part: 'Phần một: Giáo dục Kinh tế',
  },
  {
    id: 'cd-5',
    number: 5,
    title: 'Chủ đề 5: Tín dụng và cách sử dụng các dịch vụ tín dụng trong đời sống',
    part: 'Phần một: Giáo dục Kinh tế',
  },
  {
    id: 'cd-6',
    number: 6,
    title: 'Chủ đề 6: Lập kế hoạch tài chính cá nhân',
    part: 'Phần một: Giáo dục Kinh tế',
  },
  {
    id: 'cd-7',
    number: 7,
    title: 'Chủ đề 7: Pháp luật nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
  },
  {
    id: 'cd-8',
    number: 8,
    title: 'Chủ đề 8: Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
  },
  {
    id: 'cd-9',
    number: 9,
    title: 'Chủ đề 9: Hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
  },
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'bai-1',
    number: 1,
    title: 'Bài 1: Các hoạt động kinh tế cơ bản trong đời sống xã hội',
    topicId: 'cd-1',
    topicTitle: 'Chủ đề 1: Nền kinh tế và các chủ thể của nền kinh tế',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 6,
    hasContent: true,
    objectives: [
      'Nêu được các hoạt động kinh tế và vai trò của các hoạt động kinh tế trong đời sống xã hội.',
      'Tìm tòi, học hỏi và tham gia vào các hoạt động kinh tế phù hợp với lứa tuổi.',
    ],
    keyContent: [
      {
        heading: 'Khái niệm hoạt động kinh tế và nền kinh tế',
        points: [
          'Hoạt động kinh tế là tổng hợp các hành vi của cá nhân, doanh nghiệp và tổ chức trong quá trình sản xuất, phân phối, trao đổi, tiêu dùng hàng hoá, dịch vụ nhằm thoả mãn nhu cầu của con người, tạo ra lợi nhuận hoặc giá trị vật chất.',
          'Nền kinh tế là một chỉnh thể thống nhất các hoạt động kinh tế cơ bản: sản xuất, phân phối – trao đổi, tiêu dùng. Các hoạt động có mối quan hệ mật thiết, tác động qua lại với nhau.',
        ],
      },
      {
        heading: '1. Hoạt động sản xuất',
        points: [
          'Hoạt động sản xuất là hoạt động con người sử dụng các yếu tố sản xuất để tạo ra các sản phẩm đáp ứng nhu cầu của đời sống xã hội.',
          'Đóng vai trò là hoạt động cơ bản nhất trong các hoạt động của con người, quyết định đến các hoạt động phân phối – trao đổi, tiêu dùng.',
        ],
      },
      {
        heading: '2. Hoạt động phân phối – trao đổi',
        points: [
          'Phân phối diễn ra ở hai giai đoạn: Phân phối cho sản xuất (phân chia yếu tố sản xuất cho các ngành, đơn vị) và Phân phối cho tiêu dùng (phân chia kết quả sản xuất cho các chủ thể liên quan như lợi nhuận doanh nghiệp, tiền lương người lao động, thuế cho Nhà nước).',
          'Phân phối – trao đổi đóng vai trò trung gian, là cầu nối sản xuất với tiêu dùng; bảo đảm chia sẻ thành quả sản xuất, tạo động lực cho sản xuất và lao động.',
          'Trao đổi giúp người sản xuất bán được hàng, duy trì và phát triển sản xuất; người tiêu dùng mua được thứ mình cần.',
        ],
      },
      {
        heading: '3. Hoạt động tiêu dùng',
        points: [
          'Tiêu dùng là hoạt động con người sử dụng các sản phẩm hàng hoá, dịch vụ để thoả mãn nhu cầu sản xuất và sinh hoạt.',
          'Được coi là mục đích và là động lực của sản xuất, ví như đơn đặt hàng của xã hội đối với sản xuất.',
          'Tiêu dùng tác động mạnh mẽ đến sản xuất theo hai hướng: thúc đẩy mở rộng sản xuất nếu sản phẩm tiêu thụ được và ngược lại, sản xuất suy giảm khi sản phẩm khó tiêu thụ.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Hoạt động kinh tế',
        definition:
          'Tổng hợp các hành vi của cá nhân, doanh nghiệp và tổ chức trong quá trình sản xuất, phân phối, trao đổi, tiêu dùng hàng hoá, dịch vụ nhằm thoả mãn nhu cầu con người, tạo lợi nhuận hoặc giá trị vật chất.',
      },
      {
        term: 'Hoạt động sản xuất',
        definition:
          'Hoạt động con người sử dụng các yếu tố sản xuất để tạo ra các sản phẩm đáp ứng nhu cầu của đời sống xã hội.',
      },
      {
        term: 'Hoạt động phân phối',
        definition:
          'Việc phân chia các yếu tố sản xuất cho các ngành, đơn vị (phân phối cho sản xuất) và phân chia kết quả sản xuất cho các chủ thể liên quan (phân phối cho tiêu dùng).',
      },
      {
        term: 'Hoạt động tiêu dùng',
        definition:
          'Hoạt động con người sử dụng các sản phẩm hàng hoá, dịch vụ để thoả mãn nhu cầu sản xuất và sinh hoạt.',
      },
    ],
    examples: [
      'Công ty may mặc X sắp xếp, phân công lao động (cắt vải, may, kiểm tra chất lượng) và phân bổ máy móc, nguyên vật liệu hợp lí để tăng doanh thu và cải thiện thu nhập cho người lao động.',
      'Chợ phiên xã Si Ma Cai (tỉnh Lào Cai) vào sáng thứ Bảy là nơi diễn ra hoạt động trao đổi, mua bán hàng hoá giữa người sản xuất và người tiêu dùng.',
      'Gia đình nấu cơm ăn hằng ngày là tiêu dùng cho sinh hoạt; quán cơm bình dân mua gạo nấu cơm phục vụ khách hàng là tiêu dùng cho sản xuất/kinh doanh.',
    ],
    remember: [
      'Sản xuất là gốc, có vai trò quyết định.',
      'Tiêu dùng là mục đích, là động lực của sản xuất.',
      'Phân phối và trao đổi là cầu nối sản xuất với tiêu dùng, tác động đến cả sản xuất và tiêu dùng.',
    ],
    selfCheck: [
      {
        id: 'b1-sc-1',
        question: 'Trong các hoạt động kinh tế cơ bản, hoạt động nào đóng vai trò là gốc, quyết định các hoạt động còn lại?',
        answer: 'Hoạt động sản xuất đóng vai trò là gốc, cơ bản nhất và quyết định đến phân phối – trao đổi, tiêu dùng.',
      },
      {
        id: 'b1-sc-2',
        question: 'Phân biệt phân phối cho sản xuất và phân phối cho tiêu dùng.',
        answer: 'Phân phối cho sản xuất là phân chia yếu tố sản xuất cho các ngành, đơn vị. Phân phối cho tiêu dùng là phân chia kết quả sản xuất (lợi nhuận, tiền lương, thuế...) cho các chủ thể có liên quan.',
      },
    ],
    keywords: ['Hoạt động kinh tế', 'Sản xuất', 'Phân phối', 'Trao đổi', 'Tiêu dùng', 'Sản xuất xanh'],
    mindMapBranches: [
      { title: '1. Sản xuất', children: ['Sử dụng yếu tố sản xuất', 'Tạo ra sản phẩm', 'Là gốc, quyết định'] },
      { title: '2. Phân phối – Trao đổi', children: ['Phân phối cho sản xuất', 'Phân phối cho tiêu dùng', 'Cầu nối sản xuất – tiêu dùng'] },
      { title: '3. Tiêu dùng', children: ['Thoả mãn sinh hoạt & sản xuất', 'Mục đích, động lực sản xuất', 'Thúc đẩy hoặc thu hẹp sản xuất'] },
    ],
    cases: [
      {
        id: 'case-b1-1',
        lessonId: 'bai-1',
        category: 'Kinh tế',
        title: 'Chiến lược sản xuất xanh của doanh nghiệp',
        scenario:
          'Một doanh nghiệp dệt may quyết định đầu tư hệ thống điện mặt trời và sử dụng phương tiện tiết kiệm năng lượng để giảm chi phí, hạ giá thành sản phẩm và tạo ra các sản phẩm thân thiện môi trường nhằm xuất khẩu sang các thị trường khó tính.',
        requirement: 'Hãy cho biết giải pháp này thuộc hoạt động kinh tế nào và mang lại lợi ích gì cho doanh nghiệp và xã hội?',
        hint: 'Liên hệ mục 1 (Hoạt động sản xuất) và phần Luyện tập 1a trang 10 SGK.',
        referenceAnswer:
          'Giải pháp thuộc hoạt động sản xuất (cụ thể là sản xuất xanh). Đối với doanh nghiệp: tiết kiệm chi phí năng lượng, hạ giá thành, tăng lợi thế cạnh tranh và mở rộng thị trường xuất khẩu. Đối với xã hội: giảm thiểu ô nhiễm môi trường, hướng tới phát triển bền vững.',
      },
      {
        id: 'case-b1-2',
        lessonId: 'bai-1',
        category: 'Pháp luật',
        title: 'Xưởng may gắn nhãn mác thương hiệu nổi tiếng',
        scenario:
          'Chị H có ý định mở một xưởng sản xuất quần áo thời trang, sau đó tự ý gắn nhãn mác của một số thương hiệu nổi tiếng đang được người tiêu dùng ưa chuộng lên sản phẩm của mình để bán chạy hơn.',
        requirement: 'Theo em, chị H có nên thực hiện dự định này không? Vì sao?',
        hint: 'Xem xét đạo đức kinh doanh, quyền lợi người tiêu dùng và quy định pháp luật về hàng giả, sở hữu trí tuệ.',
        referenceAnswer:
          'Chị H không nên thực hiện dự định này. Hành vi gắn nhãn mác thương hiệu nổi tiếng của người khác lên sản phẩm mình sản xuất là hành vi sản xuất hàng giả, xâm phạm quyền sở hữu trí tuệ, lừa dối người tiêu dùng và vi phạm pháp luật, sẽ bị cơ quan chức năng xử phạt.',
      },
      {
        id: 'case-b1-3',
        lessonId: 'bai-1',
        category: 'Đời sống',
        title: 'Mở quán trò chơi điện tử gần cổng trường THPT',
        scenario:
          'Bố mẹ bạn N dự định mở một quán trò chơi điện tử trực tuyến ngay gần cổng một trường trung học phổ thông với mong muốn thu hút đông đảo khách hàng là học sinh.',
        requirement: 'Nếu là bạn N, em sẽ phân tích và trao đổi gì với bố mẹ về ý định này?',
        hint: 'Liên hệ trách nhiệm trong hoạt động cung ứng dịch vụ, quy định pháp luật và tác động đến học sinh.',
        referenceAnswer:
          'Nếu là N, em sẽ khuyên bố mẹ không nên mở quán trò chơi điện tử ngay gần cổng trường học. Việc kinh doanh cần tuân thủ quy định pháp luật (về khoảng cách điểm cung cấp dịch vụ trò chơi điện tử công cộng gần trường học) và trách nhiệm xã hội; quán game gần trường dễ khiến học sinh bỏ học, ảnh hưởng xấu đến kết quả học tập và trật tự học đường.',
      },
    ],
  },
  {
    id: 'bai-2',
    number: 2,
    title: 'Bài 2: Các chủ thể của nền kinh tế',
    topicId: 'cd-1',
    topicTitle: 'Chủ đề 1: Nền kinh tế và các chủ thể của nền kinh tế',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 12,
    hasContent: true,
    objectives: [
      'Nêu được các chủ thể của nền kinh tế và vai trò của các chủ thể tham gia trong nền kinh tế.',
      'Xác định được vai trò của bản thân và gia đình với tư cách là chủ thể tham gia trong nền kinh tế.',
      'Nhận biết được trách nhiệm công dân trong việc tham gia các hoạt động kinh tế.',
    ],
    keyContent: [
      {
        heading: '1. Chủ thể sản xuất',
        points: [
          'Chủ thể sản xuất là những người đầu tư vốn, sản xuất, cung cấp hàng hoá, dịch vụ ra thị trường, đáp ứng nhu cầu tiêu dùng của xã hội (gồm các nhà đầu tư, sản xuất, kinh doanh).',
          'Vai trò: Sử dụng các yếu tố sản xuất để sản xuất, kinh doanh và thu lợi nhuận; thoả mãn nhu cầu hiện tại và tạo ra nhu cầu trong tương lai với mục tiêu tối đa hoá lợi nhuận trong điều kiện nguồn lực có hạn.',
          'Trách nhiệm: Tuân thủ quy định pháp luật về chất lượng, an toàn sản phẩm, bảo vệ môi trường, quyền lợi người tiêu dùng và thực hiện trách nhiệm xã hội.',
        ],
      },
      {
        heading: '2. Chủ thể tiêu dùng',
        points: [
          'Chủ thể tiêu dùng là người mua hàng hoá, dịch vụ để thoả mãn nhu cầu tiêu dùng cho sinh hoạt, sản xuất,...',
          'Vai trò: Định hướng, tạo động lực cho sản xuất phát triển; có trách nhiệm đối với sự phát triển bền vững của xã hội (như xu hướng tiêu dùng xanh, tiêu dùng an toàn).',
        ],
      },
      {
        heading: '3. Chủ thể trung gian',
        points: [
          'Là các cá nhân, tổ chức đảm nhiệm vai trò cầu nối giữa các chủ thể sản xuất, tiêu dùng hàng hoá, dịch vụ trên thị trường (như thương nhân phân phối hàng hoá, môi giới chứng khoán, môi giới bất động sản, giới thiệu việc làm...).',
          'Vai trò: Ngày càng quan trọng, là cầu nối, cung cấp thông tin trong các quan hệ mua – bán, sản xuất – tiêu dùng, giúp nền kinh tế linh hoạt, hiệu quả hơn.',
        ],
      },
      {
        heading: '4. Chủ thể Nhà nước',
        points: [
          'Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam, Nhà nước hướng tới mục tiêu làm cho dân giàu, nước mạnh, tăng trưởng ổn định và công bằng xã hội.',
          'Định hướng, dẫn dắt, tạo môi trường kinh tế vĩ mô ổn định thông qua chiến lược, quy hoạch, chính sách, công cụ thuế, tiền tệ, đầu tư kết cấu hạ tầng sản xuất và xã hội; khắc phục khủng hoảng, lạm phát, thất nghiệp, độc quyền, ô nhiễm môi trường.',
          'Tạo môi trường pháp lí thuận lợi, bảo đảm ổn định chính trị – xã hội.',
          'Thực hiện tăng trưởng kinh tế gắn với tiến bộ và công bằng xã hội, điều tiết thu nhập, giảm nghèo, bảo đảm an sinh xã hội.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Chủ thể sản xuất',
        definition: 'Những người đầu tư vốn, sản xuất, cung cấp hàng hoá, dịch vụ ra thị trường để đáp ứng nhu cầu xã hội và thu lợi nhuận.',
      },
      {
        term: 'Chủ thể tiêu dùng',
        definition: 'Người mua hàng hoá, dịch vụ để thoả mãn nhu cầu tiêu dùng cho sinh hoạt hoặc sản xuất.',
      },
      {
        term: 'Chủ thể trung gian',
        definition: 'Cá nhân, tổ chức làm cầu nối giữa chủ thể sản xuất và chủ thể tiêu dùng trên thị trường.',
      },
      {
        term: 'Chủ thể Nhà nước',
        definition: 'Chủ thể quản lí vĩ mô nền kinh tế, kiến tạo thể chế, cung cấp hàng hoá công cộng và thực hiện công bằng, an sinh xã hội.',
      },
    ],
    examples: [
      'Anh Q – chủ doanh nghiệp đồ nội thất sử dụng nguyên liệu thân thiện môi trường, đóng thuế đầy đủ và tạo việc làm cho lao động địa phương (Chủ thể sản xuất).',
      'Người tiêu dùng ưu tiên chọn thực phẩm hữu cơ (organic), bao bì tái chế, phân huỷ sinh học (Chủ thể tiêu dùng xanh).',
      'Thương nhân thu mua cá của bà con ngư dân để phân phối cho cửa hàng, siêu thị; Trung tâm giới thiệu việc làm kết nối người lao động và doanh nghiệp (Chủ thể trung gian).',
      'Nhà nước ban hành Chiến lược quốc gia phát triển kinh tế số và xã hội số đến năm 2025, định hướng đến năm 2030 (Chủ thể Nhà nước).',
    ],
    remember: [
      'Nền kinh tế gồm 4 nhóm chủ thể chính: Chủ thể sản xuất, Chủ thể tiêu dùng, Chủ thể trung gian và Chủ thể Nhà nước.',
      'Mỗi công dân, học sinh vừa là chủ thể tiêu dùng hằng ngày, vừa có trách nhiệm đóng góp vào phát triển bền vững và kinh tế số.',
    ],
    selfCheck: [
      {
        id: 'b2-sc-1',
        question: 'Kể tên 4 chủ thể của nền kinh tế theo sách giáo khoa.',
        answer: 'Chủ thể sản xuất, chủ thể tiêu dùng, chủ thể trung gian và chủ thể Nhà nước.',
      },
      {
        id: 'b2-sc-2',
        question: 'Vì sao chủ thể tiêu dùng lại có vai trò định hướng cho sản xuất?',
        answer: 'Vì nhu cầu, thị hiếu của người tiêu dùng (như xu hướng tiêu dùng xanh, sản phẩm sạch VietGAP) buộc doanh nghiệp phải thay đổi tư duy, công nghệ và cơ cấu sản phẩm để đáp ứng.',
      },
    ],
    keywords: ['Chủ thể sản xuất', 'Chủ thể tiêu dùng', 'Chủ thể trung gian', 'Chủ thể Nhà nước', 'Tiêu dùng xanh'],
    mindMapBranches: [
      { title: 'Chủ thể sản xuất', children: ['Đầu tư vốn, tạo hàng hoá/dịch vụ', 'Mục tiêu lợi nhuận', 'Trách nhiệm pháp luật & xã hội'] },
      { title: 'Chủ thể tiêu dùng', children: ['Mua hàng cho sinh hoạt/sản xuất', 'Định hướng & tạo động lực sản xuất'] },
      { title: 'Chủ thể trung gian', children: ['Cầu nối sản xuất – tiêu dùng', 'Phân phối, môi giới, giới thiệu việc làm'] },
      { title: 'Chủ thể Nhà nước', children: ['Định hướng, ổn định vĩ mô', 'Kiến tạo môi trường pháp lí', 'Công bằng & an sinh xã hội'] },
    ],
    cases: [
      {
        id: 'case-b2-1',
        lessonId: 'bai-2',
        category: 'Kinh tế',
        title: 'Hưởng ứng tiêu dùng sản phẩm sạch VietGAP',
        scenario:
          'Để đáp ứng nhu cầu người tiêu dùng muốn sử dụng sản phẩm sạch, đạt chuẩn an toàn, nhiều đơn vị sản xuất đã tạo ra sản phẩm đạt tiêu chuẩn VietGAP và liên kết với nhiều siêu thị, hội chợ để cung ứng nông sản sạch.',
        requirement: 'Hãy phân tích vai trò của chủ thể tiêu dùng, chủ thể sản xuất và chủ thể trung gian trong tình huống trên.',
        hint: 'Xác định rõ từng chủ thể: người mua nông sản sạch, đơn vị sản xuất VietGAP và hệ thống siêu thị/hội chợ.',
        referenceAnswer:
          'Chủ thể tiêu dùng định hướng sản xuất thông qua nhu cầu dùng thực phẩm an toàn. Chủ thể sản xuất đáp ứng thị hiếu bằng cách nâng cao quy trình sản xuất đạt chuẩn VietGAP. Chủ thể trung gian (siêu thị, hội chợ) làm cầu nối đưa nông sản sạch từ nơi sản xuất đến tay người tiêu dùng.',
      },
      {
        id: 'case-b2-2',
        lessonId: 'bai-2',
        category: 'Đời sống',
        title: 'Lập nghiệp từ vốn vay ngân hàng của anh V',
        scenario:
          'Sau khi tốt nghiệp THPT và đi làm thuê tích luỹ được ít vốn, anh V vay thêm vốn ngân hàng để đầu tư dịch vụ cho thuê phông bạt, bàn ghế sự kiện trọn gói, tạo việc làm cho gần chục thanh niên trong xã và giúp đỡ người khó khăn.',
        requirement: 'Anh V tham gia nền kinh tế với tư cách chủ thể nào và đã thể hiện trách nhiệm công dân như thế nào?',
        hint: 'Liên hệ phần Luyện tập 2a trang 17 SGK.',
        referenceAnswer:
          'Anh V tham gia nền kinh tế với tư cách chủ thể sản xuất (cung ứng dịch vụ). Anh thể hiện trách nhiệm công dân qua việc tự lực lập nghiệp hợp pháp, tạo việc làm và thu nhập cho thanh niên địa phương, thực hiện trách nhiệm xã hội giúp đỡ người khó khăn.',
      },
      {
        id: 'case-b2-3',
        lessonId: 'bai-2',
        category: 'Pháp luật',
        title: 'Vai trò Nhà nước trong thúc đẩy kinh tế số',
        scenario:
          'Để hướng tới mục tiêu phát triển kinh tế số, Nhà nước hoàn thiện thể chế bảo vệ quyền sở hữu trí tuệ, khung pháp lí về an toàn, an ninh mạng và đầu tư hạ tầng cáp quang, internet tốc độ cao đến các tỉnh thành.',
        requirement: 'Tình huống này phản ánh những vai trò nào của chủ thể Nhà nước trong nền kinh tế?',
        hint: 'Đối chiếu với 3 vai trò của chủ thể Nhà nước ở mục 4 bài 2.',
        referenceAnswer:
          'Thể hiện vai trò: (1) Định hướng, dẫn dắt phát triển kinh tế số và xây dựng kết cấu hạ tầng kĩ thuật hiện đại; (2) Kiến tạo môi trường pháp lí thuận lợi (bảo vệ quyền sở hữu trí tuệ, an ninh mạng) giúp các chủ thể giảm thiểu rủi ro và phát triển.',
      },
    ],
  },
  {
    id: 'bai-3',
    number: 3,
    title: 'Bài 3: Thị trường',
    topicId: 'cd-2',
    topicTitle: 'Chủ đề 2: Thị trường và cơ chế thị trường',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 18,
    hasContent: true,
    objectives: [
      'Nêu được khái niệm thị trường.',
      'Liệt kê được các loại thị trường và chức năng của thị trường.',
    ],
    keyContent: [
      {
        heading: '1. Khái niệm thị trường',
        points: [
          'Thị trường là tổng hoà những quan hệ kinh tế, trong đó nhu cầu của các chủ thể được đáp ứng thông qua việc trao đổi, mua bán với sự xác định giá cả, số lượng hàng hoá, dịch vụ tương ứng với trình độ phát triển nhất định của nền sản xuất.',
          'Ở cấp độ cụ thể: chợ, cửa hàng, phòng giao dịch,... Ở cấp độ trừu tượng: các mối quan hệ cung – cầu, hàng – tiền, cạnh tranh, trong – ngoài nước.',
        ],
      },
      {
        heading: '2. Các loại thị trường',
        points: [
          'Theo đối tượng giao dịch, mua bán: thị trường lúa gạo, dầu mỏ, tiền tệ, chứng khoán, bất động sản,...',
          'Theo vai trò của đối tượng mua bán: thị trường tư liệu sản xuất, thị trường tư liệu tiêu dùng, thị trường lao động, thị trường khoa học – công nghệ,...',
          'Theo phạm vi quan hệ mua bán: thị trường trong nước và thị trường quốc tế,...',
        ],
      },
      {
        heading: '3. Các chức năng cơ bản của thị trường',
        points: [
          'Chức năng thừa nhận: Thị trường thừa nhận công dụng xã hội của hàng hoá và lao động đã hao phí để sản xuất ra nó thông qua việc hàng hoá có bán được hay không và bán với giá nào.',
          'Chức năng thông tin: Cung cấp thông tin cho người sản xuất và người tiêu dùng về biến động nhu cầu xã hội, số lượng, chất lượng, chủng loại, cơ cấu hàng hoá, giá cả, tình hình cung – cầu.',
          'Chức năng điều tiết, kích thích hoặc hạn chế: Trên cơ sở thông tin thị trường, người sản xuất và người tiêu dùng điều chỉnh kịp thời, nhờ đó sản xuất và tiêu dùng được kích thích hoặc hạn chế.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Thị trường',
        definition:
          'Tổng hoà những quan hệ kinh tế, trong đó nhu cầu của các chủ thể được đáp ứng thông qua việc trao đổi, mua bán với sự xác định giá cả, số lượng hàng hoá, dịch vụ.',
      },
      {
        term: 'Chức năng thừa nhận',
        definition: 'Thị trường xác nhận công dụng xã hội của hàng hoá thông qua việc hàng hoá tiêu thụ được hay không và ở mức giá nào.',
      },
      {
        term: 'Chức năng thông tin',
        definition: 'Thị trường cung cấp dữ liệu về giá cả, cung – cầu, thị hiếu để các chủ thể ra quyết định.',
      },
      {
        term: 'Chức năng điều tiết, kích thích hoặc hạn chế',
        definition: 'Thị trường dẫn dắt người sản xuất mở rộng hay thu hẹp sản xuất, người tiêu dùng tăng hay giảm tiêu dùng.',
      },
    ],
    examples: [
      'Công ty may A thấy áo sơ mi cotton kẻ ô vuông giá 550.000đ bán chạy, còn áo chất liệu kate chững lại nên tăng sản xuất áo cotton và cắt giảm áo kate.',
      'Khi dịch tả lợn châu Phi làm đàn lợn giảm mạnh, giá thịt lợn tăng vọt lên 280.000đ/kg khiến người tiêu dùng giảm ăn thịt lợn chuyển sang thực phẩm khác, người chăn nuôi chuyển sang gia súc, gia cầm khác.',
    ],
    remember: [
      'Thị trường không chỉ là địa điểm cụ thể (chợ, cửa hàng) mà còn là tổng hoà các mối quan hệ kinh tế.',
      'Thị trường có 3 chức năng chủ yếu: Thừa nhận, Thông tin, Điều tiết (kích thích hoặc hạn chế).',
    ],
    selfCheck: [
      {
        id: 'b3-sc-1',
        question: 'Nhận định "Thị trường bao giờ cũng gắn với một địa điểm cụ thể như chợ, cửa hàng, siêu thị" đúng hay sai?',
        answer: 'Sai. Ở cấp độ cụ thể thị trường gắn với chợ, cửa hàng..., nhưng ở cấp độ trừu tượng (và hiện đại như thương mại điện tử), thị trường là tổng hoà các mối quan hệ mua bán, cung – cầu, giá cả, cạnh tranh.',
      },
      {
        id: 'b3-sc-2',
        question: 'Thị trường có những chức năng cơ bản nào?',
        answer: 'Gồm 3 chức năng chủ yếu: chức năng thừa nhận, chức năng thông tin, chức năng điều tiết (kích thích hoặc hạn chế).',
      },
    ],
    keywords: ['Thị trường', 'Cung – cầu', 'Chức năng thừa nhận', 'Chức năng thông tin', 'Chức năng điều tiết'],
    mindMapBranches: [
      { title: 'Khái niệm', children: ['Tổng hoà quan hệ kinh tế', 'Cụ thể: chợ, cửa hàng', 'Trừu tượng: cung–cầu, giá cả, cạnh tranh'] },
      { title: 'Phân loại', children: ['Theo đối tượng giao dịch', 'Theo vai trò đối tượng', 'Theo phạm vi (trong nước / quốc tế)'] },
      { title: '3 Chức năng', children: ['Thừa nhận công dụng xã hội', 'Cung cấp thông tin thị trường', 'Điều tiết, kích thích hoặc hạn chế'] },
    ],
    cases: [
      {
        id: 'case-b3-1',
        lessonId: 'bai-3',
        category: 'Kinh tế',
        title: 'Khảo sát thị trường hoa quả ở nước ngoài',
        scenario:
          'Một công ty cử 2 nhân viên đi khảo sát thị trường hoa quả Việt Nam ở nước X. Nhân viên 1 báo cáo: "Thị trường không có tiềm năng vì người dân hầu như không biết đến hoa quả Việt Nam". Nhân viên 2 báo cáo: "Thị trường rất có tiềm năng vì người dân chưa được biết đến hoa quả Việt Nam".',
        requirement: 'Em nhận xét thế nào về góc nhìn nhận thông tin thị trường của 2 nhân viên trên?',
        hint: 'Liên hệ chức năng thông tin và tư duy khai phá thị trường mới.',
        referenceAnswer:
          'Nhân viên 1 nhìn nhận tiêu cực, bỏ qua cơ hội vì chưa có thông tin nhu cầu tiềm ẩn. Nhân viên 2 nhạy bén với chức năng thông tin của thị trường, nhận thấy dư địa lớn chưa được khai thác để giới thiệu, quảng bá hoa quả Việt Nam.',
      },
      {
        id: 'case-b3-2',
        lessonId: 'bai-3',
        category: 'Kinh tế',
        title: 'Quảng bá thời trang cao cấp trên mạng xã hội',
        scenario:
          'Gia đình K có cửa hàng thời trang cao cấp. K muốn chụp ảnh quảng cáo trên mạng xã hội để bán nhiều hơn nhưng mẹ không đồng ý vì cho rằng hàng bán trên mạng phần lớn chất lượng không cao.',
        requirement: 'Nếu là K, em sẽ giải thích với mẹ như thế nào để mẹ hiểu đúng về thị trường trực tuyến?',
        hint: 'Phân tích sự đa dạng của thị trường hiện đại và cách khẳng định uy tín hàng cao cấp.',
        referenceAnswer:
          'Em sẽ giải thích với mẹ rằng thị trường trực tuyến chỉ là một kênh giao dịch giúp mở rộng phạm vi khách hàng ngoài địa điểm cửa hàng truyền thống. Chất lượng hàng hoá phụ thuộc vào uy tín người bán; nếu gia đình công khai minh bạch thông tin, hình ảnh thật và chính sách bảo hành thì càng nâng cao thương hiệu hàng cao cấp.',
      },
      {
        id: 'case-b3-3',
        lessonId: 'bai-3',
        category: 'Đời sống',
        title: 'Tìm đầu ra cho trái cây quê hương được mùa',
        scenario:
          'Quê hương của H là vùng trái cây trù phú nhưng chủ yếu chỉ bán ở thị trường trong nước, có loại đến mùa thu hoạch bị ùn ứ, không tiêu thụ hết.',
        requirement: 'Nếu là thành viên trong nhóm của H, em sẽ đề xuất những biện pháp gì để trái cây tiếp cận thị trường thế giới?',
        hint: 'Áp dụng hiểu biết về thị trường quốc tế, chất lượng và chức năng thông tin.',
        referenceAnswer:
          'Đề xuất: Nâng cao chất lượng theo tiêu chuẩn quốc tế (VietGAP/GlobalGAP), bảo quản sau thu hoạch và chế biến sâu; tìm hiểu thông tin thị hiếu và quy định kiểm dịch của thị trường nước ngoài; xây dựng thương hiệu, chỉ dẫn địa lí và kết nối doanh nghiệp xuất khẩu.',
      },
    ],
  },
  {
    id: 'bai-4',
    number: 4,
    title: 'Bài 4: Cơ chế thị trường',
    topicId: 'cd-2',
    topicTitle: 'Chủ đề 2: Thị trường và cơ chế thị trường',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 23,
    hasContent: true,
    objectives: [
      'Nêu được khái niệm, ưu điểm và nhược điểm của cơ chế thị trường.',
      'Nêu được khái niệm và chức năng của giá cả thị trường.',
      'Tôn trọng tác động khách quan của cơ chế thị trường; phê phán hành vi không đúng khi tham gia thị trường.',
    ],
    keyContent: [
      {
        heading: '1. Cơ chế thị trường: Khái niệm, ưu điểm, nhược điểm',
        points: [
          'Cơ chế thị trường là hệ thống các quan hệ kinh tế mang tính tự điều chỉnh tuân theo yêu cầu của các quy luật kinh tế như: quy luật cạnh tranh, cung cầu, giá cả, lợi nhuận,... chi phối hoạt động của các chủ thể kinh tế, đóng vai trò như bàn tay vô hình điều tiết nền kinh tế.',
          'Ưu điểm: (1) Kích thích tính năng động, sáng tạo, thúc đẩy phát triển lực lượng sản xuất và tăng trưởng kinh tế; (2) Phân bổ lại nguồn lực kinh tế, đáp ứng tốt hơn nhu cầu, lợi ích các chủ thể; (3) Thoả mãn ngày càng tốt hơn nhu cầu con người, thúc đẩy tiến bộ, văn minh xã hội.',
          'Nhược điểm: (1) Tiềm ẩn rủi ro, khủng hoảng, suy thoái; (2) Phát sinh thủ đoạn cạnh tranh không lành mạnh gây thiệt hại cho người sản xuất và tiêu dùng (làm giả thương hiệu...); (3) Không tự khắc phục được phân hoá giàu nghèo sâu sắc trong xã hội. Nhà nước cần tăng cường quản lí vĩ mô để khắc phục.',
        ],
      },
      {
        heading: '2. Giá cả thị trường và chức năng của giá cả thị trường',
        points: [
          'Giá cả hàng hoá là số tiền phải trả cho một hàng hoá để bù đắp chi phí sản xuất và lưu thông hàng hoá đó.',
          'Giá cả thị trường là giá bán thực tế của hàng hoá trên thị trường hay giá cả hàng hoá được thoả thuận giữa người mua và người bán.',
          'Chức năng của giá cả thị trường: (1) Cung cấp thông tin để các chủ thể quyết định mở rộng/thu hẹp sản xuất, tăng/giảm tiêu dùng; (2) Phân bổ nguồn lực (điều tiết quy mô sản xuất, cân đối cung – cầu); (3) Là công cụ để Nhà nước quản lí, kích thích, điều tiết nền kinh tế (như áp trần giá sữa, đăng kí giá...).',
        ],
      },
    ],
    concepts: [
      {
        term: 'Cơ chế thị trường',
        definition:
          'Hệ thống các quan hệ kinh tế mang tính tự điều chỉnh tuân theo yêu cầu của các quy luật kinh tế (cạnh tranh, cung cầu, giá cả, lợi nhuận...), đóng vai trò bàn tay vô hình điều tiết nền kinh tế.',
      },
      {
        term: 'Giá cả hàng hoá',
        definition: 'Số tiền phải trả cho một hàng hoá để bù đắp những chi phí sản xuất và lưu thông hàng hoá đó.',
      },
      {
        term: 'Giá cả thị trường',
        definition: 'Giá bán thực tế của hàng hoá trên thị trường hay giá cả hàng hoá được thoả thuận giữa người mua và người bán.',
      },
    ],
    examples: [
      'Ngành Dệt may Việt Nam cải tiến kĩ thuật, đầu tư máy móc hiện đại, chuyển sang sản phẩm thân thiện môi trường để đứng vững trong cạnh tranh thị trường.',
      'Khi giá dưa hấu tăng cao mang lại thu nhập gấp rưỡi trồng lúa, nhiều hộ dân thôn S chuyển từ trồng lúa sang trồng dưa (chức năng phân bổ nguồn lực của giá cả).',
      'Nhà nước quy định áp trần giá sữa cho trẻ em dưới 6 tuổi và yêu cầu công khai giá bán để ổn định đời sống xã hội.',
    ],
    remember: [
      'Cơ chế thị trường vừa có ưu điểm (năng động, phân bổ nguồn lực, thoả mãn nhu cầu) vừa có nhược điểm (rủi ro khủng hoảng, cạnh tranh không lành mạnh, phân hoá xã hội).',
      'Giá cả thị trường có 3 chức năng: cung cấp thông tin, phân bổ nguồn lực, và là công cụ điều tiết vĩ mô của Nhà nước.',
    ],
    selfCheck: [
      {
        id: 'b4-sc-1',
        question: 'Cơ chế thị trường hoạt động như "bàn tay vô hình" nhưng vì sao vẫn cần vai trò quản lí vĩ mô của Nhà nước?',
        answer: 'Vì cơ chế thị trường có nhược điểm vốn có: tiềm ẩn khủng hoảng, suy thoái; phát sinh cạnh tranh không lành mạnh (hàng giả, gian lận); và không tự khắc phục được phân hoá giàu nghèo.',
      },
      {
        id: 'b4-sc-2',
        question: 'Giá cả thị trường có những chức năng nào?',
        answer: 'Cung cấp thông tin; Phân bổ nguồn lực; Là công cụ để Nhà nước thực hiện quản lí, kích thích, điều tiết nền kinh tế.',
      },
    ],
    keywords: ['Cơ chế thị trường', 'Bàn tay vô hình', 'Giá cả thị trường', 'Cạnh tranh không lành mạnh', 'Phân bổ nguồn lực'],
    mindMapBranches: [
      { title: 'Cơ chế thị trường', children: ['Khái niệm: Tự điều chỉnh theo quy luật KT', 'Ưu điểm: Sáng tạo, phân bổ nguồn lực', 'Nhược điểm: Khủng hoảng, cạnh tranh xấu, phân hoá'] },
      { title: 'Giá cả thị trường', children: ['Giá thoả thuận người mua – bán', 'Cung cấp thông tin', 'Phân bổ nguồn lực', 'Công cụ quản lí của Nhà nước'] },
    ],
    cases: [
      {
        id: 'case-b4-1',
        lessonId: 'bai-4',
        category: 'Pháp luật',
        title: 'Siêu thị nhập hàng không rõ nguồn gốc dán nhãn giả',
        scenario:
          'Để thu được nhiều lợi nhuận trước sức ép cạnh tranh, siêu thị X đã nhập một số hàng hoá không rõ nguồn gốc rồi tự dán nhãn mác giả thương hiệu nổi tiếng để bán với giá cao.',
        requirement: 'Em nhận xét thế nào về hành vi của siêu thị X và tác hại của hành vi này?',
        hint: 'Liên hệ nhược điểm cạnh tranh không lành mạnh trong cơ chế thị trường.',
        referenceAnswer:
          'Hành vi của siêu thị X là thủ đoạn cạnh tranh không lành mạnh và vi phạm pháp luật. Việc này gây thiệt hại trực tiếp đến sức khoẻ, quyền lợi người tiêu dùng, làm suy giảm uy tín của doanh nghiệp làm ăn chân chính và gây rối loạn thị trường.',
      },
      {
        id: 'case-b4-2',
        lessonId: 'bai-4',
        category: 'Kinh tế',
        title: 'Quyết định mở quán phở ở khu phố mới',
        scenario:
          'Gia đình M có nghề kinh doanh phở gia truyền. Khi chuyển đến khu phố mới tuy rất ít nhà dân nhưng ở đó đã có hai quán phở đang hoạt động, bố mẹ M băn khoăn có nên mở quán phở ngay không.',
        requirement: 'Nếu là M, em sẽ tư vấn cho bố mẹ dựa trên kiến thức về cơ chế thị trường như thế nào?',
        hint: 'Phân tích quy luật cung – cầu, quy mô khách hàng và sự cạnh tranh.',
        referenceAnswer:
          'Em sẽ khuyên bố mẹ cân nhắc kĩ vì khu phố mới ít dân (cầu thấp) mà đã có 2 quán phở (cung nhiều). Nếu mở thêm sẽ cạnh tranh gay gắt, doanh thu thấp dễ thua lỗ. Có thể khảo sát kĩ thị hiếu, khác biệt hoá món ăn hoặc tìm mặt bằng đông dân cư hơn.',
      },
      {
        id: 'case-b4-3',
        lessonId: 'bai-4',
        category: 'Đời sống',
        title: 'Găm hàng chờ giá tăng cao',
        scenario:
          'Thấy giá cả một mặt hàng thiết yếu trên thị trường có xu hướng tăng, bà Y quyết định giữ lại toàn bộ hàng hoá trong kho không bán ra để chờ giá tăng cao hơn nữa mới bán.',
        requirement: 'Nếu là người thân của bà Y, em sẽ khuyên bà như thế nào?',
        hint: 'Phân tích tác động của hành vi đầu cơ, găm hàng đến thị trường và đạo đức/pháp luật kinh doanh.',
        referenceAnswer:
          'Em sẽ khuyên bà Y không nên găm hàng. Hành vi găm hàng gây khan hiếm giả tạo, đẩy giá lên cao bất hợp lí làm ảnh hưởng đời sống người dân, là hành vi vi phạm quy định quản lí thị trường (đầu cơ, găm hàng) và có thể bị xử phạt, đồng thời tiềm ẩn rủi ro nếu giá đột ngột giảm.',
      },
    ],
  },
  {
    id: 'bai-5',
    number: 5,
    title: 'Bài 5: Ngân sách nhà nước',
    topicId: 'cd-3',
    topicTitle: 'Chủ đề 3: Ngân sách nhà nước và thuế',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 28,
    hasContent: true,
    objectives: [
      'Nêu được khái niệm ngân sách nhà nước, đặc điểm và vai trò của ngân sách nhà nước.',
      'Nêu được quyền và nghĩa vụ của công dân trong việc thực hiện pháp luật về ngân sách nhà nước.',
      'Ủng hộ những hành vi chấp hành và phê phán những hành vi vi phạm pháp luật về ngân sách nhà nước.',
    ],
    keyContent: [
      {
        heading: '1. Khái niệm, đặc điểm và cơ cấu ngân sách nhà nước',
        points: [
          'Khái niệm: Ngân sách nhà nước là toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định do cơ quan nhà nước có thẩm quyền quyết định để bảo đảm thực hiện các chức năng, nhiệm vụ của Nhà nước.',
          'Quốc hội quyết định dự toán và phê chuẩn quyết toán ngân sách nhà nước hằng năm (năm ngân sách từ 01/01 đến 31/12 dương lịch). Hệ thống gồm ngân sách trung ương và ngân sách địa phương.',
          'Theo Điều 5 Luật Ngân sách nhà nước năm 2025: Thu ngân sách gồm thu từ thuế, lệ phí, phí dịch vụ công, viện trợ không hoàn lại, đóng góp tự nguyện và khoản thu khác; Chi ngân sách gồm chi đầu tư phát triển, chi dự trữ quốc gia, chi thường xuyên, chi trả nợ lãi, chi viện trợ và khoản chi khác.',
          'Đặc điểm: (1) Mang tính pháp lí cao (theo Luật Ngân sách nhà nước); (2) Nhà nước là đại diện chủ sở hữu và chủ thể duy nhất quyết định thu, chi; (3) Hướng tới giải quyết các quan hệ lợi ích chung trong xã hội; (4) Thu, chi thực hiện theo nguyên tắc không hoàn trả trực tiếp.',
        ],
      },
      {
        heading: '2. Vai trò của ngân sách nhà nước',
        points: [
          'Bảo đảm hoạt động của bộ máy nhà nước, quốc phòng, an ninh và cung cấp các dịch vụ công thiết yếu.',
          'Là công cụ quản lí và điều tiết kinh tế vĩ mô (tác động tổng cầu, ổn định thị trường, kiểm soát lạm phát, định hướng phát triển ngành, vùng trọng điểm).',
          'Là công cụ bảo đảm an sinh xã hội và ứng phó rủi ro (lập quỹ dự trữ, dự phòng chống thiên tai, dịch bệnh; giảm nghèo, hỗ trợ đối tượng chính sách).',
          'Thúc đẩy đối ngoại và hội nhập kinh tế quốc tế.',
        ],
      },
      {
        heading: '3. Quyền và nghĩa vụ của công dân về ngân sách nhà nước (Điều 35 Luật NSNN 2025)',
        points: [
          'Quyền của công dân: Được sử dụng hàng hoá, dịch vụ công cộng và hỗ trợ từ ngân sách nhà nước; được cung cấp thông tin, tham gia giám sát cộng đồng về tài chính – ngân sách theo quy định pháp luật.',
          'Nghĩa vụ của công dân: Nộp đầy đủ, đúng hạn các khoản thuế, phí, lệ phí và khoản phải nộp khác; sử dụng các khoản trợ cấp, đầu tư từ ngân sách đúng mục đích, đúng chế độ, tiết kiệm, hiệu quả.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Ngân sách nhà nước',
        definition:
          'Toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định do cơ quan nhà nước có thẩm quyền quyết định để bảo đảm thực hiện các chức năng, nhiệm vụ của Nhà nước.',
      },
      {
        term: 'Nguyên tắc không hoàn trả trực tiếp',
        definition:
          'Người dân đóng góp (thuế, phí...) vào ngân sách nhà nước không được hoàn trả trực tiếp ngang giá cho từng cá nhân mà được hưởng thụ gián tiếp qua công trình công cộng, an sinh xã hội.',
      },
    ],
    examples: [
      'Các tỉnh miền núi sử dụng nguồn ngân sách nhà nước để làm đường giao thông, kéo điện lưới quốc gia, xây dựng trường học, cơ sở y tế.',
      'Ngư dân xã Q vay vốn ưu đãi hỗ trợ từ ngân sách để đóng tàu công suất lớn vươn khơi, sử dụng đúng mục đích và trả nợ, đóng thuế đầy đủ.',
      'Chính phủ tạm ứng 8.000 tỉ đồng cho Quỹ bình ổn giá xăng dầu khi thị trường năng lượng biến động; Nghị định 116 hỗ trợ học phí và 3,63 triệu đồng/tháng sinh hoạt phí cho sinh viên sư phạm.',
    ],
    remember: [
      'Ngân sách nhà nước thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí.',
      'Công dân có quyền hưởng thụ dịch vụ công, giám sát cộng đồng về ngân sách và có nghĩa vụ đóng góp đầy đủ, sử dụng vốn ngân sách đúng mục đích.',
    ],
    selfCheck: [
      {
        id: 'b5-sc-1',
        question: 'Nhận định "Chính phủ là chủ thể duy nhất có quyền sở hữu và sử dụng ngân sách nhà nước" đúng hay sai?',
        answer: 'Sai. Ngân sách nhà nước thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lí; Quốc hội là cơ quan quyết định dự toán và phê chuẩn quyết toán ngân sách.',
      },
      {
        id: 'b5-sc-2',
        question: 'Khoản đóng góp của người dân vào ngân sách có được hoàn trả trực tiếp cho từng cá nhân không? Vì sao?',
        answer: 'Không. Hoạt động thu, chi ngân sách thực hiện theo nguyên tắc không hoàn trả trực tiếp; người dân được hưởng thụ gián tiếp thông qua dịch vụ công cộng, y tế, giáo dục, hạ tầng và an sinh xã hội.',
      },
    ],
    keywords: ['Ngân sách nhà nước', 'Ngân sách trung ương', 'Ngân sách địa phương', 'Không hoàn trả trực tiếp', 'An sinh xã hội'],
    mindMapBranches: [
      { title: 'Khái niệm & Đặc điểm', children: ['Dự toán & thực hiện định kì (1 năm)', 'Tính pháp lí cao', 'Không hoàn trả trực tiếp', 'NS Trung ương & Địa phương'] },
      { title: 'Vai trò', children: ['Duy trì bộ máy & dịch vụ công', 'Điều tiết kinh tế vĩ mô', 'An sinh xã hội, ứng phó rủi ro', 'Thúc đẩy đối ngoại'] },
      { title: 'Quyền & Nghĩa vụ công dân', children: ['Hưởng dịch vụ công, giám sát', 'Nộp thuế/phí đúng hạn', 'Dùng vốn hỗ trợ đúng mục đích'] },
    ],
    cases: [
      {
        id: 'case-b5-1',
        lessonId: 'bai-5',
        category: 'Pháp luật',
        title: 'Đưa người thân có điều kiện tốt vào danh sách hỗ trợ lũ lụt',
        scenario:
          'Là cán bộ xã, ông M đã đưa em trai mình là ông N (người có điều kiện kinh tế tốt hơn nhiều hộ khác) vào danh sách nhận tiền hỗ trợ của Chính phủ dành cho người dân vùng bão lũ. Chị P phát hiện và phản đối.',
        requirement: 'Ai thực hiện đúng, ai vi phạm pháp luật về ngân sách nhà nước? Vì sao?',
        hint: 'Liên hệ phần Luyện tập 3a trang 33 SGK và nguyên tắc sử dụng ngân sách minh bạch, đúng đối tượng.',
        referenceAnswer:
          'Ông M đã vi phạm pháp luật về quản lí, sử dụng ngân sách nhà nước (lợi dụng chức vụ đưa sai đối tượng, sử dụng ngân sách không đúng mục đích). Chị P thực hiện đúng quyền giám sát cộng đồng của công dân về tài chính – ngân sách.',
      },
      {
        id: 'case-b5-2',
        lessonId: 'bai-5',
        category: 'Pháp luật',
        title: 'Từ chối giải trình công khai khoản thu chi của xã',
        scenario:
          'Do phải nộp nhiều khoản thu bất hợp lí không đúng quy định, người dân xã X yêu cầu cán bộ xã giải trình công khai các khoản thu chi. Cán bộ xã trả lời rằng họ không có nghĩa vụ giải trình trừ khi cấp trên yêu cầu.',
        requirement: 'Cách trả lời của cán bộ xã X đúng hay sai theo quy định về ngân sách nhà nước?',
        hint: 'Đối chiếu Điều 35 Luật NSNN 2025 về quyền được cung cấp thông tin, giám sát cộng đồng của công dân.',
        referenceAnswer:
          'Cách trả lời của cán bộ xã X là sai và vi phạm pháp luật. Theo quy định của Luật Ngân sách nhà nước, công dân có quyền được cung cấp thông tin, tham gia giám sát cộng đồng về tài chính – ngân sách, nên chính quyền xã có trách nhiệm công khai, minh bạch và giải trình trước nhân dân.',
      },
      {
        id: 'case-b5-3',
        lessonId: 'bai-5',
        category: 'Kinh tế',
        title: 'Phân biệt chính sách ngân sách và chính sách doanh nghiệp',
        scenario:
          'Trong năm 2025, Chính phủ tạm ứng 8.000 tỉ đồng cho Quỹ bình ổn xăng dầu; đồng thời một công ty cổ phần may mặc tăng lương, thưởng cuối năm để giữ chân người lao động.',
        requirement: 'Hoạt động nào phản ánh vai trò của ngân sách nhà nước? Giải thích rõ.',
        hint: 'Xác định chủ thể chi và nguồn tiền từ ngân sách công hay quỹ doanh nghiệp tư nhân.',
        referenceAnswer:
          'Hoạt động Chính phủ tạm ứng 8.000 tỉ đồng cho Quỹ bình ổn xăng dầu phản ánh vai trò điều tiết kinh tế vĩ mô, bình ổn giá cả của ngân sách nhà nước. Còn việc công ty cổ phần may mặc tăng lương, thưởng là hoạt động phân phối thu nhập nội bộ doanh nghiệp, không phải chi ngân sách nhà nước.',
      },
    ],
  },
  {
    id: 'bai-6',
    number: 6,
    title: 'Bài 6: Thuế',
    topicId: 'cd-3',
    topicTitle: 'Chủ đề 3: Ngân sách nhà nước và thuế',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 34,
    hasContent: true,
    objectives: [
      'Nêu được khái niệm thuế và giải thích được vì sao Nhà nước phải thu thuế.',
      'Nêu được một số loại thuế phổ biến.',
      'Nêu được quyền và nghĩa vụ của công dân trong việc thực hiện pháp luật về thuế.',
      'Ủng hộ hành vi chấp hành và phê phán hành vi vi phạm pháp luật về thuế.',
    ],
    keyContent: [
      {
        heading: '1. Khái niệm và vai trò của thuế',
        points: [
          'Theo khoản 1 Điều 4 Luật Quản lí thuế năm 2025: Thuế là một khoản phải nộp ngân sách nhà nước bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh, cá nhân, cá nhân kinh doanh theo quy định của các luật thuế.',
          'Vai trò của thuế: (1) Là nguồn thu chính của ngân sách nhà nước (chiếm hơn 86% tổng thu giai đoạn 2021–2025); (2) Là công cụ quan trọng để Nhà nước điều tiết thị trường, hướng dẫn tiêu dùng tích cực và bảo vệ thị trường trong nước; (3) Góp phần điều tiết thu nhập, thực hiện công bằng xã hội.',
        ],
      },
      {
        heading: '2. Một số loại thuế phổ biến: Thuế trực thu và Thuế gián thu',
        points: [
          'Thuế trực thu là loại thuế đánh trực tiếp vào thu nhập hoặc tài sản của tổ chức, cá nhân (người nộp thuế đồng thời là người chịu thuế). Gồm: Thuế thu nhập doanh nghiệp (theo Điều 10 Luật Thuế TNDN 2025: 15% nếu doanh thu ≤ 3 tỉ/năm; 17% nếu trên 3–50 tỉ/năm; 20% nếu trên 50 tỉ/năm), Thuế sử dụng đất phi nông nghiệp (thuế suất 0,03%), Thuế thu nhập cá nhân (theo Luật Thuế TNCN 2025 có hiệu lực từ 01/7/2026: giảm trừ bản thân 15,5 triệu/tháng, người phụ thuộc 6,2 triệu/tháng, biểu thuế luỹ tiến 5 bậc từ 5% đến 35%).',
          'Thuế gián thu là loại thuế đánh gián tiếp vào thu nhập và tài sản của người chịu thuế thông qua giá cả hàng hoá, dịch vụ (người nộp thuế thay mặt người tiêu dùng nộp cho Nhà nước; người mua hàng là người chịu thuế). Gồm: Thuế giá trị gia tăng (VAT), Thuế tiêu thụ đặc biệt (thuốc lá, rượu bia, ô tô, casino...), Thuế bảo vệ môi trường (xăng dầu...).',
        ],
      },
      {
        heading: '3. Quyền và nghĩa vụ của công dân trong thực hiện pháp luật về thuế (Điều 37 Luật Quản lí thuế 2025)',
        points: [
          'Quyền: Được hỗ trợ, hướng dẫn thực hiện nộp thuế; cung cấp thông tin, tài liệu; tra cứu, sử dụng chứng từ điện tử; kí hợp đồng đại lí thuế; hưởng lợi ích từ thuế qua hàng hoá, dịch vụ công cộng.',
          'Nghĩa vụ: Đăng kí thuế, sử dụng mã số thuế; khai thuế chính xác, trung thực, đầy đủ, đúng hạn; nộp đầy đủ, đúng hạn tiền thuế và khoản phải nộp khác.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Thuế',
        definition:
          'Khoản phải nộp ngân sách nhà nước bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh, cá nhân theo quy định của các luật thuế.',
      },
      {
        term: 'Thuế trực thu',
        definition: 'Loại thuế đánh trực tiếp vào thu nhập hoặc tài sản; người nộp thuế đồng thời là người chịu thuế (thuế TNDN, TNCN, sử dụng đất phi nông nghiệp).',
      },
      {
        term: 'Thuế gián thu',
        definition: 'Loại thuế đánh gián tiếp qua giá cả hàng hoá, dịch vụ; người sản xuất/kinh doanh nộp thay cho người tiêu dùng là người chịu thuế (VAT, tiêu thụ đặc biệt, bảo vệ môi trường).',
      },
    ],
    examples: [
      'Doanh nghiệp T.H tổng doanh thu trên 50 tỉ đồng/năm nộp thuế TNDN mức 20%; diện tích đất phi nông nghiệp 2.000 m² giá 5 triệu/m² nộp thuế 0,03% = 3 triệu đồng/năm.',
      'Quốc hội thông qua Luật Thuế tiêu thụ đặc biệt năm 2025 nâng thuế thuốc lá (thuế suất 75% và bổ sung thuế tuyệt đối từ 01/01/2027) nhằm vừa giảm tỉ lệ hút thuốc bảo vệ sức khoẻ, vừa tăng ngân sách.',
      'Cá nhân N.T.T.H bán hàng trực tuyến phát sinh doanh thu 843 tỉ đồng nhưng không kê khai, trốn thuế hơn 12,5 tỉ đồng đã bị cơ quan công an khởi tố, xử lí.',
    ],
    remember: [
      'Thuế là khoản nộp BẮT BUỘC (không phải tự nguyện) và là nguồn thu chủ yếu của ngân sách nhà nước.',
      'Phân biệt rõ thuế trực thu (người nộp = người chịu) và thuế gián thu (tính vào giá bán, người tiêu dùng chịu).',
    ],
    selfCheck: [
      {
        id: 'b6-sc-1',
        question: 'Điểm khác biệt cơ bản nhất giữa thuế trực thu và thuế gián thu là gì?',
        answer: 'Ở thuế trực thu, người nộp thuế đồng thời là người chịu thuế (đánh thẳng vào thu nhập/tài sản). Ở thuế gián thu, người nộp thuế (doanh nghiệp) và người chịu thuế (người tiêu dùng) không đồng thời là một.',
      },
      {
        id: 'b6-sc-2',
        question: 'Theo Luật Thuế TNDN 2025, doanh nghiệp ngành nghề phổ thông có doanh thu không quá 3 tỉ đồng/năm chịu thuế suất bao nhiêu?',
        answer: 'Chịu mức thuế suất 15%.',
      },
    ],
    keywords: ['Thuế', 'Thuế trực thu', 'Thuế gián thu', 'Thuế TNCN', 'Thuế TNDN', 'Thuế GTGT (VAT)', 'Nghĩa vụ nộp thuế'],
    mindMapBranches: [
      { title: 'Khái niệm & Vai trò', children: ['Khoản nộp bắt buộc vào NSNN', 'Nguồn thu chính (>86%)', 'Điều tiết thị trường & thu nhập'] },
      { title: 'Thuế trực thu', children: ['Thuế TNDN (15%-20%)', 'Thuế TNCN (luỹ tiến 5%-35%)', 'Thuế sử dụng đất phi NN (0,03%)'] },
      { title: 'Thuế gián thu', children: ['Thuế GTGT (VAT)', 'Thuế tiêu thụ đặc biệt', 'Thuế bảo vệ môi trường'] },
      { title: 'Quyền & Nghĩa vụ', children: ['Được hướng dẫn, tra cứu', 'Đăng kí, kê khai trung thực', 'Nộp thuế đầy đủ, đúng hạn'] },
    ],
    cases: [
      {
        id: 'case-b6-1',
        lessonId: 'bai-6',
        category: 'Pháp luật',
        title: 'Chuyển tiền thanh toán công ty qua tài khoản cá nhân để trốn thuế',
        scenario:
          'Giám đốc công ty A chỉ đạo nhân viên sử dụng tài khoản ngân hàng cá nhân của người thân nhận tiền thanh toán sản phẩm từ khách hàng thay cho tài khoản công ty nhằm giấu doanh thu, giảm số thuế phải nộp.',
        requirement: 'Em nhận xét thế nào về hành vi của Giám đốc công ty A?',
        hint: 'Đối chiếu nghĩa vụ khai báo chính xác, trung thực doanh thu và nghĩa vụ nộp thuế.',
        referenceAnswer:
          'Hành vi của Giám đốc công ty A là vi phạm nghiêm trọng pháp luật về thuế (hành vi trốn thuế, che giấu doanh thu). Công dân và doanh nghiệp có nghĩa vụ kê khai trung thực, đầy đủ và nộp thuế đúng quy định; hành vi này sẽ bị truy thu thuế, phạt hành chính hoặc truy cứu trách nhiệm hình sự.',
      },
      {
        id: 'case-b6-2',
        lessonId: 'bai-6',
        category: 'Kinh tế',
        title: 'Thu nhập từ viết phần mềm và game trực tuyến',
        scenario:
          'Chị K cùng nhóm bạn viết phần mềm, tải game lên mạng, mỗi năm thu về hàng tỉ đồng. Chị K chủ động đến cơ quan thuế đăng kí, kê khai đầy đủ và nộp thuế theo quy định, dù một số người khuyên nên giấu bớt thu nhập.',
        requirement: 'Việc làm của chị K thể hiện ý thức thực hiện pháp luật về thuế như thế nào?',
        hint: 'Liên hệ quyền và nghĩa vụ công dân khi có thu nhập chịu thuế từ kinh doanh số.',
        referenceAnswer:
          'Chị K đã chấp hành nghiêm chỉnh pháp luật về thuế, thể hiện trách nhiệm công dân gương mẫu trong nền kinh tế số: tự giác đăng kí mã số thuế, kê khai trung thực và nộp đầy đủ thuế từ nguồn thu nhập hợp pháp trên mạng.',
      },
      {
        id: 'case-b6-3',
        lessonId: 'bai-6',
        category: 'Đời sống',
        title: 'Giải đáp thắc mắc: Vì sao người thu nhập cao phải đóng thuế TNCN?',
        scenario:
          'Bạn M băn khoăn: "Ai làm nhiều hưởng nhiều, làm ít hưởng ít. Người có thu nhập cao hơn là do họ làm việc nhiều hơn. Vậy vì sao người thu nhập cao lại phải nộp thuế thu nhập cá nhân?".',
        requirement: 'Em hãy vận dụng kiến thức về vai trò của thuế để giải thích cho bạn M hiểu.',
        hint: 'Liên hệ vai trò điều tiết thu nhập, thực hiện công bằng xã hội và xây dựng dịch vụ công cộng.',
        referenceAnswer:
          'Người có thu nhập cao cũng được hưởng hạ tầng, an ninh, giáo dục, môi trường kinh doanh do Nhà nước và cộng đồng tạo dựng để phát triển. Thuế thu nhập cá nhân giúp Nhà nước điều tiết một phần thu nhập từ người có khả năng đóng góp cao để đầu tư lại cho an sinh xã hội, hỗ trợ người yếu thế và rút ngắn khoảng cách giàu nghèo, bảo đảm công bằng xã hội.',
      },
    ],
  },
  {
    id: 'bai-7',
    number: 7,
    title: 'Bài 7: Sản xuất kinh doanh và các mô hình sản xuất kinh doanh',
    topicId: 'cd-4',
    topicTitle: 'Chủ đề 4: Sản xuất kinh doanh và các mô hình sản xuất kinh doanh',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 43,
    hasContent: true,
    objectives: [
      'Nêu được vai trò của sản xuất kinh doanh.',
      'Nhận biết được một số mô hình sản xuất kinh doanh và đặc điểm của nó.',
      'Lựa chọn được mô hình sản xuất kinh doanh phù hợp với bản thân.',
    ],
    keyContent: [
      {
        heading: '1. Khái niệm và vai trò của sản xuất kinh doanh',
        points: [
          'Kinh doanh là việc thực hiện liên tục một, một số hoặc tất cả công đoạn từ đầu tư, sản xuất, tiêu thụ sản phẩm hoặc cung ứng dịch vụ trên thị trường nhằm mục đích thu được lợi nhuận.',
          'Sản xuất kinh doanh là hoạt động sản xuất ra sản phẩm hàng hoá/dịch vụ để đáp ứng nhu cầu của thị trường, nhằm mục đích thu được lợi nhuận.',
          'Vai trò: Là hoạt động kinh tế cơ bản của con người, làm ra hàng hoá/dịch vụ đáp ứng đầy đủ, kịp thời nhu cầu xã hội; tạo việc làm, thu nhập cho người lao động, gia đình và chủ thể kinh doanh; đóng góp phát triển kinh tế – xã hội địa phương và đất nước.',
        ],
      },
      {
        heading: '2. Mô hình hộ sản xuất kinh doanh và hợp tác xã',
        points: [
          'Hộ sản xuất kinh doanh: Quy mô nhỏ do một cá nhân hoặc các thành viên trong hộ gia đình đăng kí thành lập, chịu trách nhiệm bằng toàn bộ tài sản của mình. Ưu điểm: gọn nhẹ, dễ tạo việc làm. Hạn chế: khó huy động vốn lớn, khó đáp ứng khách hàng lớn.',
          'Hợp tác xã: Tổ chức kinh tế tập thể, đồng sở hữu, có tư cách pháp nhân, do ít nhất 5 thành viên chính thức tự nguyện thành lập hợp tác tương trợ lẫn nhau (quản lí bình đẳng, dân chủ).',
          'Liên hiệp hợp tác xã: Tổ chức kinh tế tập thể do ít nhất 3 hợp tác xã là thành viên chính thức tự nguyện thành lập.',
        ],
      },
      {
        heading: '3. Các mô hình doanh nghiệp',
        points: [
          'Doanh nghiệp tư nhân: Do 1 cá nhân làm chủ, không có tư cách pháp nhân, chịu trách nhiệm vô hạn bằng toàn bộ tài sản của mình; mỗi người chỉ được lập 1 DNTN, không được phát hành chứng khoán.',
          'Công ty hợp danh: Có ít nhất 2 thành viên là chủ sở hữu chung (thành viên hợp danh là cá nhân, chịu trách nhiệm bằng toàn bộ tài sản); có thể có thêm thành viên góp vốn (chỉ chịu trách nhiệm trong phạm vi vốn góp).',
          'Công ty TNHH một thành viên: Do 1 tổ chức hoặc 1 cá nhân làm chủ sở hữu; chịu trách nhiệm trong phạm vi số vốn điều lệ (ít rủi ro hơn DNTN).',
          'Công ty TNHH hai thành viên trở lên: Thành viên là tổ chức, cá nhân, số lượng không vượt quá 50; có tư cách pháp nhân, chịu trách nhiệm trong phạm vi số vốn góp, không được phát hành cổ phần.',
          'Công ty cổ phần: Vốn điều lệ chia thành nhiều phần bằng nhau gọi là cổ phần; tối thiểu 3 cổ đông và không hạn chế tối đa; có tư cách pháp nhân, được phát hành chứng khoán (cổ phiếu) huy động vốn.',
          'Doanh nghiệp nhà nước: Do Nhà nước thành lập hoặc nắm giữ 100% vốn điều lệ (TNHH 1TV) hoặc nắm giữ trên 50% vốn điều lệ / tổng số cổ phần có quyền biểu quyết.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Sản xuất kinh doanh',
        definition: 'Hoạt động sản xuất ra sản phẩm hàng hoá/dịch vụ để đáp ứng nhu cầu của thị trường, nhằm mục đích thu được lợi nhuận.',
      },
      {
        term: 'Hợp tác xã',
        definition: 'Tổ chức kinh tế tập thể, đồng sở hữu, có tư cách pháp nhân, do ít nhất 5 thành viên chính thức tự nguyện thành lập trên cơ sở tự chủ, bình đẳng, dân chủ.',
      },
      {
        term: 'Doanh nghiệp',
        definition: 'Tổ chức có tên riêng, có tài sản, có trụ sở giao dịch, được đăng kí thành lập theo pháp luật nhằm mục đích kinh doanh (có tính kinh doanh, tính hợp pháp, tính tổ chức).',
      },
    ],
    examples: [
      'Gia đình anh T cùng 8 hộ dân lập Hợp tác xã Đoàn Kết để áp dụng quy trình chuẩn mới và bao tiêu lúa ổn định.',
      'Anh Q thành lập doanh nghiệp tư nhân X kinh doanh điện tử gia dụng, chịu trách nhiệm vô hạn; sau đó hợp tác với anh T lập Công ty hợp danh QT.',
      'Công ty TNHH 1TV của anh N (vốn 5 tỉ) nhận thêm 4 tỉ đồng từ 4 người bạn, chuyển đổi thành Công ty TNHH 2TV trở lên (vốn 9 tỉ).',
      'Doanh nghiệp nhà nước K cổ phần hoá nhưng Nhà nước vẫn giữ 54% vốn điều lệ thì vẫn là doanh nghiệp nhà nước.',
    ],
    remember: [
      'Các mô hình phổ biến gồm: Hộ kinh doanh, Hợp tác xã / Liên hiệp HTX, và Doanh nghiệp (Tư nhân, Hợp danh, TNHH 1TV, TNHH 2TV+, Cổ phần, Doanh nghiệp Nhà nước).',
      'Lưu ý giới hạn thành viên: HTX ≥ 5 thành viên; Công ty TNHH 2TV+: 2 đến 50 thành viên; Công ty cổ phần: ≥ 3 cổ đông, không giới hạn tối đa.',
    ],
    selfCheck: [
      {
        id: 'b7-sc-1',
        question: 'Loại hình doanh nghiệp nào KHÔNG có tư cách pháp nhân và chủ doanh nghiệp chịu trách nhiệm vô hạn?',
        answer: 'Doanh nghiệp tư nhân (và thành viên hợp danh của công ty hợp danh cũng chịu trách nhiệm bằng toàn bộ tài sản, nhưng công ty hợp danh vẫn có tư cách pháp nhân; còn doanh nghiệp tư nhân không có tư cách pháp nhân).',
      },
      {
        id: 'b7-sc-2',
        question: 'So sánh giới hạn thành viên và khả năng phát hành cổ phần giữa Công ty TNHH hai thành viên trở lên và Công ty cổ phần.',
        answer: 'Công ty TNHH 2TV+ có từ 2 đến không quá 50 thành viên và không được phát hành cổ phần. Công ty cổ phần có tối thiểu 3 cổ đông, không hạn chế tối đa và được quyền phát hành cổ phần.',
      },
    ],
    keywords: ['Hộ kinh doanh', 'Hợp tác xã', 'Doanh nghiệp tư nhân', 'Công ty hợp danh', 'Công ty TNHH', 'Công ty cổ phần'],
    mindMapBranches: [
      { title: 'Hộ & Tập thể', children: ['Hộ sản xuất kinh doanh (nhỏ lẻ)', 'Hợp tác xã (≥ 5 thành viên)', 'Liên hiệp HTX (≥ 3 HTX)'] },
      { title: 'Doanh nghiệp trách nhiệm vô hạn', children: ['Doanh nghiệp tư nhân (1 cá nhân)', 'Công ty hợp danh (≥ 2 TV hợp danh)'] },
      { title: 'Doanh nghiệp trách nhiệm hữu hạn', children: ['TNHH 1 thành viên', 'TNHH 2–50 thành viên', 'Công ty cổ phần (≥ 3 cổ đông)', 'Doanh nghiệp nhà nước (>50% hoặc 100% vốn NN)'] },
    ],
    cases: [
      {
        id: 'case-b7-1',
        lessonId: 'bai-7',
        category: 'Kinh tế',
        title: 'Mở rộng chuỗi 3 cửa hàng của bà C',
        scenario:
          'Từ một cửa hàng kinh doanh tại nhà theo mô hình hộ kinh doanh của hai vợ chồng, sau 5 năm bà C mở rộng thành chuỗi 3 cửa hàng và phải thuê thêm 10 nhân công. Bà C muốn chuyển đổi sang mô hình kinh doanh mới.',
        requirement: 'Bà C nên chọn mô hình kinh doanh nào cho phù hợp? Vì sao?',
        hint: 'So sánh quy mô, khả năng chịu trách nhiệm hữu hạn và cơ cấu nhân sự của mô hình doanh nghiệp.',
        referenceAnswer:
          'Bà C nên chuyển sang mô hình Doanh nghiệp (như Công ty TNHH một thành viên do bà làm chủ, hoặc Công ty TNHH hai thành viên trở lên nếu muốn vợ chồng cùng đứng tên góp vốn). Mô hình này giúp bà có tư cách pháp nhân, dễ kí hợp đồng lớn, tuyển dụng mở rộng và chỉ chịu trách nhiệm hữu hạn trong phạm vi vốn điều lệ thay vì toàn bộ tài sản gia đình.',
      },
      {
        id: 'case-b7-2',
        lessonId: 'bai-7',
        category: 'Pháp luật',
        title: 'Công ty TNHH vượt quá 50 thành viên',
        scenario:
          'Công ty X là công ty trách nhiệm hữu hạn hiện đang có 46 thành viên. Trong thời gian tới, theo đà phát triển, số lượng thành viên dự kiến sẽ tăng vượt quá 50 người.',
        requirement: 'Nếu số thành viên vượt quá 50 thì mô hình hiện tại còn phù hợp không? Nên chuyển đổi sang mô hình nào?',
        hint: 'Kiểm tra điều kiện số lượng thành viên tối đa của Công ty TNHH 2 thành viên trở lên.',
        referenceAnswer:
          'Nếu vượt quá 50 thành viên thì không còn phù hợp với quy định của Công ty TNHH hai thành viên trở lên (tối đa 50 thành viên). Công ty X cần chuyển đổi sang mô hình Công ty cổ phần (không hạn chế số lượng cổ đông tối đa và dễ dàng huy động vốn rộng rãi).',
      },
      {
        id: 'case-b7-3',
        lessonId: 'bai-7',
        category: 'Đời sống',
        title: 'Liên kết nông hộ chống ép giá đầu ra',
        scenario:
          'Nhiều hộ trồng rau sạch ở một xã sản xuất manh mún, thiếu máy móc bảo quản và thường xuyên bị thương lái ép giá khi vào vụ thu hoạch rộ.',
        requirement: 'Theo em, các hộ nông dân nên liên kết theo mô hình kinh tế nào để khắc phục tình trạng trên?',
        hint: 'Liên hệ câu chuyện Hợp tác xã Đoàn Kết ở trang 45 SGK.',
        referenceAnswer:
          'Các hộ nên tự nguyện liên kết thành lập Hợp tác xã (tối thiểu 5 thành viên) để cùng chia sẻ kĩ thuật chuẩn, mua chung vật tư giá tốt, đầu tư kho bảo quản và đứng ra kí hợp đồng bao tiêu ổn định với siêu thị, doanh nghiệp.',
      },
    ],
  },
  {
    id: 'bai-8',
    number: 8,
    title: 'Bài 8: Tín dụng và vai trò của tín dụng trong đời sống',
    topicId: 'cd-5',
    topicTitle: 'Chủ đề 5: Tín dụng và cách sử dụng các dịch vụ tín dụng trong đời sống',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 53,
    hasContent: true,
    objectives: [
      'Nêu được khái niệm, đặc điểm và vai trò của tín dụng.',
      'Nhận biết được những vai trò tích cực của tín dụng đối với đời sống của bản thân, gia đình.',
    ],
    keyContent: [
      {
        heading: '1. Khái niệm và đặc điểm của tín dụng',
        points: [
          'Tín dụng là khái niệm thể hiện quan hệ kinh tế giữa chủ thể sở hữu (người cho vay) và chủ thể sử dụng nguồn vốn nhàn rỗi (người vay) theo nguyên tắc hoàn trả có kì hạn cả vốn gốc và lãi.',
          'Đặc điểm cơ bản: (1) Dựa trên sự tin tưởng (người cho vay chỉ cấp tín dụng khi tin tưởng người vay dùng vốn đúng mục đích, hiệu quả và có khả năng trả nợ đúng hạn); (2) Có tính tạm thời (chỉ là nhượng quyền sử dụng tạm thời một lượng vốn trong thời hạn nhất định, KHÔNG phải chuyển quyền sở hữu); (3) Có tính hoàn trả cả gốc lẫn lãi vô điều kiện khi đến thời hạn.',
        ],
      },
      {
        heading: '2. Vai trò của tín dụng',
        points: [
          'Góp phần tăng lượng vốn đầu tư và hiệu quả đầu tư thông qua luân chuyển nguồn vốn tạm thời nhàn rỗi đến nơi cần vốn, đồng thời đòi hỏi người vay sử dụng vốn hiệu quả.',
          'Là công cụ điều tiết kinh tế – xã hội của Nhà nước (ví dụ chính sách trợ vốn tín dụng cho học sinh, sinh viên khó khăn...).',
          'Thúc đẩy sản xuất, lưu thông, tiêu dùng, tăng trưởng kinh tế và tạo việc làm, nâng cao đời sống nhân dân (như vốn đóng tàu vươn khơi bám biển...).',
        ],
      },
    ],
    concepts: [
      {
        term: 'Tín dụng',
        definition:
          'Quan hệ kinh tế giữa người cho vay (chủ thể sở hữu vốn) và người vay (chủ thể sử dụng nguồn vốn nhàn rỗi) theo nguyên tắc hoàn trả có kì hạn cả vốn gốc và lãi.',
      },
      {
        term: 'Tính tạm thời của tín dụng',
        definition: 'Người cho vay chỉ nhượng quyền sử dụng tạm thời lượng vốn trong thời hạn nhất định, không chuyển giao quyền sở hữu.',
      },
    ],
    examples: [
      'Anh A có lịch sử trả nợ tốt nên được ngân hàng tin tưởng cho vay 100 triệu đồng trong 2 năm với lãi suất ưu đãi để thực hiện dự án trồng rau sạch.',
      'Chính sách tín dụng ưu đãi cho học sinh, sinh viên có hoàn cảnh khó khăn giúp các em hoàn thành khoá học đại học, có việc làm và trả nợ sau khi ra trường.',
      'Ngân hàng chính sách xã hội cho hộ nghèo vay vốn ưu đãi để tổ chức sản xuất kinh doanh.',
    ],
    remember: [
      '3 đặc điểm cốt lõi của tín dụng: Dựa trên sự tin tưởng – Có tính tạm thời – Có tính hoàn trả cả gốc lẫn lãi vô điều kiện.',
      'Cẩn trọng tránh "tín dụng đen" lãi suất cắt cổ, rủi ro pháp lí và mất an toàn tài chính.',
    ],
    selfCheck: [
      {
        id: 'b8-sc-1',
        question: 'Nhận định "Tín dụng là hoạt động người cho vay giao quyền sở hữu nguồn vốn cho người vay" đúng hay sai?',
        answer: 'Sai. Tín dụng chỉ là nhượng quyền SỬ DỤNG tạm thời một lượng vốn trong thời hạn nhất định, không phải chuyển giao quyền sở hữu.',
      },
      {
        id: 'b8-sc-2',
        question: 'Nêu 3 đặc điểm cơ bản của tín dụng.',
        answer: 'Dựa trên sự tin tưởng; Có tính tạm thời; Có tính hoàn trả cả gốc lẫn lãi vô điều kiện.',
      },
    ],
    keywords: ['Tín dụng', 'Chữ tín', 'Tính tạm thời', 'Hoàn trả gốc và lãi', 'Ngân hàng chính sách xã hội'],
    mindMapBranches: [
      { title: 'Khái niệm', children: ['Người cho vay ↔ Người vay', 'Hoàn trả có kì hạn gốc + lãi'] },
      { title: '3 Đặc điểm', children: ['Dựa trên sự tin tưởng', 'Tính tạm thời (nhượng quyền sử dụng)', 'Hoàn trả gốc và lãi vô điều kiện'] },
      { title: 'Vai trò', children: ['Tăng vốn & hiệu quả đầu tư', 'Công cụ điều tiết KT–XH của Nhà nước', 'Thúc đẩy sản xuất, tiêu dùng, việc làm'] },
    ],
    cases: [
      {
        id: 'case-b8-1',
        lessonId: 'bai-8',
        category: 'Pháp luật',
        title: 'Lời khuyên vay tiền ở quỹ "tín dụng đen"',
        scenario:
          'Bạn T khuyên bạn mình đến vay tiền ở một quỹ "tín dụng đen" quen biết vì cho rằng thủ tục nhanh chóng, đơn giản, không phức tạp như vay ở ngân hàng.',
        requirement: 'Nhận thức của bạn T đúng hay sai? Em hãy phân tích rủi ro của việc vay tín dụng đen.',
        hint: 'So sánh tín dụng chính thức tại ngân hàng và tín dụng đen phi pháp.',
        referenceAnswer:
          'Nhận thức của T là sai lầm và rất nguy hiểm. "Tín dụng đen" không phải tổ chức tín dụng hợp pháp, thường áp đặt lãi suất cắt cổ, điều khoản mập mờ và sử dụng biện pháp đòi nợ trái pháp luật, đẩy người vay vào cảnh nợ nần chồng chất. Cần vay tại các ngân hàng, tổ chức tín dụng chính thống.',
      },
      {
        id: 'case-b8-2',
        lessonId: 'bai-8',
        category: 'Đời sống',
        title: 'Gửi tiết kiệm ngân hàng hay cho hàng xóm vay lãi cao?',
        scenario:
          'Chị B có 100 triệu đồng định gửi tiết kiệm ngân hàng lãi suất 6,8%/năm. Biết bà T hàng xóm đang cần vay 100 triệu với lãi suất 10%/năm và muốn vay trực tiếp để khỏi làm thủ tục ngân hàng, chị B đang phân vân.',
        requirement: 'Theo em, chị B nên gửi tiền ở ngân hàng hay cho bà T vay? Vì sao?',
        hint: 'Đánh giá mức độ tin cậy, rủi ro mất vốn và tính pháp lí của hai lựa chọn.',
        referenceAnswer:
          'Chị B nên gửi tiền ở ngân hàng để đảm bảo an toàn. Dù lãi suất cho bà T vay cao hơn nhưng tiềm ẩn rủi ro rất lớn nếu bà T làm ăn thua lỗ không trả được nợ (thậm chí việc bà T ngại thủ tục ngân hàng cho thấy có thể không đủ điều kiện tín dụng). Ngân hàng có uy tín cao, được pháp luật bảo vệ và quản lí rủi ro chặt chẽ.',
      },
      {
        id: 'case-b8-3',
        lessonId: 'bai-8',
        category: 'Kinh tế',
        title: 'Vay vốn học đại học tại Ngân hàng Chính sách xã hội',
        scenario:
          'Bạn D vừa đỗ đại học nhưng gia đình khó khăn không đủ tiền đóng học phí. Bác hàng xóm khuyên gia đình nên vay vốn ở Ngân hàng Chính sách xã hội nhưng mẹ D lo ngại không trả được nợ ngay.',
        requirement: 'Nếu là D, em sẽ tìm hiểu và giải thích cho mẹ như thế nào để đưa ra quyết định đúng?',
        hint: 'Tham khảo chính sách tín dụng ưu đãi dành cho học sinh, sinh viên (thời điểm bắt đầu trả nợ sau khi ra trường).',
        referenceAnswer:
          'Nếu là D, em sẽ giải thích với mẹ rằng chương trình tín dụng sinh viên của Ngân hàng Chính sách xã hội có lãi suất ưu đãi và chỉ bắt đầu trả nợ sau khi em tốt nghiệp ra trường, có việc làm. Đây là cơ hội quý giúp em theo đuổi ước mơ đại học và tạo thu nhập tương lai để hoàn trả vốn vay.',
      },
    ],
  },
  {
    id: 'bai-9',
    number: 9,
    title: 'Bài 9: Dịch vụ tín dụng',
    topicId: 'cd-5',
    topicTitle: 'Chủ đề 5: Tín dụng và cách sử dụng các dịch vụ tín dụng trong đời sống',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 57,
    hasContent: true,
    objectives: [
      'Nhận biết và mô tả được đặc điểm một số dịch vụ tín dụng.',
      'Nhận biết được sự chênh lệch giữa chi phí sử dụng tiền mặt và mua tín dụng.',
      'Biết cách sử dụng có trách nhiệm một số dịch vụ tín dụng.',
    ],
    keyContent: [
      {
        heading: '1. Tín dụng ngân hàng',
        points: [
          'Tín dụng ngân hàng là việc ngân hàng chấp nhận để khách hàng sử dụng một lượng tiền vốn trong thời gian nhất định trên cơ sở lòng tin khách hàng có khả năng hoàn trả gốc và lãi khi đến hạn.',
          'Cho vay tín chấp: Dựa vào uy tín người vay, không cần tài sản bảo đảm; thủ tục đơn giản, số tiền ít, thời hạn ngắn, lãi suất khá cao.',
          'Cho vay thế chấp: Đòi hỏi người vay phải có tài sản thế chấp có giá trị tương đương (nhà đất, ô tô...); thủ tục phức tạp hơn, số tiền lớn, lãi suất phù hợp, thời gian dài.',
          'Cho vay trả góp: Xác định số lãi cộng với nợ gốc chia đều trả theo nhiều kì hạn hằng tháng; tổng chi phí cao hơn thanh toán một lần bằng tiền mặt.',
        ],
      },
      {
        heading: '2. Tín dụng thương mại',
        points: [
          'Là quan hệ tín dụng giữa các doanh nghiệp dưới hình thức mua bán chịu, mua bán trả chậm hay trả góp hàng hoá (như cung cấp nguyên vật liệu xi măng, gạch... cho xí nghiệp xây dựng ghi nợ). Đến hạn, doanh nghiệp mua hoàn trả gốc và lãi bằng tiền tệ.',
        ],
      },
      {
        heading: '3. Tín dụng tiêu dùng',
        points: [
          'Là quan hệ kinh tế giữa tổ chức tín dụng (ngân hàng, công ty tài chính) và người tiêu dùng nhằm thoả mãn nhu cầu mua sắm hàng hoá sinh hoạt; nguồn trả nợ là thu nhập người vay, món vay nhỏ, lãi suất thường cao.',
          'Dịch vụ cho vay trả góp của công ty tài chính: Người mua trả trước một phần (ví dụ 40%), phần còn lại trả góp hằng tháng kèm lãi.',
          'Thẻ tín dụng ngân hàng (credit card): Thẻ chi tiêu trước, trả tiền sau trong hạn mức tín dụng; có hạn quyết toán miễn lãi (ví dụ 40 ngày), nếu quá hạn phải chịu lãi cao và tích điểm tín dụng xấu.',
        ],
      },
      {
        heading: '4. Tín dụng nhà nước',
        points: [
          'Là hoạt động vay trả giữa Nhà nước với các tác nhân khác nhằm bù đắp thiếu hụt ngân sách, đầu tư công trình trọng điểm và hỗ trợ đối tượng khó khăn với lãi suất ưu đãi, phi lợi nhuận.',
          'Phát hành trái phiếu chính phủ (tín phiếu kho bạc, trái phiếu kho bạc, công trái xây dựng Tổ quốc): Kênh đầu tư an toàn, lãi suất ổn định.',
          'Tín dụng từ Ngân hàng Chính sách xã hội: Cho hộ nghèo và đối tượng chính sách (sinh viên khó khăn...) vay không vì mục đích lợi nhuận qua phương thức trực tiếp hoặc uỷ thác qua các Hội, Đoàn thể.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Cho vay tín chấp',
        definition: 'Hình thức cho vay dựa hoàn toàn vào uy tín của người vay, không cần tài sản bảo đảm.',
      },
      {
        term: 'Cho vay thế chấp',
        definition: 'Hình thức cho vay đòi hỏi người vay phải có tài sản bảo đảm có giá trị tương đương lượng vốn vay.',
      },
      {
        term: 'Tín dụng thương mại',
        definition: 'Quan hệ tín dụng giữa các doanh nghiệp dưới hình thức mua bán chịu, trả chậm hàng hoá.',
      },
      {
        term: 'Thẻ tín dụng (Credit card)',
        definition: 'Thẻ chi tiêu trước, trả tiền sau do ngân hàng phát hành trong phạm vi hạn mức được cấp.',
      },
    ],
    examples: [
      'Anh S là công chức thu nhập ổn định vay tín chấp 10 triệu đồng trong 1 năm mua xe máy; Chị N vay thế chấp 300 triệu sửa nhà bằng sổ đỏ.',
      'Chị C có lương 8 triệu/tháng được cấp thẻ tín dụng hạn mức 30 triệu, hạn quyết toán 40 ngày, hưởng hoàn tiền 6% khi mua sắm đúng hạn.',
      'Bạn A trúng tuyển đại học được gia đình đứng tên vay 1,5 triệu/tháng tại Ngân hàng Chính sách xã hội thông qua tổ tiết kiệm và xác nhận của UBND xã.',
    ],
    remember: [
      'Mua trả góp bằng tín dụng luôn phát sinh chi phí lãi suất cao hơn so với thanh toán một lần bằng tiền mặt (lãi tiền gửi thường thấp hơn lãi vay trả góp).',
      'Khi sử dụng mọi dịch vụ tín dụng, phải cung cấp thông tin trung thực và trả nợ gốc, lãi đúng hạn.',
    ],
    selfCheck: [
      {
        id: 'b9-sc-1',
        question: 'Khi nào nên vay tín chấp, khi nào nên vay thế chấp?',
        answer: 'Vay tín chấp phù hợp khi cần số tiền nhỏ, thời gian ngắn và có uy tín/thu nhập ổn định. Vay thế chấp phù hợp khi cần số tiền lớn, thời hạn dài, lãi suất thấp hơn và có tài sản hợp pháp bảo đảm.',
      },
      {
        id: 'b9-sc-2',
        question: 'Điểm khác biệt cơ bản giữa tín dụng ngân hàng và tín dụng thương mại là gì?',
        answer: 'Tín dụng ngân hàng do ngân hàng thực hiện với đối tượng cho vay là tiền vốn cho cá nhân/tổ chức. Tín dụng thương mại là quan hệ giữa các doanh nghiệp với đối tượng giao dịch là hàng hoá mua bán chịu/trả chậm.',
      },
    ],
    keywords: ['Tín chấp', 'Thế chấp', 'Trả góp', 'Tín dụng thương mại', 'Thẻ tín dụng', 'Trái phiếu chính phủ'],
    mindMapBranches: [
      { title: '1. Tín dụng ngân hàng', children: ['Cho vay tín chấp', 'Cho vay thế chấp', 'Cho vay trả góp'] },
      { title: '2. Tín dụng thương mại', children: ['Giữa các doanh nghiệp', 'Mua bán chịu / trả chậm hàng hoá'] },
      { title: '3. Tín dụng tiêu dùng', children: ['Vay trả góp công ty tài chính', 'Thẻ tín dụng (chi tiêu trước, trả sau)'] },
      { title: '4. Tín dụng nhà nước', children: ['Trái phiếu chính phủ', 'Ngân hàng Chính sách xã hội'] },
    ],
    cases: [
      {
        id: 'case-b9-1',
        lessonId: 'bai-9',
        category: 'Kinh tế',
        title: 'Kéo dài thời gian trả góp khi vay mua nhà',
        scenario:
          'Khi thoả thuận với ngân hàng vay trả góp để mua nhà, vợ chồng chị Y muốn kéo dài thời gian trả góp thật lâu để không bị sức ép phải trả khoản tiền lớn hằng tháng.',
        requirement: 'Em có lời khuyên gì cho vợ chồng chị Y về lợi ích và chi phí của lựa chọn này?',
        hint: 'Phân tích số tiền trả hằng tháng so với tổng số tiền lãi phải trả suốt kì hạn.',
        referenceAnswer:
          'Việc kéo dài thời gian trả góp giúp giảm áp lực tài chính hằng tháng, phù hợp nếu thu nhập hiện tại chưa cao. Tuy nhiên, thời gian càng dài thì tổng số tiền lãi phải trả cho ngân hàng càng lớn. Vợ chồng chị Y cần tính toán cân đối thu nhập và chọn thời hạn vừa sức nhưng không quá kéo dài gây tốn kém lãi.',
      },
      {
        id: 'case-b9-2',
        lessonId: 'bai-9',
        category: 'Kinh tế',
        title: 'Có đủ tiền mua nhà nhưng vẫn chọn mua trả góp',
        scenario:
          'Mặc dù đã có đủ tiền mặt để mua nhà nhưng vợ chồng anh chị Z vẫn chọn hình thức mua trả góp với mục đích giữ lại một khoản tiền lớn để đầu tư kinh doanh.',
        requirement: 'Em nhận xét thế nào về quyết định tài chính này của vợ chồng anh chị Z?',
        hint: 'So sánh tỉ suất sinh lời từ kinh doanh với lãi suất vay trả góp và rủi ro.',
        referenceAnswer:
          'Đây là quyết định sử dụng đòn bẩy tín dụng thông minh nếu hoạt động kinh doanh của anh chị mang lại tỉ suất lợi nhuận cao hơn lãi suất vay trả góp và có dòng tiền ổn định trả nợ hằng tháng. Tuy nhiên, cần dự phòng rủi ro kinh doanh để tránh mất khả năng thanh toán đúng hạn.',
      },
      {
        id: 'case-b9-3',
        lessonId: 'bai-9',
        category: 'Đời sống',
        title: 'Sử dụng thẻ tín dụng chi tiêu quá khả năng trả nợ',
        scenario:
          'Vừa đi làm và được cấp thẻ tín dụng hạn mức 30 triệu đồng, bạn P thoải mái mua sắm nhiều món đồ đắt tiền vượt xa mức lương 8 triệu/tháng và không thanh toán hết khi đến hạn quyết toán 40 ngày.',
        requirement: 'Hậu quả gì sẽ xảy ra với bạn P và bạn cần thay đổi cách dùng thẻ tín dụng như thế nào?',
        hint: 'Liên hệ đặc điểm và trách nhiệm khi dùng thẻ tín dụng ở trang 63 SGK.',
        referenceAnswer:
          'Khi không trả hết nợ đúng hạn quyết toán, bạn P sẽ bị tính mức lãi suất cao, phát sinh phí phạt và bị ghi nhận điểm tín dụng xấu, ảnh hưởng việc vay vốn sau này. P cần lập kế hoạch chi tiêu trong khả năng thu nhập, chỉ dùng thẻ như công cụ thanh toán tiện lợi và luôn thanh toán đầy đủ, đúng hạn.',
      },
    ],
  },
  {
    id: 'bai-10',
    number: 10,
    title: 'Bài 10: Lập kế hoạch tài chính cá nhân',
    topicId: 'cd-6',
    topicTitle: 'Chủ đề 6: Lập kế hoạch tài chính cá nhân',
    part: 'Phần một: Giáo dục Kinh tế',
    pageStart: 67,
    hasContent: true,
    objectives: [
      'Nêu được khái niệm kế hoạch tài chính cá nhân, các loại kế hoạch tài chính cá nhân và tầm quan trọng của việc lập kế hoạch tài chính cá nhân.',
      'Nhận biết được các bước lập kế hoạch tài chính cá nhân.',
      'Lập được kế hoạch tài chính của cá nhân và kiểm soát được tài chính cá nhân.',
    ],
    keyContent: [
      {
        heading: '1. Khái niệm và các loại kế hoạch tài chính cá nhân',
        points: [
          'Tài chính cá nhân là những vấn đề về thu nhập, chi tiêu, tiết kiệm,... của mỗi người.',
          'Kế hoạch tài chính cá nhân là bản kế hoạch thu chi giúp quản lí tiền bạc của cá nhân bao gồm các quyết định về thu nhập, chi tiêu, tiết kiệm, đầu tư,... để thực hiện mục tiêu tài chính của cá nhân.',
          'Phân loại theo thời gian (đối với học sinh): Ngắn hạn (dưới 3 tháng: cân đối thu chi, tiết kiệm món tiền nhỏ); Trung hạn (từ 3 đến 6 tháng); Dài hạn (từ 6 tháng trở lên: tích luỹ khoản tiền lớn cho dự định tương lai, kết hợp các mục tiêu ngắn/trung hạn).',
        ],
      },
      {
        heading: '2. Tầm quan trọng của việc lập kế hoạch tài chính cá nhân',
        points: [
          'Tính toán, cân nhắc dành các khoản chi phí cần thiết cho đời sống, học tập.',
          'Chủ động nắm chắc tình hình tài chính bản thân để điều chỉnh phù hợp.',
          'Duy trì chi tiêu lành mạnh, không lãng phí, không thâm hụt hay nợ nần, có tiền tiết kiệm thực hiện mục tiêu tương lai, tự chủ cuộc sống và được mọi người tôn trọng.',
        ],
      },
      {
        heading: '3. Các bước lập kế hoạch tài chính cá nhân (4 bước)',
        points: [
          'Bước 1: Xác định mục tiêu tài chính và thời hạn thực hiện (cân đối thu chi, mục tiêu tiết kiệm ngắn/trung/dài hạn phù hợp năng lực).',
          'Bước 2: Theo dõi và kiểm soát thu chi cá nhân (ghi chép đầy đủ khoản thu, tách bạch khoản chi thiết yếu – "những thứ cần" và chi không thiết yếu – "những thứ muốn"; không cắt giảm chi thiết yếu gây hại sức khoẻ, học tập).',
          'Bước 3: Thiết lập quy tắc thu chi cá nhân (ví dụ quy tắc 80/13/7 của bạn M: 80% chi thiết yếu, 13% chi phát sinh, 7% tiết kiệm; tăng thu nhưng không ảnh hưởng học tập).',
          'Bước 4: Tuân thủ kế hoạch tài chính cá nhân (kiên trì thực hiện, điều chỉnh bù đắp khi có khoản chi đột xuất, cập nhật khi thực tế thay đổi).',
        ],
      },
    ],
    concepts: [
      {
        term: 'Kế hoạch tài chính cá nhân',
        definition:
          'Bản kế hoạch thu chi giúp quản lí tiền bạc của cá nhân gồm các quyết định về thu nhập, chi tiêu, tiết kiệm, đầu tư nhằm thực hiện mục tiêu tài chính cá nhân.',
      },
      {
        term: 'Kế hoạch tài chính ngắn hạn',
        definition: 'Bản kế hoạch thu chi nhằm thực hiện mục tiêu tài chính trong thời gian dưới 3 tháng.',
      },
      {
        term: 'Kế hoạch tài chính trung hạn',
        definition: 'Bản kế hoạch thu chi nhằm thực hiện mục tiêu tài chính trong thời gian từ 3 đến 6 tháng.',
      },
      {
        term: 'Kế hoạch tài chính dài hạn',
        definition: 'Bản kế hoạch thu chi nhằm thực hiện mục tiêu tài chính quan trọng trong thời gian từ 6 tháng trở lên.',
      },
    ],
    examples: [
      'M đặt mục tiêu ngắn hạn tiết kiệm 200.000đ trong 20 ngày (10.000đ/ngày) cộng với 300.000đ có sẵn để mua bộ vợt cầu lông 500.000đ tặng sinh nhật em trai.',
      'Bạn M ở trọ có tổng thu 3.000.000đ/tháng (gia đình cho 2,5 triệu + làm thêm 500 nghìn), phân bổ theo quy tắc 80/13/7: 2.400.000đ chi thiết yếu (80%), 390.000đ chi phát sinh (13%) và 210.000đ tiết kiệm (7%).',
    ],
    remember: [
      '4 bước lập kế hoạch: (1) Xác định mục tiêu & thời hạn -> (2) Theo dõi, kiểm soát thu chi -> (3) Thiết lập quy tắc thu chi -> (4) Tuân thủ và điều chỉnh linh hoạt.',
      'Phân biệt rạch ròi "những thứ em cần" (chi thiết yếu) và "những thứ em muốn" (chi không thiết yếu); tuyệt đối không để việc làm thêm hay tiết kiệm quá mức ảnh hưởng đến sức khoẻ và việc học.',
    ],
    selfCheck: [
      {
        id: 'b10-sc-1',
        question: 'Thời hạn của kế hoạch tài chính cá nhân ngắn hạn, trung hạn và dài hạn ở lứa tuổi học sinh là bao lâu?',
        answer: 'Ngắn hạn: dưới 3 tháng; Trung hạn: từ 3 đến 6 tháng; Dài hạn: từ 6 tháng trở lên.',
      },
      {
        id: 'b10-sc-2',
        question: 'Vì sao không nên cắt giảm các khoản chi thiết yếu chỉ để tăng tiền tiết kiệm?',
        answer: 'Vì cắt giảm các khoản chi thiết yếu (ăn uống, học tập, sức khoẻ) sẽ ảnh hưởng xấu đến sức khoẻ và điều kiện học tập; tiết kiệm chủ yếu dựa trên cắt giảm khoản chi không thiết yếu.',
      },
    ],
    keywords: ['Tài chính cá nhân', 'Ngắn hạn', 'Trung hạn', 'Dài hạn', 'Chi thiết yếu', 'Quy tắc thu chi'],
    mindMapBranches: [
      { title: 'Phân loại', children: ['Ngắn hạn (< 3 tháng)', 'Trung hạn (3–6 tháng)', 'Dài hạn (≥ 6 tháng)'] },
      { title: 'Tầm quan trọng', children: ['Cân nhắc chi cần thiết', 'Chủ động tài chính', 'Không lãng phí, nợ nần, tự chủ'] },
      { title: '4 Bước thực hiện', children: ['B1: Xác định mục tiêu & thời hạn', 'B2: Theo dõi, kiểm soát thu chi', 'B3: Thiết lập quy tắc thu chi', 'B4: Tuân thủ & điều chỉnh'] },
    ],
    cases: [
      {
        id: 'case-b10-1',
        lessonId: 'bai-10',
        category: 'Đời sống',
        title: 'Chi tiêu mất kiểm soát trong ngày đầu tự quản lí tiền',
        scenario:
          'Bố đi làm xa, mẹ về quê chăm bà ốm nên T được giao quản lí 700.000 đồng để chi tiêu ăn uống cho hai anh em trong 1 tuần. Ngày đầu tiên, không nấu cơm mà đi ăn ngoài và mua món khoái khẩu nên tiêu hết 200.000 đồng. T lo lắng chỉ 3–4 ngày nữa sẽ hết tiền.',
        requirement: 'Nếu là T, em sẽ điều chỉnh kế hoạch chi tiêu trong 6 ngày còn lại như thế nào?',
        hint: 'Áp dụng bước 2, 3, 4 lập kế hoạch tài chính cá nhân: phân bổ số tiền còn lại 500.000đ cho 6 ngày, ưu tiên chi thiết yếu.',
        referenceAnswer:
          'Số tiền còn lại là 500.000 đồng cho 6 ngày (trung bình khoảng 80.000đ/ngày). T cần: ngừng ăn hàng quán và mua đồ ăn vặt không thiết yếu; tự đi chợ nấu ăn ở nhà để tiết kiệm chi phí mà vẫn đủ dinh dưỡng; ghi chép chi tiêu hằng ngày và dành một phần nhỏ dự phòng phát sinh.',
      },
      {
        id: 'case-b10-2',
        lessonId: 'bai-10',
        category: 'Đời sống',
        title: 'Quan niệm học sinh chưa cần quan tâm đến tiền bạc',
        scenario:
          'Thấy X hay ghi chép tính toán chi tiêu tiết kiệm để mua sách và đóng học phí Tin học, bạn V góp ý: "Mình đang là học sinh nên tập trung học tập, không nên bận tâm chuyện tiền bạc làm gì".',
        requirement: 'Nếu là X, em sẽ giải thích với V như thế nào?',
        hint: 'Nêu tầm quan trọng của việc lập kế hoạch tài chính cá nhân đối với học sinh.',
        referenceAnswer:
          'Em sẽ giải thích rằng lập kế hoạch tài chính cá nhân không làm xao nhãng việc học mà ngược lại giúp rèn luyện tính tự chủ, biết quý trọng sức lao động của bố mẹ, chi tiêu hợp lí không lãng phí và tích luỹ được tiền cho chính mục tiêu học tập (mua sách, học thêm kĩ năng).',
      },
      {
        id: 'case-b10-3',
        lessonId: 'bai-10',
        category: 'Kinh tế',
        title: 'Sống quá tằn tiện hay bỏ dở kế hoạch',
        scenario:
          'K lập kế hoạch tiết kiệm nên sống quá tằn tiện, cắt cả tiền ăn sáng và sách vở cần thiết. Trong khi đó, bạn Y lập kế hoạch nhiều lần nhưng không bao giờ làm theo.',
        requirement: 'Em nhận xét thế nào về cách thực hiện kế hoạch tài chính của K và Y?',
        hint: 'Liên hệ lưu ý ở Bước 2 (không cắt giảm chi thiết yếu) và Bước 4 (tuân thủ kế hoạch).',
        referenceAnswer:
          'Cả hai đều chưa đúng. K đã vi phạm nguyên tắc kiểm soát mục tiêu khi cắt giảm cả nhu cầu thiết yếu ảnh hưởng sức khoẻ và học tập. Y thì thiếu tính kỉ luật ở bước 4 (tuân thủ kế hoạch), khiến bản kế hoạch trở nên hình thức không có tác dụng.',
      },
    ],
  },
  {
    id: 'bai-11',
    number: 11,
    title: 'Bài 11: Khái niệm, đặc điểm và vai trò của pháp luật',
    topicId: 'cd-7',
    topicTitle: 'Chủ đề 7: Pháp luật nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 78,
    hasContent: true,
    isPartialPdf: true,
    partialNote:
      'Bản SGK PDF mẫu hiện có đến hết trang 80 (gồm Mục 1: Khái niệm, đặc điểm của pháp luật và Mục 2a: Pháp luật là phương tiện để Nhà nước quản lí xã hội). Phần 2b và Luyện tập – Vận dụng chưa có trong bản PDF mẫu; bạn có thể tải thêm bản SGK đầy đủ.',
    objectives: [
      'Nêu được khái niệm, đặc điểm, vai trò của pháp luật trong đời sống xã hội.',
      'Tự giác thực hiện các quy định pháp luật.',
      'Phê phán các hành vi vi phạm pháp luật.',
    ],
    keyContent: [
      {
        heading: '1. Khái niệm và đặc điểm của pháp luật',
        points: [
          'Khái niệm: Pháp luật là hệ thống các quy tắc xử sự có tính bắt buộc chung, do Nhà nước ban hành và được bảo đảm thực hiện bằng quyền lực nhà nước.',
          'Tính quy phạm phổ biến: Pháp luật là hệ thống các quy tắc xử sự chung, được áp dụng nhiều lần, ở nhiều nơi, đối với tất cả mọi người (đặc điểm phân biệt pháp luật với các quy phạm xã hội khác).',
          'Tính quyền lực, bắt buộc chung: Do Nhà nước ban hành và bảo đảm thực hiện bằng sức mạnh quyền lực nhà nước; mọi tổ chức, cá nhân không phân biệt địa vị, chức vụ đều phải tuân thủ, vi phạm sẽ bị xử lí nghiêm minh.',
          'Tính xác định chặt chẽ về mặt hình thức: Phải thể hiện bằng văn bản chứa quy phạm pháp luật do cơ quan nhà nước có thẩm quyền ban hành theo đúng trình tự, thủ tục; văn bản cấp dưới không được trái văn bản cấp trên và Hiến pháp.',
        ],
      },
      {
        heading: '2. Vai trò của pháp luật: (a) Phương tiện để Nhà nước quản lí xã hội',
        points: [
          'Pháp luật điều chỉnh, định hướng các quan hệ xã hội theo khuôn mẫu chung thống nhất, tạo trật tự xã hội ổn định, bảo đảm phát triển bền vững.',
          'Pháp luật là phương tiện để Nhà nước kiểm tra, kiểm soát hoạt động của cá nhân, tổ chức trong phạm vi lãnh thổ của mình.',
          'Pháp luật tạo cơ sở pháp lí để Nhà nước phát huy quyền lực, sức mạnh trong quản lí nhà nước nhằm bảo đảm dân chủ, công bằng, bình đẳng và tiến bộ xã hội.',
        ],
      },
    ],
    concepts: [
      {
        term: 'Pháp luật',
        definition:
          'Hệ thống các quy tắc xử sự có tính bắt buộc chung, do Nhà nước ban hành và được bảo đảm thực hiện bằng quyền lực nhà nước.',
      },
      {
        term: 'Tính quy phạm phổ biến',
        definition: 'Quy tắc xử sự chung được áp dụng nhiều lần, ở nhiều nơi, đối với tất cả mọi người.',
      },
      {
        term: 'Tính quyền lực, bắt buộc chung',
        definition: 'Do Nhà nước ban hành và bảo đảm thực hiện bằng quyền lực nhà nước, mọi cá nhân tổ chức đều phải tuân thủ.',
      },
      {
        term: 'Tính xác định chặt chẽ về mặt hình thức',
        definition: 'Thể hiện bằng văn bản quy phạm pháp luật đúng thẩm quyền, trình tự và thống nhất không trái Hiến pháp.',
      },
    ],
    examples: [
      'Anh T đi xe máy vượt đèn đỏ bị cảnh sát giao thông xử phạt; quy định dừng xe trước vạch kẻ đường khi gặp đèn đỏ áp dụng bắt buộc với tất cả mọi người ở mọi nơi.',
      'Bạn N (15 tuổi) đi xe máy không đội mũ bảo hiểm và chưa đủ tuổi bị xử phạt theo quy định pháp luật.',
      'Công ty Hoá chất A xả thải độc hại ra sông làm cá chết hàng loạt bị Thanh tra chuyên ngành lập biên bản xử phạt hành chính, buộc khắc phục ô nhiễm và tạm dừng sản xuất.',
    ],
    remember: [
      'Pháp luật có 3 đặc điểm cơ bản: Tính quy phạm phổ biến; Tính quyền lực, bắt buộc chung; Tính xác định chặt chẽ về mặt hình thức.',
      'Pháp luật là phương tiện không thể thiếu để Nhà nước quản lí xã hội và giữ gìn trật tự, công bằng.',
    ],
    selfCheck: [
      {
        id: 'b11-sc-1',
        question: 'Đặc điểm nào giúp phân biệt pháp luật với các quy phạm xã hội khác như đạo đức, phong tục?',
        answer: 'Pháp luật có tính quy phạm phổ biến (áp dụng chung cho tất cả mọi người, nhiều lần, nhiều nơi), tính quyền lực bắt buộc chung (bảo đảm bằng quyền lực nhà nước) và tính xác định chặt chẽ về hình thức văn bản.',
      },
      {
        id: 'b11-sc-2',
        question: 'Văn bản quy phạm pháp luật do cơ quan cấp dưới ban hành có được trái với văn bản cấp trên không?',
        answer: 'Không. Tất cả văn bản quy phạm pháp luật đều phải phù hợp, không được trái Hiến pháp; văn bản cấp dưới không được trái nội dung văn bản cấp trên.',
      },
    ],
    keywords: ['Pháp luật', 'Quy phạm phổ biến', 'Quyền lực bắt buộc chung', 'Hình thức văn bản', 'Quản lí xã hội'],
    mindMapBranches: [
      { title: 'Khái niệm', children: ['Quy tắc xử sự bắt buộc chung', 'Do Nhà nước ban hành', 'Bảo đảm bằng quyền lực NN'] },
      { title: '3 Đặc điểm', children: ['Tính quy phạm phổ biến', 'Tính quyền lực, bắt buộc chung', 'Tính xác định chặt chẽ về hình thức'] },
      { title: 'Vai trò (Mục 2a)', children: ['Điều chỉnh quan hệ xã hội', 'Kiểm tra, kiểm soát cá nhân/tổ chức', 'Cơ sở bảo đảm dân chủ, công bằng'] },
    ],
    cases: [
      {
        id: 'case-b11-1',
        lessonId: 'bai-11',
        category: 'Pháp luật',
        title: 'Xin bỏ qua lỗi vượt đèn đỏ vì gia đình có việc vội',
        scenario:
          'Anh T đi xe máy vượt đèn đỏ và bị cảnh sát giao thông lập biên bản xử phạt. Anh T trình bày vì gia đình có việc gấp nên mong muốn cảnh sát giao thông bỏ qua lỗi cho mình.',
        requirement: 'Người cảnh sát giao thông có nên bỏ qua lỗi của anh T không? Điều này thể hiện đặc điểm nào của pháp luật?',
        hint: 'Liên hệ tình huống mở đầu mục 1a trang 78 SGK.',
        referenceAnswer:
          'Người cảnh sát giao thông không nên bỏ qua lỗi của anh T. Điều này thể hiện tính quy phạm phổ biến và tính quyền lực, bắt buộc chung của pháp luật: mọi người khi tham gia giao thông ở bất kì đâu, hoàn cảnh nào đều phải tuân thủ tín hiệu đèn giao thông, nếu vi phạm phải bị xử phạt theo quy định để bảo đảm an toàn chung.',
      },
      {
        id: 'case-b11-2',
        lessonId: 'bai-11',
        category: 'Pháp luật',
        title: 'Học sinh 15 tuổi tự ý lấy xe máy đi học',
        scenario:
          'Sợ muộn giờ học, bạn N (15 tuổi) tự ý lấy xe máy của bố đi học và không đội mũ bảo hiểm. Đến ngã tư, N bị cảnh sát giao thông dừng xe kiểm tra và xử phạt.',
        requirement: 'Vì sao N bị xử phạt? N đã vi phạm những quy định nào và đặc điểm gì của pháp luật được thể hiện?',
        hint: 'Liên hệ tình huống mục 1b trang 79 SGK.',
        referenceAnswer:
          'N bị xử phạt vì mắc 2 lỗi: không đội mũ bảo hiểm khi đi xe máy và điều khiển xe máy khi chưa đủ tuổi theo quy định pháp luật. Tình huống thể hiện tính quy phạm phổ biến và tính quyền lực, bắt buộc chung của pháp luật đối với mọi công dân không phân biệt lứa tuổi.',
      },
      {
        id: 'case-b11-3',
        lessonId: 'bai-11',
        category: 'Pháp luật',
        title: 'Doanh nghiệp xả chất thải độc hại ra sông',
        scenario:
          'Công ty Hoá chất A trực tiếp xả thải chất độc hại ra dòng sông làm cá chết hàng loạt. Thanh tra chuyên ngành kiểm tra, lập biên bản xử phạt hành chính, buộc khắc phục ô nhiễm và tạm dừng sản xuất.',
        requirement: 'Tình huống trên thể hiện vai trò nào của pháp luật trong đời sống xã hội?',
        hint: 'Liên hệ mục 2a trang 80 SGK về vai trò quản lí xã hội của pháp luật.',
        referenceAnswer:
          'Thể hiện vai trò pháp luật là phương tiện để Nhà nước quản lí xã hội: giúp cơ quan nhà nước kiểm tra, kiểm soát hoạt động của doanh nghiệp, xử lí vi phạm Luật Bảo vệ môi trường và buộc khắc phục hậu quả nhằm bảo vệ trật tự xã hội và phát triển bền vững.',
      },
    ],
  },
  // Bài 12 đến Bài 21: Theo đúng Mục lục trang 6 của PDF, nhưng nội dung chi tiết chưa có trong bản PDF mẫu (chỉ tới trang 80).
  // Hệ thống KHÔNG tự bịa nội dung mà giữ trạng thái chờ tải tài liệu SGK đầy đủ!
  {
    id: 'bai-12',
    number: 12,
    title: 'Bài 12: Hệ thống pháp luật và văn bản pháp luật Việt Nam',
    topicId: 'cd-7',
    topicTitle: 'Chủ đề 7: Pháp luật nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 84,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-13',
    number: 13,
    title: 'Bài 13: Thực hiện pháp luật',
    topicId: 'cd-7',
    topicTitle: 'Chủ đề 7: Pháp luật nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 91,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-14',
    number: 14,
    title: 'Bài 14: Khái niệm, đặc điểm, vị trí của Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    topicId: 'cd-8',
    topicTitle: 'Chủ đề 8: Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 97,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-15',
    number: 15,
    title: 'Bài 15: Nội dung cơ bản của Hiến pháp về chế độ chính trị',
    topicId: 'cd-8',
    topicTitle: 'Chủ đề 8: Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 102,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-16',
    number: 16,
    title: 'Bài 16: Nội dung cơ bản của Hiến pháp về quyền con người, quyền và nghĩa vụ cơ bản của công dân',
    topicId: 'cd-8',
    topicTitle: 'Chủ đề 8: Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 109,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-17',
    number: 17,
    title: 'Bài 17: Nội dung cơ bản của Hiến pháp về kinh tế, văn hoá, xã hội, giáo dục, khoa học, công nghệ, môi trường',
    topicId: 'cd-8',
    topicTitle: 'Chủ đề 8: Hiến pháp nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 114,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-18',
    number: 18,
    title: 'Bài 18: Đặc điểm, cấu trúc và nguyên tắc hoạt động của hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    topicId: 'cd-9',
    topicTitle: 'Chủ đề 9: Hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 120,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-19',
    number: 19,
    title: 'Bài 19: Quốc hội, Chủ tịch nước và Chính phủ nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    topicId: 'cd-9',
    topicTitle: 'Chủ đề 9: Hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 130,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-20',
    number: 20,
    title: 'Bài 20: Toà án nhân dân và Viện kiểm sát nhân dân',
    topicId: 'cd-9',
    topicTitle: 'Chủ đề 9: Hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 137,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
  {
    id: 'bai-21',
    number: 21,
    title: 'Bài 21: Hội đồng nhân dân và Uỷ ban nhân dân',
    topicId: 'cd-9',
    topicTitle: 'Chủ đề 9: Hệ thống chính trị nước Cộng hoà xã hội chủ nghĩa Việt Nam',
    part: 'Phần hai: Giáo dục Pháp luật',
    pageStart: 144,
    hasContent: false,
    objectives: [],
    keyContent: [],
    concepts: [],
    examples: [],
    remember: [],
    selfCheck: [],
    keywords: [],
    mindMapBranches: [],
    cases: [],
  },
];
