/* =====================================================================
   data.js · Toàn bộ nội dung của blog "mặt hồ tỉnh thức."
   ---------------------------------------------------------------------
   CÁCH SỬA NỘI DUNG (không cần đụng vào index.html):
   - Mỗi đoạn văn là một chuỗi đặt trong dấu ` ` (backtick).
     Có thể dùng <em>nghiêng</em> và <strong>đậm</strong> bên trong.
   - Các "khối" đặc biệt trong mảng nội dung:
       { h: "Tiêu đề nhỏ" }                    -> tiêu đề phụ
       { list: ["ý 1", "ý 2"] }                -> danh sách gạch đầu dòng
       { quote: "câu trích", cite: "nguồn" }   -> khối trích dẫn
       { img: "./assets/ten-anh.jpg", caption: "chú thích" } -> ảnh
   - Muốn thêm ảnh minh hoạ cho một tuần: điền đường dẫn vào trường
     `image` của tuần đó (để trống "" thì khung ảnh tự ẩn).
   - Tránh dùng dấu gạch ngang dài (em-dash) theo yêu cầu trình bày.
   ===================================================================== */

window.REFLECTION_DATA = {
  /* ------------------------------------------------------------------
     1. THÔNG TIN CHUNG
     ------------------------------------------------------------------ */
  meta: {
    siteName: "Hồ sen tỉnh thức.",
    courseName: "Trí tuệ Cảm xúc & Giao tiếp Xã hội",
    courseCode: "FLF1010",
    classCode: "FLF1010-03",          // [Mã lớp môn học]
    author: "Nguyễn Đặng Gia Linh",
    studentId: "",                    // để trống: không công khai MSV
    homeClass: "25E3",
    cohort: "K59",
    faculty: "Khoa Ngôn ngữ và Văn hoá Anh",
    school: "Trường Đại học Ngoại ngữ, ĐHQGHN (ULIS-VNU)",
    lecturer: "ThS. Phùng Thị Kim Dung", // [Tên giảng viên]
    place: "Hà Nội",
    date: "15/12/2026"
  },

  /* ------------------------------------------------------------------
     2. HERO
     ------------------------------------------------------------------ */
  hero: {
    eyebrow: "Học phần Trí tuệ Cảm xúc & Giao tiếp Xã hội · FLF1010",
    titleLines: ["Trân quý hiện tại.", "Soi chiếu để nở hoa."],
    lead: `Mười tuần lý thuyết, ba mươi ngày biết ơn và một mùa thu Hà Nội. Đây là nơi em gom lại những trang viết tỉnh thức (mindful writing) của mình: những điều em đã học, đã thử, đã vấp và đã hiểu ra, để nhìn lại hành trình từ hiểu mình, đến thương người, rồi học cách đi như một dòng sông.`,
    cta: "Bước vào mặt hồ ↓"
  },

  /* ------------------------------------------------------------------
     3. VỀ KHÔNG GIAN NÀY (Concept)
     ------------------------------------------------------------------ */
  about: {
    title: "Vì sao là hoa sen và mặt nước?",
    intro: [
      `Sen mọc lên từ bùn, đi qua một tầng nước tĩnh rồi mới nở trên mặt hồ. Em thấy hành trình của học phần cũng giống vậy: phải quay về những góc lấm lem nhất bên trong mình trước, rồi mới đủ trong để nhìn thấy người khác, và sau cùng mới có thể nở ra một cách bình an.`,
      `Mặt nước là hình ảnh em mượn từ bài học cuối: khi mặt hồ đủ tĩnh, cả bầu trời sẽ tự soi bóng xuống. Không gian này được làm chậm, nhiều khoảng trắng, để người đọc cũng có thể đọc chậm.`
    ],
    stages: [
      { mark: "Bùn",      title: "Hiểu mình",          text: "Module 1 · Trân quý hiện tại. Nhận diện, gọi tên và ôm ấp cảm xúc của chính mình." },
      { mark: "Thân sen", title: "Vươn qua mặt nước",  text: "Module 2 · Lắng nghe để hiểu, nhìn kỹ để thương. Thấu cảm và kết nối." },
      { mark: "Hoa",      title: "Nở trên mặt hồ",     text: "Module 3 · Hiểu sâu, thương lớn. Sống cân bằng, hoà hợp và tuỳ duyên." }
    ]
  },

  /* ------------------------------------------------------------------
     4. BA MODULE (theo đề cương học phần)
     ------------------------------------------------------------------ */
  modules: [
    { id: "m1", short: "Module 1", name: "Trân quý hiện tại",          sub: "Nhận diện bản thân",          weeks: "T1-T4",  filterLabel: "Module 1: Trân quý hiện tại (T1-T4)" },
    { id: "m2", short: "Module 2", name: "Lắng nghe & Thấu cảm",        sub: "Lắng nghe để hiểu, nhìn kỹ để thương", weeks: "T5-T7", filterLabel: "Module 2: Lắng nghe & Thấu cảm (T5-T7)" },
    { id: "m3", short: "Module 3", name: "Hiểu sâu, thương lớn",        sub: "Sống cân bằng và hoà hợp",    weeks: "T8-T10", filterLabel: "Module 3: Hiểu sâu, thương lớn (T8-T10)" }
  ],

  /* ------------------------------------------------------------------
     5. HÀNH TRÌNH 10 TUẦN
     Mỗi tuần gồm:
       title / theme   : tên buổi học đúng đề cương + chủ đề lý thuyết
       excerpt         : đoạn trích hiện trên thẻ
       reflection      : (a) Chiêm nghiệm lý thuyết & trải nghiệm cá nhân
       theory          : khung lý thuyết tham chiếu (tên, giải thích, nguồn)
       review          : (b) Cảm nhận Book/Film Review của các nhóm
                         group: "Nhóm 7" ... để "" nếu chưa nhớ số nhóm
       quotes          : câu nói đọng lại
       image           : ảnh minh hoạ tuỳ chọn
     ------------------------------------------------------------------ */
  weeks: [
    /* ============================ TUẦN 1 ============================ */
    {
      num: 1,
      module: "m1",
      title: "Khơi nguồn yêu thương",
      theme: "Lý thuyết cốt lõi về EI & thế giới VUCA",
      excerpt: "Trong khi AI vượt trội về dữ liệu và thuật toán, EI lại là điểm tựa giúp con người giữ được sự kết nối, thấu cảm và bản lĩnh giữa một thế giới biến động.",
      image: "",
      reflection: [
        { h: "Điều em ấn tượng nhất" },
        `Nội dung làm em suy ngẫm nhiều nhất trong buổi học đầu tiên là sự so sánh giữa AI và EI đặt trong bối cảnh thế giới VUCA (Biến động, Bất định, Phức tạp, Mơ hồ). Trong khi AI có thể vượt trội về xử lý dữ liệu và thuật toán, thì EI lại chính là điểm tựa cốt lõi giúp con người giữ được sự kết nối, thấu cảm và bản lĩnh.`,
        `Em đặc biệt ấn tượng với định nghĩa EI của Peter Salovey & John D. Mayer: <em>"Khả năng theo dõi cảm giác, cảm xúc của mình và người khác, phân biệt và sử dụng thông tin này để dẫn dắt tư duy và hành động của mình."</em> Điều này giúp em hiểu rằng cảm xúc không phải là thứ để dồn nén hay bột phát theo bản năng, mà là một loại "thông tin" giá trị nếu em biết gọi tên và quản lý hiệu quả.`,
        { h: "Sự chuyển biến trong nhận thức" },
        `Trước đây, em từng nghĩ trí tuệ cảm xúc là thứ thuộc về bẩm sinh. Bài học đã thay đổi hoàn toàn quan điểm đó: EI có thể rèn luyện được, thông qua các quá trình <em>Perceive (Nhận thức), Label (Gọi tên), Understand (Thấu hiểu), Manage/Adjust (Quản lý & Điều chỉnh)</em> và <em>Transform (Chuyển hoá)</em>.`,
        `Vì vậy em hiểu rằng để tồn tại và phát triển trong thế giới VUCA, chìa khoá không phải là chạy theo sự biến đổi bên ngoài, mà là quay về bên trong: hiểu mình, quản lý cảm xúc, thích ứng, phát triển và giữ vững giá trị bản thân.`,
        { h: "Tình huống thực tế: lần đầu làm nhóm trưởng" },
        `Trong tuần, em gặp áp lực lớn khi phải nộp đúng hạn bài tập đầu tiên cho môn Học tập cùng cộng đồng. Em được phân làm nhóm trưởng, các thành viên gần như chưa quen nhau, nên không khí làm việc vừa căng thẳng vừa mơ hồ. Bản thân em thấy lo lắng, hoang mang và bắt đầu có tâm lý vội vàng.`,
        { list: [
          `<strong>Nhận diện VUCA trong làm việc nhóm:</strong> nhóm mới thành lập, chưa rõ quy trình chính là biểu hiện của Ambiguous (Mơ hồ) và Complex (Phức tạp). Áp lực deadline tạo ra sự Volatile (Biến động), kéo tâm lý em vào trạng thái Uncertain (Bất định).`,
          `<strong>Vận dụng 5 thành tố EI của Daniel Goleman:</strong> <em>Am hiểu bản thân</em> giúp em nhận ra nỗi lo đến từ áp lực vai trò nhóm trưởng; <em>Kiểm soát bản thân</em> để không trút căng thẳng lên các bạn; nhờ <em>Thấu cảm</em> với sự bỡ ngỡ của mọi người, em dùng <em>Kỹ năng xã hội</em> và <em>Động lực</em> để chủ động tổ chức buổi họp đầu tiên, nơi mỗi người được lắng nghe.`,
          `<strong>Kết quả:</strong> buổi thảo luận diễn ra êm đẹp, bài tập hoàn thành đúng hạn và hiệu suất làm việc của nhóm cải thiện rõ rệt.`
        ]},
        { h: "Cách em sẽ thực hành" },
        `Mỗi khi đối mặt với tình huống biến động hay bất đồng ý kiến, trước khi phản ứng hay quyết định, em sẽ đi qua đúng 3 bước: <strong>Biết mình</strong> (Know yourself), <strong>Quản lý mình</strong> (Manage yourself), <strong>Thích ứng</strong> (Adapt yourself).`
      ],
      theory: [
        { term: "Định nghĩa EI", note: "Salovey & Mayer (1990) lần đầu mô tả trí tuệ cảm xúc là một năng lực: theo dõi, phân biệt và sử dụng cảm xúc để dẫn dắt suy nghĩ và hành động.", source: "Salovey & Mayer, Imagination, Cognition and Personality, 1990" },
        { term: "5 thành tố của Goleman", note: "Tự nhận thức, tự điều chỉnh, động lực, thấu cảm và kỹ năng xã hội. Goleman nhấn mạnh EI có thể học và rèn luyện được.", source: "Daniel Goleman, Emotional Intelligence (1995); Trí tuệ cảm xúc ứng dụng trong công việc" },
        { term: "VUCA", note: "Thuật ngữ được dùng tại Trường Chiến tranh Lục quân Hoa Kỳ cuối thập niên 1980 để mô tả một thế giới Biến động, Bất định, Phức tạp và Mơ hồ, sau đó phổ biến trong quản trị và giáo dục.", source: "Dựa trên lý thuyết lãnh đạo của Bennis & Nanus" }
      ],
      review: null,
      quotes: [
        { text: "Cảm xúc không phải là thứ để dồn nén hay bột phát, mà là một loại thông tin giá trị nếu mình biết gọi tên.", cite: "Ghi chú của em, Tuần 1" },
        { text: "Biết mình. Quản lý mình. Thích ứng.", cite: "Ba bước em tự hứa" }
      ]
    },

    /* ============================ TUẦN 2 ============================ */
    {
      num: 2,
      module: "m1",
      title: "Hiểu mình để thương mình",
      theme: "Trân quý bản thân & giá trị cốt lõi",
      excerpt: "Trưởng thành không phải là giữ nguyên mọi giá trị mình từng có, mà là học cách xác định điều gì có thể linh hoạt và điều gì mình nhất định không muốn mất đi.",
      image: "",
      reflection: [
        `Trong buổi học, cô chiếu một slide gồm 10 câu hỏi hướng dẫn chiêm nghiệm. Em thấy chúng đáng được trả lời thật nghiêm túc, nên đã dùng chính 10 câu hỏi ấy làm bài chiêm nghiệm Tuần 2 của mình.`,
        { h: "1. Bạn muốn theo đuổi điều gì nhất trong cuộc đời?" },
        `Em muốn theo đuổi sự ổn định. Nghe thì có vẻ nhàm chán, nhưng với em có được sự ổn định cũng là một hành trình không dễ dàng. Từ nhỏ em đã đi theo một con đường được gia đình định hướng sẵn và em thấy hài lòng với điều đó. Em không thích rủi ro, dù hiểu rằng cuộc đời không thể thiếu những "biến động"; vì vậy em luôn cố gắng thích nghi với mọi biến số, dù nhỏ nhất, trong khi vẫn giữ cái tâm và mục tiêu ban đầu. Trở thành sinh viên ngành Sư phạm rất phù hợp với điều em theo đuổi.`,
        { h: "2. Bạn có hài lòng với những lựa chọn đang thực hiện?" },
        `Không ai có thể luôn chọn đúng, nhưng em tin mình sẽ hài lòng với lựa chọn của bản thân, vì em có xu hướng suy nghĩ rất kỹ trước khi quyết định. Dù tương lai chưa biết kết quả ra sao, ít nhất ở thời điểm ấy em đã quyết tâm đi đến cùng.`,
        { h: "3. Cuộc sống có đòi hỏi bạn hy sinh những giá trị đã có?" },
        `Có. Giá trị em hay phải đánh đổi nhất là sự cân bằng giữa học tập, gia đình, bản thân và các mối quan hệ. Khi việc học quá bận, em hy sinh khoảng thời gian em gọi là <em>hẹn hò với chính mình</em>: đó là lúc em chọn một cơ hội thay vì một sự thoải mái quen thuộc. Khi việc làm thêm chiếm mất chuyến xe về với bố mẹ hay buổi cuối tuần cùng bạn bè, đó là lúc em chọn trách nhiệm thay vì nghỉ ngơi.`,
        `Nhưng em hiểu rằng trưởng thành không phải là giữ nguyên tất cả những giá trị mình từng có, mà là học cách xác định điều gì có thể linh hoạt và điều gì mình nhất định không muốn mất đi.`,
        { h: "4. Mục đích sống và điều bạn đại diện?" },
        `Em muốn trở thành một người có ích và tạo ra những ảnh hưởng tích cực, dù nhỏ, tới những người mình gặp; muốn những điều mình làm giúp người khác cảm thấy được lắng nghe và được tôn trọng đúng cách. Em muốn đại diện cho sự tử tế và tinh thần không ngừng học hỏi. Tử tế với em còn là cố gắng nhìn một vấn đề từ nhiều góc độ trước khi đưa ra một quyết định hay một lời bình luận.`,
        { h: "5. Động lực và đam mê" },
        `Động lực của em là gia đình. Mỗi lần buồn bã, hối hận hay bất lực đến muốn khóc, em đều nghĩ đến nụ cười, niềm tự hào và sự an tâm của bố mẹ, ông bà. Đó không phải áp lực, mà thực sự là động lực.`,
        { h: "6. Giá trị và phẩm chất quan trọng nhất" },
        `Giá trị của em là sự chân thành: với mọi người và trên hết là với chính mình, không cố biến mình thành <em>giống như người khác</em> để rồi đánh mất bản thân. Phẩm chất em coi trọng nhất là sự đồng cảm, vì ai cũng có những câu chuyện không phải người nào cũng hiểu.`,
        { h: "7. Niềm tin về thế giới" },
        `Thế giới phức tạp và không phải lúc nào cũng công bằng, nhưng con người vẫn có thể làm nó tốt đẹp hơn bằng lựa chọn của mình. Em tin vào khả năng thay đổi và trưởng thành của con người, và tin rằng mỗi người xứng đáng được nhìn nhận nhiều hơn một sai lầm hay một hoàn cảnh.`,
        { h: "8. Bạn đã hiểu mình đến đâu?" },
        `Khó để nói em hiểu tất cả về bản thân. Nhưng em có thể tự tin kể ước mơ của mình, cuộc sống em muốn hướng tới, tính cách của em. Có những suy nghĩ, cảm xúc em chưa tự lý giải được, nhưng em tin mình đủ hiểu mình để đưa ra lựa chọn phù hợp ở từng thời điểm.`,
        { h: "9. Bạn đã làm gì để thương mình?" },
        `Mỗi khi mệt mỏi, bế tắc đến muốn khóc, em nhất định sẽ dừng việc đang làm để "sạc lại năng lượng": ra ngoài hít thở, ghé siêu thị mua một hộp sữa và chiếc bánh quen, hay chỉ đơn giản là rời xa màn hình một lúc. Cho bản thân một phút tĩnh lại giúp em quay lại làm việc hiệu quả hơn.`,
        { h: "10. Cuộc sống của bạn bị bên ngoài chi phối đến mức nào?" },
        `Khá nhiều. Em thường quan tâm người khác nhìn mình thế nào, kết quả học tập có đủ tốt không, và đôi khi chọn một việc vì nghĩ đó là điều mình "nên" làm. Em đang học cách phân biệt giữa cố gắng để phát triển bản thân và cố gắng chỉ để chứng minh giá trị của mình với người khác.`
      ],
      theory: [
        { term: "Tự nhận thức & giá trị cốt lõi", note: "Search Inside Yourself coi tự nhận thức là nền móng của EI: hiểu rõ giá trị và mục đích giúp ta ra quyết định nhất quán, bớt bị chi phối từ bên ngoài.", source: "Chade-Meng Tan, Search Inside Yourself (2012)" },
        { term: "Lòng tự trắc ẩn (self-compassion)", note: "Ba thành tố: tử tế với bản thân thay vì tự phán xét, nhìn nỗi khổ của mình như một phần chung của con người, và chánh niệm với cảm xúc thay vì bị cuốn theo.", source: "Kristin Neff, Self-Compassion (2011)" }
      ],
      review: null,
      quotes: [
        { text: "Trưởng thành là học cách xác định điều gì có thể linh hoạt và điều gì mình nhất định không muốn mất đi.", cite: "Chiêm nghiệm Tuần 2" },
        { text: "Đây không phải áp lực, mà thực sự là động lực.", cite: "Về gia đình" }
      ]
    },

    /* ============================ TUẦN 3 ============================ */
    {
      num: 3,
      module: "m1",
      title: "Hiểu về trái tim",
      theme: "Nhận diện cảm xúc",
      excerpt: "Chẳng có cảm xúc nào là vô dụng. Điều quan trọng không phải là chối bỏ một cảm xúc, mà là lắng nghe lý do vì sao nó đến với mình.",
      image: "",
      reflection: [
        `Tuần 3 mang đến cho em cảm giác vừa hồi hộp vừa tự hào, vì nhóm em là nhóm đầu tiên thực hiện phần Film Review của khoá học. Chuẩn bị cho buổi này cũng chính là lúc em học bài "Hiểu về trái tim" kỹ nhất: không phải qua slide, mà qua việc tự bóc tách nội tâm của một nhân vật rồi soi lại vào chính mình.`,
        { h: "Mọi cảm xúc đều mang một sứ mệnh riêng" },
        `Trước đây em vô thức dán nhãn cảm xúc: vui vẻ là "tốt", còn buồn bã, lo âu hay xấu hổ là những "vị khách không mời" cần giấu đi. Khi phân tích các nhân vật trong bộ não của Riley, em nhận ra chẳng có cảm xúc nào vô dụng. Buồn Bã (Sadness) tưởng chỉ mang lại nước mắt nhưng lại là cầu nối giúp Riley được gia đình vỗ về; Lo Âu (Anxiety) dù khiến ta ngột ngạt nhưng suy cho cùng cũng chỉ xuất hiện vì muốn bảo vệ ta.`,
        `Điều đó khớp với nội dung lý thuyết của buổi học: 6 cảm xúc cơ bản của con người (vui vẻ, buồn bã, sợ hãi, giận dữ, kinh tởm, ngạc nhiên) đều có chức năng sinh tồn. Nhận diện và gọi tên đúng cảm xúc là bước đầu tiên để không bị nó dẫn dắt.`,
        { h: "Trưởng thành là dám ôm trọn bản thể chưa hoàn hảo" },
        `Nhìn hành trình của Riley, em thấy chính mình những ngày đầu bước vào giảng đường: khao khát được công nhận, sợ bị bỏ lại phía sau, gồng mình thành một phiên bản rực rỡ mà người khác mong đợi. Khoảnh khắc Riley buông bỏ sự gồng gánh để chấp nhận mọi mảng màu cảm xúc cũng là lúc em hiểu: trưởng thành không đòi hỏi ta luôn vui vẻ hay mạnh mẽ, mà là dũng cảm thừa nhận những phút yếu lòng.`
      ],
      theory: [
        { term: "6 cảm xúc cơ bản", note: "Paul Ekman xác định 6 cảm xúc cơ bản có biểu hiện khuôn mặt mang tính phổ quát: vui, buồn, sợ, giận, ghê tởm, ngạc nhiên. Ekman và Dacher Keltner cũng là cố vấn khoa học cho phim Inside Out.", source: "Paul Ekman; Chuẩn đầu ra 1.2 của đề cương học phần" },
        { term: "Gọi tên để thuần hoá (affect labeling)", note: "Nghiên cứu fMRI cho thấy việc gọi tên cảm xúc bằng lời làm giảm hoạt động của hạch hạnh nhân. Dan Siegel tóm gọn: \"name it to tame it\".", source: "Lieberman và cộng sự, Psychological Science (2007)" },
        { term: "Hiểu về trái tim", note: "Cảm xúc là những vị khách cần được nhận diện và chăm sóc, không phải kẻ thù cần xua đuổi.", source: "Minh Niệm, Hiểu về trái tim" }
      ],
      review: {
        group: "Nhóm 1 (nhóm em)",
        works: [ { title: "Inside Out & Inside Out 2", type: "Phim", by: "Disney · Pixar (2015, 2024)" } ],
        format: "Bản tin \"Dự báo thời tiết tâm hồn\"",
        paragraphs: [
          `Thay vì một lối thuyết trình quen thuộc, cả nhóm đã cùng ấp ủ và biến câu chuyện của hai phần phim thành một bản tin "Dự báo thời tiết tâm hồn". Trong suốt quá trình lên ý tưởng, viết kịch bản và tập từng câu thoại, em nhận ra việc phân tích nội tâm cô bé Riley cũng chính là hành trình chúng em đang tự soi chiếu trái tim mình.`,
          `Khi đứng trước lớp và cất lên những thanh âm của bản tin ấy, em không chỉ đang truyền tải một bài tập nhóm, mà đang gửi đi một thông điệp chữa lành mà chính em đã tìm thấy trong những ngày chuẩn bị.`,
          `Câu kết cả nhóm tâm đắc viết nên và gửi tặng cả lớp cũng là lời tự nhủ dịu dàng nhất em muốn giữ lại cho mình.`
        ]
      },
      quotes: [
        { text: "Chúc quý vị một ngày thật đầy nắng, nhưng nếu chẳng may có mưa, xin quý vị cũng đủ dịu dàng với chính mình.", cite: "Lời kết bản tin của Nhóm 1" },
        { text: "Trưởng thành không đòi hỏi ta luôn vui vẻ hay mạnh mẽ, mà là dũng cảm thừa nhận những phút giây yếu lòng.", cite: "Chiêm nghiệm Tuần 3" }
      ]
    },

    /* ============================ TUẦN 4 ============================ */
    {
      num: 4,
      module: "m1",
      title: "Ôm ấp trái tim",
      theme: "Quản trị & chuyển hoá cảm xúc",
      excerpt: "Khi cơn giận qua đi, những gì còn sót lại là những lỗ đinh trên hàng rào. Khoảng dừng giữa kích thích và phản hồi là nơi cất giữ quyền lựa chọn của ta.",
      image: "",
      reflection: [
        { quote: "Có một khoảng không gian giữa tác nhân kích thích và phản hồi. Không gian đó cất giữ quyền lựa chọn ứng phó của chúng ta. Cách ta ứng phó ẩn chứa sự trưởng thành và tự do của ta.", cite: "Câu nói thường được gán cho Viktor Frankl" },
        `Em càng thấm câu nói này sau khi cả lớp cùng xem video <em>Người cha dạy con cách ứng phó những cảm xúc mạnh</em> ở đầu buổi.`,
        `Trong video, cậu bé tức giận buông lời "I hate you!" với bố và đóng sầm cửa. Người bố không hề nổi nóng, mà hướng dẫn con mỗi lần giận thì đóng một chiếc đinh lên hàng rào. Nhờ vậy cậu bé dần kiểm soát được cơn giận, trở nên kiên nhẫn và bình thản hơn, kể cả khi bị bạn giành chỗ.`,
        `Nhưng đó mới chỉ là phần nổi. Sau đó, bố bảo cậu tự tay gỡ những chiếc đinh, và dưới mỗi chiếc đinh là một cái lỗ. Cậu bé nhận ra: khi cơn giận ghé qua và ta lỡ buông lời nóng nảy, dù cơn giận đã qua, những gì còn lại là sự tổn thương khó bù đắp.`,
        `Em càng thấm câu "lời nói đọi máu". Một câu giận dỗi cũng đủ để lại tổn thương lâu dài. Vì vậy mỗi người nên học cách chấp nhận và ứng phó với cảm xúc mạnh, tận dụng khoảng dừng giữa kích thích và phản hồi để chọn cách khôn ngoan nhất, dù đầu mình đang "bốc hoả" đến đâu.`
      ],
      theory: [
        { term: "Cướp quyền hạch hạnh nhân (amygdala hijack)", note: "Khi bị kích động mạnh, hạch hạnh nhân phản ứng nhanh hơn vỏ não trước trán, khiến ta hành động trước khi kịp suy nghĩ. Dừng lại vài hơi thở giúp phần não lý trí bắt kịp.", source: "Daniel Goleman, Emotional Intelligence (1995)" },
        { term: "Về câu nói \"khoảng không gian\"", note: "Viện Viktor Frankl và Quote Investigator đều không tìm thấy câu này trong các tác phẩm của Frankl; ý tưởng được Stephen Covey phổ biến và có gốc từ Rollo May. Tinh thần của nó vẫn gần với tư tưởng của Frankl về tự do chọn thái độ.", source: "viktorfrankl.org; quoteinvestigator.com (2018)" },
        { term: "Ôm cơn giận", note: "Thiền sư Thích Nhất Hạnh dạy ôm cơn giận như người mẹ ôm đứa con đang khóc: nhận diện, không đè nén, không trút ra ngoài.", source: "Thích Nhất Hạnh, Giận" }
      ],
      review: {
        group: "",   // <- điền số nhóm, ví dụ "Nhóm 2"
        works: [ { title: "Nếu biết trăm năm là hữu hạn", type: "Sách", by: "Phạm Lữ Ân" } ],
        format: "",
        paragraphs: [
          `Có những cuốn sách không khiến em đọc thật nhanh, mà khiến em muốn chậm lại. <em>Nếu biết trăm năm là hữu hạn</em> là một cuốn sách như thế. Đọc từng trang, em có cảm giác như đang ngồi bên hiên nhà vào một chiều rất yên, nghe ai đó kể những câu chuyện tưởng nhỏ bé mà chạm vào khoảng sâu nhất trong lòng.`,
          `Điều khiến em ấn tượng ngay từ đầu là bút danh "Phạm Lữ Ân". "Lữ" gợi một người lữ hành, còn "Ân" là ân tình: một người mang theo ân tình mà đi, nhặt nhạnh những điều bình dị của cuộc đời để kể lại. Và đây không chỉ là bút danh của một người, mà của một cặp vợ chồng tác giả. Có lẽ vì vậy mà những trang viết về tình yêu, gia đình, những buồn vui rất người cũng được viết từ một sự đồng hành như thế.`,
          `Em thích cách các tác giả viết về thời gian, tuổi trẻ, gia đình và những cuộc gặp gỡ. Không lên lớp, không dạy em phải sống thế nào, những trang viết chỉ lặng lẽ đặt trước mắt em một câu hỏi: nếu đời người thật sự hữu hạn, mình muốn sống những ngày còn lại ra sao?`,
          `Gấp sách lại, em nhận ra điều đáng quý nhất không phải là sống một đời thật dài, mà là biết thương, biết nhớ, biết trân trọng những người mình đã gặp và những tháng ngày mình đã đi qua.`
        ]
      },
      quotes: [
        { text: "Sau cùng, trăm năm cũng chỉ là một thoáng mà thôi.", cite: "Sau khi gấp lại Nếu biết trăm năm là hữu hạn" },
        { text: "Lời nói đọi máu.", cite: "Tục ngữ Việt Nam" }
      ]
    },

    /* ============================ TUẦN 5 ============================ */
    {
      num: 5,
      module: "m2",
      title: "Mắt thương nhìn cuộc đời",
      theme: "Nhìn sâu & thiên kiến tâm lý",
      excerpt: "Đôi khi ta không nhìn người khác như chính họ là, mà nhìn họ qua những gì mình đã lỡ tin về họ.",
      image: "",
      reflection: [
        { h: "Học cách nhìn một người bằng nhiều hơn đôi mắt" },
        `Đôi khi ta tưởng mình đang nhìn một con người, nhưng thực ra chỉ đang nhìn qua lăng kính méo mó của tâm trí. Hiệu ứng hào quang <em>(Halo effect)</em> khiến một đặc điểm nổi bật phủ ánh sáng lên toàn bộ con người ấy; ngược lại, hiệu ứng sừng <em>(Horn effect)</em> khiến một ấn tượng tiêu cực thành chiếc bóng che khuất cả những điều tốt đẹp ta chưa kịp thấy. Hoá ra, đôi khi ta không nhìn người khác như chính họ là, mà nhìn họ qua những gì mình đã lỡ tin về họ.`,
        `Điều ấy khiến em nghĩ đến bức tranh <em>Message of Love</em> (1987): tình yêu bị đóng chai, như một điều sinh ra để lan toả lại bị nhốt trong chiếc bình vô hình. Phải chăng chính định kiến, tổn thương và phán xét vội vàng đã khiến tình yêu trong mỗi chúng ta không chạm được tới người khác?`,
        `Để thật sự nhìn thấu một người, chỉ đôi mắt là chưa đủ. Ta cần con mắt vật lý để quan sát, con mắt trí tuệ để suy xét ý nghĩa đằng sau, và con mắt yêu thương của trái tim để thấy cả những điều mình chưa biết gọi tên. Sau một người lạnh lùng có thể là một trái tim từng nhiều tổn thương; sau một người vụng về có thể là những nỗ lực chưa ai ghi nhận.`,
        `Trưởng thành trong cách nhìn người, có lẽ, là học cách chậm lại trước mỗi phán xét, để dành cho người khác một khoảng trống được giải thích, được thấu hiểu và được bắt đầu lại.`
      ],
      theory: [
        { term: "Hiệu ứng hào quang", note: "Edward Thorndike (1920) phát hiện các sĩ quan chấm điểm cấp dưới có xu hướng để một ấn tượng tốt lan sang mọi phẩm chất khác. Hiệu ứng sừng là chiều ngược lại.", source: "Thorndike, Journal of Applied Psychology (1920)" },
        { term: "Nhìn sâu", note: "Nhìn sâu là nhìn thấy hoàn cảnh, nỗi khổ và gốc rễ đằng sau hành vi của một người; hiểu được thì thương được.", source: "Thích Nhất Hạnh; đề cương Buổi 5" }
      ],
      review: {
        group: "",
        works: [ { title: "Hiểu về trái tim", type: "Sách", by: "Minh Niệm" } ],
        format: "",
        paragraphs: [
          `Nếu phải chọn một điều đọng lại sau buổi học, đó là: muốn thấu hiểu người khác, trước hết phải học cách thấu hiểu chính mình. <em>Hiểu về trái tim</em> của Thiền sư Minh Niệm giống như một lời mời trở về với hành trình ấy.`,
          `Trái tim là nơi cất giữ những điều đẹp đẽ nhất, nhưng cũng chứa biết bao nỗi buồn, giận dữ, đố kỵ, bất an và tổn thương chưa lành. Có lúc ta trách người khác vô tâm mà quên mình cũng đang bị kỳ vọng dẫn dắt; có lúc ta vội phán xét ai đó chỉ vì họ chạm vào phần yếu mềm mà ta vẫn cố giấu. Những gì khiến ta khó chịu ở người khác đôi khi là tấm gương phản chiếu điều chưa được chữa lành trong mình.`,
          `Điều em trân trọng là lời nhắc: cảm xúc không phải kẻ thù cần xua đuổi, mà là vị khách cần được nhận diện và lắng nghe. Không phải để nuông chiều mọi cảm xúc, mà để không vô tình biến tổn thương chưa gọi tên thành tổn thương cho người khác.`,
          `Nếu mỗi người chịu khó thắp một ngọn đèn nhỏ trong thế giới nội tâm, biết đâu những chiếc chai đang giam giữ tình yêu sẽ dần được mở ra. Khi ấy, tình yêu không còn là điều ta chỉ nói đến, mà là cách ta nhìn, cách ta lắng nghe và cách ta đối xử với nhau mỗi ngày.`
        ]
      },
      quotes: [
        { text: "Điều một người cần không phải là thêm một ánh mắt nhìn thấu khuyết điểm, mà là một ánh mắt đủ dịu dàng để họ tin rằng mình vẫn còn có thể tốt lên.", cite: "Chiêm nghiệm Tuần 5" }
      ]
    },

    /* ============================ TUẦN 6 ============================ */
    {
      num: 6,
      module: "m2",
      title: "Lắng nghe với lòng từ ái",
      theme: "Lắng nghe sâu",
      excerpt: "Nói thế nào để người khác muốn lắng nghe, và nghe thế nào để người khác muốn nói?",
      image: "",
      reflection: [
        { h: "Khi âm thanh là nhịp cầu kết nối" },
        `Em nhận ra bấy lâu mình vẫn nhầm giữa "nghe" và "lắng nghe". "Nghe" chỉ là phản xạ sinh lý thụ động khi âm thanh chạm vào màng nhĩ. "Lắng nghe" là cả một tiến trình tâm lý đong đầy kiên nhẫn, thấu cảm và chủ động.`,
        `Lắng nghe trước hết là lắng nghe bản thân. Khi em biết dừng lại để khôi phục khoảng yên tĩnh bên trong, dung tích trái tim tự khắc mở rộng, và sự bình tâm ấy lan sang những người ở cạnh. Lắng nghe còn là lắng nghe thiên nhiên, như một hành khách vừa đặt chân đến hành tinh xa lạ. Khi tiếng nói ríu rít trong đầu chịu lắng yên, em hiểu vì sao <em>chẳng cần ngồi yên cũng có thể thiền</em>.`,
        { h: "Ba điều kiện của lắng nghe sâu" },
        { list: [
          `<strong>Có mặt trọn vẹn:</strong> trao cho người đối diện món quà quý nhất là sự chú ý toàn tâm và quyền được cất lời. Nếu sự chú ý lỡ đi lang thang, em sẽ đưa nó trở về với người đang nói. Khi đang ở cạnh nhau thì chỉ nên ở cạnh nhau thôi.`,
          `<strong>Lắng nghe không thành kiến:</strong> không vội cho rằng "mình biết rồi", buông bỏ cái tôi để thấu cảm, như cách mình muốn được người khác lắng nghe.`,
          `<strong>Lắng nghe với sự chân thành:</strong> một trái tim rộng mở nuôi dưỡng tình thương và sự thấu hiểu.`
        ]},
        `Khi ta cất lời bằng sự tử tế và chân thành, lời nói tự tìm đường đến trái tim người nghe. Khi ta lắng nghe trọn vẹn, không thành kiến, ta tạo ra một không gian an toàn để người đối diện dám trút bỏ lớp vỏ bọc. Em còn cần học thêm rất nhiều để trở thành một người nói sẽ có người nghe, và nghe để người khác muốn nói.`
      ],
      theory: [
        { term: "Lắng nghe sâu (deep listening)", note: "Lắng nghe chỉ với một mục đích: giúp người kia vơi bớt khổ đau. Không ngắt lời, không sửa sai ngay, để họ được nói hết.", source: "Thích Nhất Hạnh" },
        { term: "Lắng nghe thấu cảm", note: "Carl Rogers xem sự chấp nhận vô điều kiện, thấu cảm chính xác và chân thành là ba điều kiện cốt lõi của một mối quan hệ giúp đỡ.", source: "Carl Rogers & Richard Farson, Active Listening (1957)" },
        { term: "Thiền trong đời thường", note: "Chánh niệm có thể thực hành qua mọi giác quan, trong từng việc nhỏ hằng ngày.", source: "Jan Chozen Bays, Chẳng cần ngồi yên cũng có thể thiền" }
      ],
      review: {
        group: "",
        works: [ { title: "Wonder", type: "Phim", by: "Stephen Chbosky (2017)" } ],
        format: "",
        paragraphs: [
          `Xem lại <em>Wonder</em> sau buổi học, em mới hiểu vì sao lòng từ ái và sự lắng nghe có sức chữa lành đến thế. Auggie Pullman bước vào trường học với khuôn mặt dị tật bẩm sinh và một giỏ đầy nỗi sợ. Nhưng vẻ đẹp của bộ phim không chỉ nằm ở nghị lực của Auggie, mà ở hành trình học cách lắng nghe và thấu hiểu của những người quanh cậu.`,
          `Em lặng người trước sự lắng nghe không thành kiến mà Jack Will và Summer dành cho Auggie. Khi bỏ qua lớp vỏ khác biệt, họ thấy một Auggie thông minh, hóm hỉnh, giàu tình cảm. Họ trao cho cậu "quyền được nói" và "sự có mặt trọn vẹn".`,
          `Bộ phim còn dạy em lắng nghe những điều không nói thành lời: nỗi cô đơn thầm lặng của Via, người chị luôn phải nhường sự quan tâm của bố mẹ cho em trai; sự áy náy của Jack Will khi lỡ lời làm bạn tổn thương. Nhờ lắng nghe từ ái, những vết nứt được hàn gắn bằng tha thứ.`,
          `Giao tiếp không phải là cuộc tranh luận đúng sai, mà là nghệ thuật trao đi sự tử tế. Lắng nghe bằng lòng từ ái không làm ta yếu đi, mà giúp trái tim đủ rộng để trân trọng mọi khác biệt.`
        ]
      },
      quotes: [
        { text: "Nếu phải chọn giữa làm người đúng và làm người tử tế, hãy chọn làm người tử tế.", cite: "Ý từ phim Wonder (2017)" },
        { text: "Khi chúng ta đang ở cạnh nhau thì chỉ nên ở cạnh nhau thôi.", cite: "Chiêm nghiệm Tuần 6" }
      ]
    },

    /* ============================ TUẦN 7 ============================ */
    {
      num: 7,
      module: "m2",
      title: "Gửi tình thương cho nhau",
      theme: "Thấu cảm lý trí, cảm xúc & hành động",
      excerpt: "Tình thương không phải điều gì xa xôi, mà là từng cử chỉ tử tế nhỏ nhặt mỗi ngày.",
      image: "",
      reflection: [
        `Nếu tuần trước dạy em lặng yên để lắng nghe, thì tuần 7 dẫn em đi sâu hơn vào hành trình mở rộng trái tim. Tình thương không phải lời nói đầu môi, mà là khả năng bước qua cái tôi để thật sự hiểu và hành động vì người khác.`,
        { h: "Nồi cơm của Khổng Tử" },
        `Câu chuyện nhắc em rằng ta rất dễ bị đánh lừa bởi những gì diễn ra ngay trước mắt mà vội phán xét. Nhìn một vấn đề từ nhiều phía là chìa khoá để giữ khách quan. Lòng từ ái bắt đầu từ một tâm trí biết lắng lại để tìm hiểu ngọn ngành thay vì áp lăng kính cá nhân lên thế giới.`,
        { h: "Totto-chan bên cửa sổ" },
        `Hình ảnh Totto-chan và ngôi trường Tomoe như một làn gió mát. Lòng tốt và sự lắng nghe vô điều kiện của thầy hiệu trưởng Kobayashi là minh chứng cho sức mạnh của một môi trường đầy tình thương.`,
        { h: "Cơ thể được thiết kế để hạnh phúc khi kết nối" },
        `Góc nhìn khoa học về các hormone hạnh phúc Dopamine, Serotonin, Oxytocin và Endorphins cho em thấy: khi ta trao đi một cái ôm hay một hành động tử tế, cơ thể cũng tự giải phóng những nguồn năng lượng an lành cho cả người trao lẫn người nhận.`,
        { h: "Ba cấp độ thấu cảm" },
        { list: [
          `<strong>Thấu cảm lý trí:</strong> đặt mình vào vị trí người khác để nhìn thế giới bằng đôi mắt của họ.`,
          `<strong>Thấu cảm cảm xúc:</strong> trái tim biết rung cảm, cùng cảm nhận niềm vui hay nỗi đau đối phương đang trải qua.`,
          `<strong>Thấu cảm hành động:</strong> cấp độ trọn vẹn nhất, khi sự thấu hiểu thành lời nói dịu dàng và hành động cụ thể để nâng đỡ người kia.`
        ]}
      ],
      theory: [
        { term: "Ba loại thấu cảm", note: "Goleman, dựa trên phân loại của Paul Ekman, chia thấu cảm thành nhận thức (hiểu người khác nghĩ gì), cảm xúc (cảm cùng họ) và trắc ẩn (được thúc đẩy để giúp). Chỉ khi có đủ cả ba, tương tác mới trọn vẹn.", source: "Daniel Goleman, \"Three Kinds of Empathy\" (2007)" },
        { term: "Oxytocin", note: "Hormone gắn với sự tin tưởng và gắn bó, được giải phóng qua tiếp xúc ấm áp như cái ôm hay sự quan tâm.", source: "Tổng hợp tài liệu khoa học thần kinh phổ thông" },
        { term: "Totto-chan bên cửa sổ", note: "Hồi ký của Kuroyanagi Tetsuko về trường Tomoe và thầy Kobayashi Sosaku.", source: "Kuroyanagi Tetsuko (1981)" }
      ],
      review: {
        group: "",
        works: [ { title: "Up", type: "Phim", by: "Disney · Pixar (2009)" } ],
        format: "",
        paragraphs: [
          `<em>Up</em> không đơn thuần là phim hoạt hình thiếu nhi, mà là khúc ca về tình yêu, mất mát và sức mạnh kết nối giữa những tâm hồn cô đơn. Ông Carl Fredricksen thu mình sau sự ra đi của Ellie, cộc lốc và lạnh lùng, nhưng sau lớp vỏ gai góc là trái tim cô đơn và kiệt sức vì cố bấu víu kỷ niệm.`,
          `Cậu bé Russell không đến bằng những bài học đạo đức lớn lao, mà bằng sự thấu cảm ngây thơ nhưng chân thành: kiên nhẫn đồng hành, lắng nghe và ở bên. Nhờ đó ông Carl học được cách khép lại cuốn sổ kỷ niệm, không phải để quên, mà để bắt đầu một chuyến phiêu lưu mới: yêu thương những người đang ở hiện tại.`,
          `Những quả bóng bay kéo ngôi nhà lên trời như biểu tượng của việc trút bỏ gánh nặng để trái tim nhẹ nhàng cất cánh. Gửi tình thương cho nhau, đôi khi chỉ là chấp nhận buông quá khứ và mở lòng với những tâm hồn đang ở cạnh mình.`
        ]
      },
      quotes: [
        { text: "Em mong mình có thể trở thành một điểm tựa ấm áp, gửi trao chút bình yên cho những người em may mắn được gặp gỡ trên đời.", cite: "Khép lại Tuần 7" }
      ]
    },

    /* ============================ TUẦN 8 ============================ */
    {
      num: 8,
      module: "m3",
      title: "Tình thương đích thực",
      theme: "Tứ vô lượng tâm: Từ, Bi, Hỷ, Xả",
      excerpt: "Trái tim chỉ thực sự mở ra khi cảm nhận được sự chân thành, thấu hiểu, tôn trọng và an toàn.",
      image: "",
      reflection: [
        `Bước sang Module 3, buổi học "Tình thương đích thực" chạm đến phần mềm mại nhất trong em. Lần đầu tiên em nhận ra trái tim con người vốn rất kiêu hãnh: nó khép chặt trước ép buộc, phán xét hay đòi hỏi, và chỉ mở ra khi cảm nhận được sự chân thành, thấu hiểu, tôn trọng và an toàn.`,
        { h: "Từ: khả năng hiến tặng niềm vui" },
        `Có những ngày năm nhất em lao vào học và hoạt động đến kiệt sức, đòi hỏi bản thân phải hoàn hảo, rồi nhìn vào gương chỉ thấy ánh mắt mệt mỏi. Cho đến một tối, em tự pha một ly trà ấm, tắt điện thoại và cho phép mình... không làm gì cả. Khoảnh khắc tự thưởng cho mình một khoảng trời bình yên đó là lúc em thực hành chất "Từ" với bản thân.`,
        { h: "Bi: khả năng vỗ về nỗi đau" },
        `Không phải thương hại, mà là dũng cảm đối diện với tổn thương bên trong. Em từng dằn vặt mình rất nhiều vì những thất bại. Chỉ khi học cách ôm lấy nỗi đau của mình, thầm thì "Không sao đâu, mình đã cố gắng lắm rồi", em mới đủ bao dung để nâng đỡ vết thương của người khác mà không vô tình làm họ đau thêm.`,
        { h: "Hỷ: vui trước hạnh phúc của người khác" },
        `Khi lòng không còn bị thiêu đốt bởi so sánh hay ghen tị, em mới có thể mỉm cười trọn vẹn trước thành công của bạn bè. Hạnh phúc của người khác cũng có thể là suối nguồn tưới mát cho em.`,
        { h: "Xả: buông bỏ, không bám chấp" },
        `Buông bỏ không phải từ bỏ, mà là trả lại tự do cho cả mình và người. "Xả" giúp em nhìn mọi người bằng đôi mắt của hiện tại, không đem lỗi lầm quá khứ của họ để đong đếm giá trị hôm nay.`,
        `Muốn hiểu nỗi đau của người khác, trước hết phải học cách ôm lấy nỗi đau của chính mình. Yêu thương hoá ra cũng là một nghệ thuật.`
      ],
      theory: [
        { term: "Tứ vô lượng tâm", note: "Từ (maitri), Bi (karuna), Hỷ (mudita), Xả (upeksha) là bốn yếu tố của tình thương chân thật. Tình thương không có bốn yếu tố này dễ biến thành chiếm hữu và khổ đau.", source: "Thích Nhất Hạnh, Hiểu và Thương (Teachings on Love)" },
        { term: "Tự trắc ẩn đi trước trắc ẩn", note: "Người biết tử tế với chính mình có xu hướng kiên nhẫn và bao dung với người khác hơn.", source: "Kristin Neff, Self-Compassion (2011)" }
      ],
      review: {
        group: "Nhóm 7",
        works: [ { title: "Good Will Hunting", type: "Phim", by: "Gus Van Sant (1997)" } ],
        format: "",
        paragraphs: [
          `Will Hunting là một thiên tài toán học nhưng sống bốc đồng, ngông cuồng và luôn "xù lông nhím" với cả thế giới. Sau lớp vỏ bất cần là một đứa trẻ mang vết sẹo của bạo hành và ruồng bỏ. Cậu dựng tường thành, từ chối mọi sự giúp đỡ vì sợ bị tổn thương lần nữa.`,
          `Nhà tâm lý Sean Maguire bước vào thế giới của Will không bằng thái độ bề trên, không phán xét, không đòi cậu thay đổi ngay. Thầy mang đến thứ Will thiếu nhất: sự chân thành, tôn trọng và an toàn.`,
          `Cảnh khiến em rơi nước mắt là khi thầy Sean nhìn thẳng vào mắt Will và lặp đi lặp lại: <em>"It's not your fault"</em>. Câu nói đơn sơ, thốt ra bằng tất cả lòng Bi, đã đập tan bức tường băng giá Will dựng suốt bao năm.`,
          `Phần review của Nhóm 7 để lại trong em nhiều ấn tượng: các bạn đưa ra nhiều góc nhìn thú vị, phân tích đa chiều, sâu sắc và rất diễn cảm. Cách các bạn chắt lọc ngôn từ mềm mại, giàu chất thơ khiến câu chuyện chữa lành của nhân vật sống động hơn bao giờ hết.`
        ]
      },
      quotes: [
        { text: "Khi chúng ta nuôi dưỡng và hỗ trợ cho hạnh phúc của riêng mình, chúng ta đang nuôi dưỡng khả năng yêu của chúng ta.", cite: "Ghi chép từ bài giảng Tuần 8" },
        { text: "It's not your fault.", cite: "Sean Maguire, Good Will Hunting (1997)" }
      ]
    },

    /* ============================ TUẦN 9 ============================ */
    {
      num: 9,
      module: "m3",
      title: "Ta thấy mình trong nhau",
      theme: "Tương tức, tương nhập & tình yêu độc lập",
      excerpt: "Yêu không phải là tan chảy vào nhau, mà là đứng cạnh nhau như hai cây mạnh mẽ, cùng vươn về phía ánh sáng.",
      image: "",
      reflection: [
        `Tuần 9 cho em lời giải dịu dàng cho những băn khoăn về tình yêu và sự kết nối: yêu thương không phải đánh mất mình để làm vừa lòng thế giới, mà là giữ vững cội rễ của bản thân trong khi vẫn dang tay đón sự hiện diện của người khác.`,
        `Bài học mở đầu bằng lời nhắc: <em>đừng chạy theo những gì không phải là của mình</em>. Em cũng từng gồng mình chạy theo những chuẩn mực hay mối quan hệ không cùng tần số. Chỉ khi dừng lại, em mới thấy sự mệt mỏi của việc đánh mất mình để tìm sự công nhận.`,
        { h: "Tình yêu là kết nối giữa hai người độc lập" },
        `Chúng ta đến với nhau không như hai mảnh ghép khuyết đi tìm bù đắp, mà như hai chỉnh thể trọn vẹn tự nguyện bước song hành. Giữa hai cái cây luôn cần một khoảng vừa đủ để gió lùa qua và nắng chiếu xuống; tình yêu cũng cần khoảng riêng để mỗi người được lớn lên theo cách của mình.`,
        { h: "Interbeing: tương tức" },
        `Độc lập không có nghĩa là cô độc. Như trong một tờ giấy có ánh mặt trời, có đám mây, có giọt mưa, trong con người em hôm nay cũng có gia đình, bạn bè, thầy cô và cả những người em từng lướt qua. Hiểu được tương tức, em học cách trân trọng người khác sâu hơn, vì làm tổn thương một ai đó cũng là làm tổn thương một phần sự sống đang kết nối với chính mình.`
      ],
      theory: [
        { term: "Tương tức (Interbeing)", note: "Không có gì tồn tại độc lập: nhìn sâu vào tờ giấy sẽ thấy đám mây, cơn mưa, cái cây và người tiều phu. Mình có mặt vì người khác có mặt.", source: "Thích Nhất Hạnh, The Heart of Understanding" },
        { term: "Hai cây đứng cạnh nhau", note: "Hình ảnh gần với Kahlil Gibran trong The Prophet: hai cây sồi và bách không mọc dưới bóng của nhau, như những người yêu nhau vẫn cần khoảng trống giữa họ.", source: "Kahlil Gibran, The Prophet (1923), chương \"On Marriage\"" }
      ],
      review: {
        group: "",
        works: [ { title: "Turning Red", type: "Phim", by: "Disney · Pixar (2022)" } ],
        format: "",
        paragraphs: [
          `Câu chuyện của Mei Lee 13 tuổi như thước phim phản chiếu những giằng xé rất thật khi trưởng thành. Tình yêu của bà Ming dành cho con rất lớn, nhưng lại là thứ tình yêu khiến hai mẹ con "tan chảy vào nhau": ranh giới cá nhân bị xoá nhoà và Mei phải sống cuộc đời mẹ mong muốn. Chú gấu trúc đỏ mỗi khi cảm xúc dâng trào chính là tiếng nói thật nhất của một bản thể đang khao khát được cất lời.`,
          `Em xúc động nhất khi Mei quyết định không phong ấn gấu trúc đỏ mà giữ nó như một phần con người mình. Và trong thế giới tâm linh, khi Mei thấy cô bé Ming thuở nhỏ khóc vì áp lực từ bà ngoại, phép màu "ta thấy mình trong nhau" đã thực sự diễn ra: trong Mei có nỗi sợ của mẹ, và trong mẹ cũng từng có khao khát tự do như Mei.`,
          `Bà Ming học cách lùi lại một bước; Mei vẫn giữ trọn tình thương gia đình trong khi tự tin bước trên con đường riêng.`
        ]
      },
      quotes: [
        { text: "Yêu không phải là tan chảy vào nhau, mà là đứng cạnh nhau như hai cây mạnh mẽ, cùng vươn cao về phía ánh sáng.", cite: "Hình ảnh từ bài giảng Tuần 9" },
        { text: "Trưởng thành là khi ta dám ôm trọn lấy chú gấu trúc đỏ bên trong mình.", cite: "Chiêm nghiệm qua Turning Red" }
      ]
    },

    /* ============================ TUẦN 10 =========================== */
    {
      num: 10,
      module: "m3",
      title: "Đi như một dòng sông",
      theme: "Vô thường, tuỳ duyên & lối sống tỉnh thức",
      excerpt: "Be a river, just flow. Dòng nước một khi dừng lại sẽ hoá thành ao tù.",
      image: "",
      reflection: [
        `Bài học tuần 10 như một khúc thiền ca dịu mát. Em nhận ra hành trình trưởng thành và kết nối của mỗi người suy cho cùng mang dáng dấp một dòng sông: có khúc phẳng lặng soi bóng mây trời, có đoạn êm ả, và có cả ghềnh thác cuộn trào.`,
        `Triết lý <em>Be a river, just flow</em> nhắc em rằng nước dừng lại sẽ thành ao tù. Biến cố, thăng trầm hay niềm vui đều là một phần tự nhiên của dòng chảy; chỉ cần tâm không ngừng vận động và học hỏi, thác ghềnh rồi cũng hoá thành trải nghiệm quý.`,
        `Điều em ngưỡng mộ nhất ở dòng sông là tinh thần tiếp nhận vô điều kiện: đón mọi dòng suối hợp lưu, bao dung cả cành khô, rác rưởi, rồi âm thầm lắng lọc thành phù sa bồi cho đôi bờ. Sống như dòng sông là mở rộng dung tích trái tim, không oán trách điều bất như ý mà chuyển hoá chúng thành sự trưởng thành.`,
        `Em rung động trước hình ảnh: <em>dòng sông đã hiểu mây cũng là nước; bầu trời, mặt trời và trăng sao đều có trong sông</em>. Khi mặt nước đủ tĩnh, cả bầu trời tự soi xuống. Khi tâm em bình yên, em thấy mọi người, mọi vật đều liên hệ mật thiết với mình.`,
        { h: "Vô thường và tuỳ duyên" },
        `Vô thường dạy em trân trọng từng khoảnh khắc, vì chẳng dòng nước nào chảy qua hai lần trên một khúc sông. Tuỳ duyên giúp em buông bỏ sự cưỡng cầu, mềm mại nương theo hoàn cảnh nhưng vẫn giữ trọn hướng về biển lớn.`
      ],
      theory: [
        { term: "Vô thường (anicca)", note: "Mọi hiện tượng đều thay đổi. Hiểu vô thường không làm ta bi quan mà giúp ta trân quý hiện tại.", source: "Thích Nhất Hạnh, Đường xưa mây trắng" },
        { term: "Không ai tắm hai lần trên một dòng sông", note: "Tư tưởng cổ của Heraclitus về sự biến dịch không ngừng, gặp gỡ với quan niệm vô thường của phương Đông.", source: "Heraclitus, thế kỷ 6 TCN" },
        { term: "Sống tỉnh thức (mindful living)", note: "Mang chánh niệm vào từng hoạt động hằng ngày thay vì chỉ trong giờ thiền.", source: "Đề cương Buổi 10" }
      ],
      review: {
        group: "",
        works: [
          { title: "Nhân sinh đại sự (Lighting Up the Stars)", type: "Phim", by: "Lưu Giang Giang (2022)" },
          { title: "Bước chậm lại giữa thế gian vội vã", type: "Sách", by: "Hae Min" }
        ],
        format: "",
        paragraphs: [
          { h: "Nhân sinh đại sự" },
          `Phim lấy bối cảnh một tiệm tang lễ, nơi tưởng chỉ có u ám và chia ly. Mạc Tam Muội ban đầu sống bế tắc, cộc cằn và đầy định kiến, như một khúc sông bị tắc nghẽn bởi tổn thương. Sự xuất hiện của cô bé mồ côi Võ Tiểu Văn như dòng suối nhỏ trong trẻo đánh thức dòng chảy yêu thương trong anh.`,
          `Qua công việc "những người trồng sao trên bầu trời", tiễn đưa người đã khuất, bộ phim chạm đến vô thường. Trước ranh giới sinh tử, mọi hơn thua, oán giận trở nên nhỏ bé. Như dòng sông đón nhận tất cả rồi mang lại sự sống, lòng trắc ẩn đã thắp sáng những ngôi sao giữa đêm u tối nhất.`,
          { h: "Bước chậm lại giữa thế gian vội vã" },
          `Nếu bộ phim cho em thấy sự bao dung trước vô thường, thì cuốn sách giúp em điều tiết tốc độ dòng chảy của chính mình. Giữa nhịp sống sinh viên đầy áp lực đồng trang lứa, em từng bị cuốn theo lũ xiết của lo âu và so sánh.`,
          `Những trang viết giản dị của thầy Hae Min cho em hiểu: thế gian vốn không vội, chỉ có tâm trí ta đang vội. Tuỳ duyên không phải buông xuôi, mà là giữ một trái tim bình an giữa dòng đời, biết lúc nào cần mạnh mẽ vượt ghềnh, lúc nào cần dịu dàng lặng lẽ.`
        ]
      },
      quotes: [
        { text: "Thế gian vốn dĩ không vội vã, chỉ có tâm trí ta đang vội vã mà thôi.", cite: "Tinh thần của Hae Min, Bước chậm lại giữa thế gian vội vã" },
        { text: "Chỉ cần giữ cho tâm mình rộng mở, mềm mại và không ngừng chảy, em sẽ luôn tìm thấy bình yên trên từng dặm đường.", cite: "Khép lại Tuần 10" }
      ]
    }
  ],

  /* ------------------------------------------------------------------
     6. GÓC THỰC HÀNH
     `note`: ghi số liệu thật của bạn (ví dụ "21/21 ngày"), để "" sẽ ẩn.
     ------------------------------------------------------------------ */
  practices: [
    { icon: "bell",   name: "Nghe chuông & dừng lại",  desc: "Mỗi khi chuông điện thoại hay chuông chánh niệm vang lên, dừng lại hít thở sâu 3 hơi.", note: "" },
    { icon: "lotus",  name: "Thiền ngắn 3-5-10 phút", desc: "Tăng dần thời lượng qua 3 tuần: 3 phút, rồi 5 phút, rồi 10 phút.", note: "" },
    { icon: "camera", name: "Góc ảnh tỉnh thức",       desc: "Ghi lại khoảnh khắc khiến em ngạc nhiên, hạnh phúc hay xúc động.", note: "" },
    { icon: "leaf",   name: "Nhật ký biết ơn",         desc: "3 điều biết ơn mỗi ngày, liên tục 30 ngày từ 05/10 đến 03/11/2026.", note: "30/30 ngày · 90 điều" }
  ],

  /* ------------------------------------------------------------------
     7. NHẬT KÝ BIẾT ƠN 30 NGÀY (minh chứng nguyên văn)
     ------------------------------------------------------------------ */
  gratitudeIntro: `Thực hành lòng biết ơn không chỉ là một bài tập trên lớp, mà là cách em tưới tắm cho mảnh vườn tâm hồn mỗi ngày. Suốt 30 ngày, từ những cơn gió giao mùa, một ánh mắt khích lệ cho đến những vấp váp nhỏ nhặt, tất cả đều được em gói ghém lại bằng sự trân trọng để nhận ra rằng hạnh phúc vốn dĩ chưa bao giờ ở đâu xa.`,
  gratitude30Days: [
    { day: 1,  weekday: "Thứ hai",   date: "05/10/2026", items: ["Em biết ơn vì hôm nay thời tiết dịu mát hơn nhiều, cảm giác mùa thu đã gõ cửa.", "Em biết ơn vì có một gia đình khỏe mạnh, thuận hòa.", "Em biết ơn rằng em đã được tham gia lớp Trí tuệ cảm xúc của cô Kim Dung."] },
    { day: 2,  weekday: "Thứ ba",    date: "06/10/2026", items: ["Em biết ơn ly cà phê sữa ấm áp buổi sáng đã giúp em tỉnh táo bắt đầu ngày mới.", "Em biết ơn bác bảo vệ cổng trường đã mỉm cười thật hiền khi em dắt xe qua.", "Em biết ơn chính bản thân mình vì đã kiên nhẫn hoàn thành xong phần bài tập khó."] },
    { day: 3,  weekday: "Thứ tư",    date: "07/10/2026", items: ["Em biết ơn cơn gió heo may nhè nhẹ trên đường đi học về làm lòng em dịu lại sau một ngày dài.", "Em biết ơn bữa cơm tối mẹ nấu với toàn những món em thích.", "Em biết ơn các bạn trong Nhóm 1 vì đã luôn nhiệt tình, trách nhiệm và lắng nghe ý kiến của nhau."] },
    { day: 4,  weekday: "Thứ năm",   date: "08/10/2026", items: ["Em biết ơn một giấc ngủ sâu và trọn vẹn sau những ngày chạy deadline căng thẳng.", "Em biết ơn cuốn sách “999 lá thư gửi cho chính mình” em vô tình đọc được ở thư viện đã mở ra cho em một góc nhìn mới mẻ.", "Em biết ơn cơ thể khỏe mạnh này đã luôn bền bỉ đồng hành cùng em qua mọi hoạt động."] },
    { day: 5,  weekday: "Thứ sáu",   date: "09/10/2026", items: ["Em biết ơn nắng thu vàng ươm trải nhẹ qua khung cửa sổ phòng học buổi sáng.", "Em biết ơn cuộc điện thoại hỏi thăm đầy ấm áp của ông bà nội từ quê nhà.", "Em biết ơn khoảnh khắc em biết dừng lại một nhịp để hít thở sâu thay vì vội vàng nóng nảy."] },
    { day: 6,  weekday: "Thứ bảy",   date: "10/10/2026", items: ["Em biết ơn buổi sáng cuối tuần thảnh thơi không phải vội vã đặt báo thức.", "Em biết ơn cuộc trò chuyện rôm rả cùng hội bạn thân ở quán trà quen thuộc.", "Em biết ơn những bản nhạc không lời dịu êm đã giúp tâm trí em được thả lỏng hoàn toàn."] },
    { day: 7,  weekday: "Chủ nhật",  date: "11/10/2026", items: ["Em biết ơn mùi hương hoa sữa thoang thoảng đầu mùa trên con phố nhỏ gần khu trọ.", "Em biết ơn những khoảng lặng cuối tuần giúp em tự nhìn lại và vỗ về cảm xúc của chính mình.", "Em biết ơn vì xung quanh em luôn có những người bạn tốt sẵn sàng sẻ chia khi em cần."] },
    { day: 8,  weekday: "Thứ hai",   date: "12/10/2026", items: ["Em biết ơn không gian cởi mở, không phán xét của lớp học Trí tuệ cảm xúc mỗi đầu tuần.", "Em biết ơn lời động viên chân thành của cô Kim Dung đã tiếp thêm cho em rất nhiều sự tự tin.", "Em biết ơn vì hôm nay em đã thực sự lắng nghe câu chuyện của một người bạn bằng cả trái tim."] },
    { day: 9,  weekday: "Thứ ba",    date: "13/10/2026", items: ["Em biết ơn cơn mưa thu bất chợt đã gột rửa hết khói bụi và sự oi bức của phố phường.", "Em biết ơn chiếc ô nhỏ trong cặp đã giúp em không bị ướt trên đường từ giảng đường về nhà.", "Em biết ơn những thử thách trong học tập vì nhờ đó em nhận ra giới hạn của bản thân có thể vươn xa hơn mình nghĩ."] },
    { day: 10, weekday: "Thứ tư",    date: "14/10/2026", items: ["Em biết ơn ánh mắt khích lệ của các bạn cùng lớp trong buổi thảo luận nhóm hôm nay.", "Em biết ơn chị trợ giảng đã luôn chu đáo nhắc nhở và hỗ trợ lớp mình từng chút một.", "Em biết ơn vì em đã học được cách nói lời \"không\" một cách nhẹ nhàng nhưng dứt khoát để bảo vệ năng lượng của mình."] },
    { day: 11, weekday: "Thứ năm",   date: "15/10/2026", items: ["Em biết ơn bầu trời chiều nay xanh trong và cao vợi với những đám mây bồng bềnh thật đẹp.", "Em biết ơn bác bán hàng rong đã hào phóng cho em thêm một chút xôi nóng hổi buổi sáng.", "Em biết ơn sự bình yên trong tâm trí khi em biết buông bỏ những lo âu về chuyện chưa tới."] },
    { day: 12, weekday: "Thứ sáu",   date: "16/10/2026", items: ["Em biết ơn chiếc giường êm ái đã ôm lấy sự mệt mỏi của em sau một tuần học tập chăm chỉ.", "Em biết ơn tin nhắn quan tâm bất ngờ từ một người bạn cũ lâu ngày không liên lạc.", "Em biết ơn vì hôm nay em đã không còn tự trách móc bản thân khi vô tình mắc một lỗi nhỏ."] },
    { day: 13, weekday: "Thứ bảy",   date: "17/10/2026", items: ["Em biết ơn chuyến xe buýt cuối tuần đưa em về thăm nhà an toàn và thuận lợi.", "Em biết ơn cái ôm ấm áp của mẹ ngay khi em vừa bước chân qua cánh cổng.", "Em biết ơn cảm giác được bé lại và vô lo vô nghĩ khi ở trong vòng tay gia đình."] },
    { day: 14, weekday: "Chủ nhật",  date: "18/10/2026", items: ["Em biết ơn tiếng chim hót ríu rít ngoài vườn nhà đánh thức em dậy vào buổi sớm mai.", "Em biết ơn những lời dặn dò giản dị nhưng đầy yêu thương của bố trước giờ em quay lại thành phố.", "Em biết ơn túi đồ ăn quê mẹ chuẩn bị tỉ mỉ mang theo cho cả tuần học mới."] },
    { day: 15, weekday: "Thứ hai",   date: "19/10/2026", items: ["Em biết ơn những bài học sâu sắc về lòng từ ái và sự thấu cảm trong tiết học hôm nay.", "Em biết ơn sự chân thành của các bạn trong lớp khi dũng cảm chia sẻ những tổn thương của riêng mình.", "Em biết ơn vì trái tim em ngày càng trở nên mềm mại và bao dung hơn với mọi người xung quanh."] },
    { day: 16, weekday: "Thứ ba",    date: "20/10/2026", items: ["Em biết ơn những người phụ nữ tuyệt vời trong cuộc đời mình, đặc biệt là mẹ, cô giáo và các bạn nữ quanh em.", "Em biết ơn những lời chúc ngọt ngào và những bông hoa xinh xắn nhận được trong ngày hôm nay.", "Em biết ơn chính mình vì đã luôn nỗ lực học cách yêu thương và trân trọng bản thân mỗi ngày."] },
    { day: 17, weekday: "Thứ tư",    date: "21/10/2026", items: ["Em biết ơn sự ăn ý tuyệt vời của các thành viên Nhóm 1 khi cùng nhau lên ý tưởng cho dự án cuối kỳ.", "Em biết ơn những góc nhìn trái chiều trong lúc làm việc nhóm vì nhờ đó ý tưởng của tụi em trở nên hoàn thiện hơn.", "Em biết ơn ly trà đào mát lạnh đã giải nhiệt cho buổi họp nhóm kéo dài suốt buổi chiều."] },
    { day: 18, weekday: "Thứ năm",   date: "22/10/2026", items: ["Em biết ơn khoảnh khắc em ngồi yên lặng ngắm đôi chim bồ câu trắng bên ngoài ô cửa sổ phòng trọ.", "Em biết ơn đôi chân khỏe mạnh đã đưa em đi qua bao con đường quen thuộc của thời sinh viên.", "Em biết ơn những bài học từ sai lầm cũ đã dạy em cách trưởng thành và điềm tĩnh hơn."] },
    { day: 19, weekday: "Thứ sáu",   date: "23/10/2026", items: ["Em biết ơn không khí se lạnh dễ chịu của những ngày cuối tháng Mười.", "Em biết ơn sự giúp đỡ nhiệt tình của một người bạn cùng lớp khi em chưa hiểu rõ phần kiến thức mới.", "Em biết ơn vì hôm nay em đã giữ được nụ cười trên môi suốt cả ngày dài."] },
    { day: 20, weekday: "Thứ bảy",   date: "24/10/2026", items: ["Em biết ơn một buổi chiều cuối tuần được tự tay dọn dẹp và làm mới lại góc học tập của mình.", "Em biết ơn bộ phim ý nghĩa em vừa xem đã chạm đến những góc khuất dịu dàng nhất trong tâm hồn.", "Em biết ơn sự tự do của tuổi trẻ, cho phép em được trải nghiệm, được sai và được lớn lên."] },
    { day: 21, weekday: "Chủ nhật",  date: "25/10/2026", items: ["Em biết ơn bát phở nóng hổi buổi sáng cuối tuần làm ấm sực cả cơ thể.", "Em biết ơn khoảng thời gian tĩnh lặng để em viết ra những suy nghĩ ngổn ngang trong lòng.", "Em biết ơn vì em luôn có một mái nhà bình yên để trở về sau mọi giông bão."] },
    { day: 22, weekday: "Thứ hai",   date: "26/10/2026", items: ["Em biết ơn tọa đàm mình tham gia hôm nay đã giúp em nhận ra rất nhiều điều ý nghĩa.", "Em biết ơn giọng nói truyền cảm và đầy năng lượng chữa lành của cô Kim Dung trên bục giảng.", "Em biết ơn vì em đã học được cách chấp nhận sự vô thường của cuộc sống một cách bình thản."] },
    { day: 23, weekday: "Thứ ba",    date: "27/10/2026", items: ["Em biết ơn những tia nắng ấm áp hiếm hoi len lỏi qua tán cây xanh trên sân trường.", "Em biết ơn sự kiên trì của cả nhóm khi cùng nhau tỉ mỉ hoàn thiện từng chi tiết nhỏ cho sản phẩm sắp tới.", "Em biết ơn đôi tay khéo léo đã giúp em biến những ý tưởng trên giấy thành hiện thực."] },
    { day: 24, weekday: "Thứ tư",    date: "28/10/2026", items: ["Em biết ơn một ngày trôi qua êm đềm, không có bất kỳ sự cố hay muộn phiền nào ghé thăm.", "Em biết ơn những lời góp ý thẳng thắn nhưng đầy thiện chí của bạn bè dành cho phần trình bày thử của em.", "Em biết ơn vì bản thân em đã không còn sợ hãi trước những lời nhận xét nữa."] },
    { day: 25, weekday: "Thứ năm",   date: "29/10/2026", items: ["Em biết ơn chiếc áo khoác mỏng đủ giữ ấm cho em trong buổi sáng sớm sương giăng nhẹ.", "Em biết ơn sự kết nối diệu kỳ giữa những con người vốn xa lạ nay trở thành những người bạn đồng hành thân thiết.", "Em biết ơn những giây phút được cười thật sảng khoái bên cạnh những người bạn cùng phòng."] },
    { day: 26, weekday: "Thứ sáu",   date: "30/10/2026", items: ["Em biết ơn sự chuẩn bị chu đáo của cả nhóm trước thềm buổi thuyết trình quan trọng.", "Em biết ơn nhịp tim bình ổn và sự tự tin của chính mình khi đứng trước đám đông.", "Em biết ơn mọi trải nghiệm trong tháng Mười đã tô vẽ nên một bức tranh thanh xuân thật rực rỡ."] },
    { day: 27, weekday: "Thứ bảy",   date: "31/10/2026", items: ["Em biết ơn ngày cuối cùng của tháng Mười thật dịu dàng với niềm vui tột cùng là kết quả IELTS từ em gái em.", "Em biết ơn vì nhìn lại một tháng qua, em thấy mình đã điềm đạm và biết yêu thương bản thân hơn rất nhiều.", "Em biết ơn những người đã bước qua cuộc đời em, dù ở lại hay rời đi đều để lại những bài học quý giá."] },
    { day: 28, weekday: "Chủ nhật",  date: "01/11/2026", items: ["Em biết ơn ngày đầu tiên của tháng Mười Một mang theo làn gió se lạnh đặc trưng của đầu đông.", "Em biết ơn sự tĩnh tại trong tâm hồn khi em ngồi hít thở sâu và lắng nghe nhịp đập trái tim mình.", "Em biết ơn nguồn năng lượng tích cực đang chảy trôi bên trong em để sẵn sàng cho những chặng đường mới."] },
    { day: 29, weekday: "Thứ hai",   date: "02/11/2026", items: ["Em biết ơn ánh mắt thích thú và những tràng pháo tay của cô cùng cả lớp dành cho sản phẩm của nhóm em.", "Em biết ơn từng giọt mồ hôi và sự nỗ lực không ngừng nghỉ của các thành viên Nhóm 1 suốt thời gian qua.", "Em biết ơn cảm giác tự hào khi công sức và tâm huyết của mình được nhìn thấy và trân trọng."] },
    { day: 30, weekday: "Thứ ba",    date: "03/11/2026", items: ["Em biết ơn hành trình 30 ngày viết nhật ký đã giúp em nhận ra hạnh phúc vốn nằm ở những điều bình dị nhất.", "Em biết ơn lớp học Trí tuệ cảm xúc & Giao tiếp xã hội vì đã gieo vào lòng em hạt mầm của sự thấu cảm và bình an.", "Em biết ơn chính mình vì đã luôn giữ một trái tim rộng mở, dịu dàng và biết ơn cuộc đời này."] }
  ],

  /* ------------------------------------------------------------------
     7b. FINAL PITCH · 11 nhóm lớp FLF1010-03
     Mỗi nhóm là một hoa đăng trên hồ và một mục gập mở bên dưới.
     Muốn ẩn cả phần này: đổi show thành false.

       group   : tên nhóm
       title   : tên dự án
       accent  : màu hoa đăng, lấy từ sản phẩm của nhóm
       blocks  : nội dung, theo đúng thứ tự trong bài viết gốc
                 `Đoạn văn`
                 { figs: [{ img: "./assets/pitch/ten-anh.webp", w: rộng, h: cao }],
                   caption: "chú thích chung cho các ảnh trong nhóm" }
     ------------------------------------------------------------------ */
  finalPitch: {
    show: true,
    title: "Final Pitch: Hành trình ra biển lớn",
    heading: "Tổng hợp chiêm nghiệm về dự án Final Pitch của 11 nhóm",
    intro: "Bài tập cuối khoá của các nhóm: chọn một chủ đề trong khoá học, chia sẻ những chiêm nghiệm và kế hoạch vận dụng vào cuộc sống và học tập.",
    pitches: [
      {
        group: "Nhóm 1",
        title: "Boardgame “Hệ Mặt Trời Cảm Xúc”",
        accent: "#A98BE8",
        blocks: [
          `Nhìn lại quá trình thực hiện sản phẩm Final Pitch boardgame <strong>“Hệ Mặt Trời Cảm Xúc”</strong> cùng các thành viên nhóm 1, em nhận ra rằng việc tạo ra một trò chơi không đơn thuần là nghĩ ra ý tưởng thú vị hay thiết kế một sản phẩm đẹp mắt, mà còn là quá trình liên tục cân nhắc xem làm thế nào để truyền tải được thông điệp mình mong muốn đến người chơi. Ban đầu, nhóm lựa chọn phát triển trò chơi dựa trên cơ chế quen thuộc của Cờ tỷ phú, nhưng càng đi sâu vào quá trình thiết kế, em càng nhận ra việc đưa những kiến thức về trí tuệ cảm xúc và giao tiếp xã hội vào một boardgame có tính giải trí là điều không hề đơn giản. Nhóm phải suy nghĩ rất nhiều về cách xây dựng các hành tinh, thẻ tình huống và câu hỏi chiêm nghiệm sao cho người chơi không cảm thấy mình đang học một bài học lý thuyết, mà thực sự được trải nghiệm, suy nghĩ và nhìn nhận lại bản thân.`,
          { figs: [
            { img: "./assets/pitch/nhom-01-1.webp", w: 1800, h: 1350 }
          ], caption: "Sản phẩm Boardgame “Hệ Mặt Trời Cảm Xúc” của nhóm em (nhóm 1)." },
          `Một trong những điều em thấy khó khăn nhất là tìm được sự cân bằng giữa tính giải trí và chiều sâu nội dung. Bởi cảm xúc vốn là một chủ đề khá trừu tượng và mang tính cá nhân, nên không phải tình huống nào cũng có một đáp án đúng hoặc sai tuyệt đối. Nhóm cần cân nhắc cách đặt câu hỏi, xây dựng tình huống và hướng dẫn người chơi phản hồi sao cho vừa dễ hiểu, vừa không áp đặt cách nhìn nhận cảm xúc của bất kỳ ai. Qua quá trình xây dựng luật chơi, hoàn thiện các thẻ nội dung và Playtest, em nhận ra rằng một cơ chế dù nghe có vẻ hợp lý trên lý thuyết vẫn có thể chưa thực sự phù hợp khi đưa vào trải nghiệm thực tế. Những phản hồi từ quá trình chơi thử giúp nhóm nhìn ra các điểm chưa hợp lý và hiểu rằng việc điều chỉnh, thậm chí thay đổi những ý tưởng ban đầu, là một phần rất cần thiết để sản phẩm ngày càng hoàn thiện.`,
          `Sau cùng, điều em nhận được từ dự án không chỉ là kinh nghiệm thiết kế một boardgame, mà còn là cơ hội để hiểu sâu hơn về chính chủ đề mà nhóm đang nghiên cứu. Khi tạo ra một trò chơi khuyến khích mọi người nhận diện cảm xúc, lắng nghe và thấu hiểu người khác, em cũng có dịp nhìn lại cách bản thân tiếp nhận cảm xúc và giao tiếp trong cuộc sống hằng ngày. Em nhận ra rằng đôi khi điều quan trọng không phải là vội vàng đưa ra lời khuyên hay phán xét một hành động, mà là dành thời gian tìm hiểu điều gì thực sự đang diễn ra bên trong mỗi người. Có lẽ đây cũng chính là giá trị lớn nhất mà em mong muốn <strong>“Hệ Mặt Trời Cảm Xúc”</strong> có thể mang lại: không chỉ là một trò chơi để mọi người cùng vui, mà còn là một không gian đủ thoải mái để mỗi người được chia sẻ, được lắng nghe và hiểu nhau hơn.`
        ]
      },
      {
        group: "Nhóm 2",
        title: "“Feeloria” - Trạm cảm xúc",
        accent: "#F08FB0",
        blocks: [
          `Qua phần trình bày Final Pitch của nhóm 2, em cảm nhận được ý nghĩa của dự án “Phía sau nụ cười - Khi mạnh mẽ không còn là lựa chọn”. Em đặc biệt ấn tượng với ý tưởng xây dựng <strong>FEELORIA</strong> như một không gian để mọi người có thể tự do chia sẻ những cảm xúc, tâm tư mà đôi khi họ chưa biết bày tỏ cùng ai. Điều khiến em suy nghĩ là trong cuộc sống, chúng ta thường quen với việc phải tỏ ra vui vẻ, mạnh mẽ và che giấu những khó khăn của bản thân. Tuy nhiên, không phải lúc nào mạnh mẽ cũng là lựa chọn duy nhất.`,
          `Em nghĩ rằng dự án đã gửi gắm một thông điệp rất nhân văn: mỗi người đều có quyền được yếu lòng, được bộc lộ những cảm xúc không hoàn hảo mà không cần cảm thấy có lỗi hay xấu hổ. Đây cũng là lời nhắc nhở em nên quan tâm nhiều hơn đến những cảm xúc phía sau nụ cười của những người xung quanh.`,
          { figs: [
            { img: "./assets/pitch/nhom-02-1.webp", w: 964, h: 877 }
          ], caption: "Giao diện Google Form dự án “FEELORIA”." }
        ]
      },
      {
        group: "Nhóm 3",
        title: "Website “Khu Vườn Cảm Xúc”",
        accent: "#7DB47C",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-03-1.webp", w: 1377, h: 865 }
          ], caption: "Giao diện website “Khu Vườn Cảm Xúc” của nhóm 3." },
          `Qua phần trình bày của nhóm 3, em khá ấn tượng với dự án website <strong>“Khu Vườn Cảm Xúc”</strong> không chỉ bởi giao diện màu sắc vô cùng “chữa lành” mà còn ấn tượng với cách nhóm sử dụng hình ảnh khu vườn để truyền tải thông điệp về việc chăm sóc sức khỏe cảm xúc.`,
          `Em đặc biệt thích ý tưởng không phân chia cảm xúc thành tích cực hay tiêu cực, mà xem mỗi cảm xúc đều có giá trị và xứng đáng được đón nhận. Bên cạnh đó, việc lồng ghép các phương pháp tâm lý như <em>Stop - Breathe - Notice - Reflect - Respond</em> vào những hoạt động gần gũi giúp kiến thức trở nên dễ tiếp cận và có tính ứng dụng hơn trong cuộc sống. Qua dự án, em nhận ra rằng chăm sóc cảm xúc không nhất thiết phải bắt đầu từ những điều lớn lao, mà đôi khi chỉ cần dành một chút thời gian mỗi ngày để nhận diện và thấu hiểu bản thân.`
        ]
      },
      {
        group: "Nhóm 4",
        title: "Website “The Inner Mirror”",
        accent: "#A78BD6",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-04-1.webp", w: 1354, h: 723 }
          ], caption: "Giao diện website “The Inner Mirror” của nhóm 4." },
          `Qua phần trình bày của nhóm 4, em khá ấn tượng với dự án <strong>“The Inner Mirror”</strong> và ý tưởng sử dụng bộ bài Tarot làm nguồn cảm hứng để khơi gợi sự khám phá bản thân. Em thích cách nhóm không hướng đến việc đưa ra những câu trả lời đúng sai hay lời khuyên có sẵn, mà sử dụng các hình ảnh biểu tượng và câu hỏi để mở ra những cuộc trò chuyện giữa hai người. Điều này khiến em nhận ra rằng đôi khi, chúng ta không thực sự thiếu câu trả lời cho những vấn đề của mình, mà chỉ thiếu một cơ hội để nhìn nhận bản thân từ những góc độ khác nhau. Em cũng đánh giá cao việc nhóm chú trọng đến sự riêng tư và không gian chia sẻ không phán xét, bởi đây là những yếu tố quan trọng để mỗi người cảm thấy thoải mái khi bộc lộ suy nghĩ thật của mình.`
        ]
      },
      {
        group: "Nhóm 5",
        title: "Sổ tay SOULSPACE",
        accent: "#7FB4EC",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-05-1.webp", w: 598, h: 778 },
            { img: "./assets/pitch/nhom-05-2.webp", w: 598, h: 780 },
            { img: "./assets/pitch/nhom-05-3.webp", w: 597, h: 780 }
          ], caption: "03 trang đầu tiên của sổ tay SOULSPACE của nhóm 5." },
          `Qua phần trình bày của nhóm 5, em khá ấn tượng với dự án <strong>“U-LISten - SOULSPACE”</strong>, đặc biệt là cách nhóm xây dựng một cuốn sổ tay chăm sóc bản thân dành riêng cho sinh viên ULIS. Em cảm thấy thông điệp “Come back to yourself” rất gần gũi, bởi giữa những áp lực học tập, deadline và các hoạt động thường ngày, chúng ta đôi khi dễ quên mất việc quan tâm đến chính mình. Em cũng thích cách nhóm chia hành trình thành 5 ngày với những hoạt động nhỏ về chánh niệm và quản trị cảm xúc, giúp việc chăm sóc bản thân trở nên đơn giản và dễ thực hiện hơn. Qua dự án, em nhận ra rằng self-care không nhất thiết phải là những điều lớn lao hay tốn nhiều thời gian, mà đôi khi chỉ cần dành vài phút để dừng lại, nhìn nhận cảm xúc và lắng nghe những gì bản thân thực sự cần.`
        ]
      },
      {
        group: "Nhóm 6",
        title: "Website “Can This Love Be Translated?”",
        accent: "#D0566A",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-06-1.webp", w: 1459, h: 844 }
          ], caption: "Giao diện chính của website “Can This Love Be Translated?”." },
          { figs: [
            { img: "./assets/pitch/nhom-06-2.webp", w: 1275, h: 1700 },
            { img: "./assets/pitch/nhom-06-3.webp", w: 1275, h: 1700 }
          ], caption: "Hình ảnh bộ card giao tiếp giữa cha mẹ và con cái của nhóm 6." },
          `Qua phần trình bày của nhóm 6, em đặc biệt ấn tượng với dự án <strong>“Can This Love Be Translated?”</strong> lấy cảm hứng từ bộ phim Hàn Quốc cùng tên. Không chỉ sở hữu giao diện website đẹp mắt, tinh tế, dự án còn khai thác một chủ đề rất gần gũi và ý nghĩa về việc thu hẹp khoảng cách giữa cha mẹ và con cái. Em thích cách nhóm tiếp cận những mâu thuẫn trong gia đình dưới góc nhìn về sự khác biệt trong ngôn ngữ thể hiện tình yêu thương. Qua đó, em nhận ra rằng đôi khi, cha mẹ và con cái đều dành cho nhau sự quan tâm nhưng lại không thể hiểu được cách đối phương thể hiện tình cảm.`,
          `Theo em, đây là một phần Final Pitch khá thành công khi kết hợp hài hòa giữa ý tưởng sáng tạo, hình thức trình bày và giá trị thực tiễn của sản phẩm, để lại rất nhiều ấn tượng trong cả cô và cả lớp buổi sáng hôm đó.`
        ]
      },
      {
        group: "Nhóm 7",
        title: "Website “Forgiveness Awareness”",
        accent: "#9C82E0",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-07-1.webp", w: 1800, h: 847 }
          ], caption: "Giao diện chính của website “Forgiveness Awareness”." },
          `Qua phần trình bày của nhóm 7, em khá ấn tượng với dự án <strong>“Forgiveness Awareness”</strong>, đặc biệt là giao diện website được thiết kế với tông màu tím pastel nhẹ nhàng, kết hợp cùng hình ảnh minh họa và âm nhạc du dương tạo cảm giác thư giãn, chữa lành.`,
          `Em cũng thích cách nhóm xây dựng hành trình trải nghiệm thông qua các hoạt động như gương cảm xúc, thực hành hít thở, viết thư không gửi hay bức tường buông bỏ. Những hoạt động này giúp người dùng không chỉ tiếp nhận kiến thức mà còn có cơ hội nhìn lại những tổn thương của bản thân. Điều khiến em suy nghĩ nhiều nhất là thông điệp tha thứ không đồng nghĩa với việc quên đi những gì đã xảy ra, mà là học cách giải phóng bản thân khỏi những cảm xúc tiêu cực trong quá khứ, để nó <em>không còn điều khiển hiện tại</em> của mình.`
        ]
      },
      {
        group: "Nhóm 8",
        title: "Nhật ký digital",
        accent: "#EE9FD6",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-08-1.webp", w: 570, h: 771 },
            { img: "./assets/pitch/nhom-08-2.webp", w: 976, h: 847 },
            { img: "./assets/pitch/nhom-08-3.webp", w: 1098, h: 720 }
          ], caption: "Giao diện Nhật ký digital của nhóm 8." },
          `Qua phần trình bày của nhóm 8, em khá thích ý tưởng xây dựng một cuốn <strong>nhật ký điện tử</strong> với tông màu hồng tím pastel nhẹ nhàng và giao diện mô phỏng một cuốn sổ tay. Những chi tiết như bìa sổ có thể chạm để mở, cách lật từng trang hay thêm ảnh vào nhật ký khiến em có cảm giác đây là một cuốn sổ dành riêng cho mình. Em cũng ấn tượng với các tính năng như <em>Hũ động viên</em>, <em>Thư gửi tương lai</em> và <em>Thử thách 30 ngày</em>. Mỗi tính năng mang đến một cách khác nhau để người dùng ghi lại cảm xúc, tự động viên và duy trì những thói quen chăm sóc bản thân. Điều em tâm đắc là nhóm đã biến việc viết nhật ký thành một hoạt động gần gũi, dễ bắt đầu ngay cả trong những ngày tinh thần không tốt.`
        ]
      },
      {
        group: "Nhóm 9",
        title: "Website “The Growth Journey”",
        accent: "#EFBE62",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-09-1.webp", w: 1800, h: 535 }
          ], caption: "Giao diện chính của website “The Growth Journey”." },
          `Qua phần trình bày của nhóm 9, em khá ấn tượng với dự án <strong>“The Growth Journey”</strong> về chủ đề chuyển hóa áp lực thành sự trưởng thành. Em đặc biệt thích cách nhóm sử dụng hình ảnh chiếc bình Kintsugi với những vết nứt được hàn lại bằng ánh vàng để thể hiện hành trình trưởng thành sau những tổn thương. Bên cạnh đó, việc kết hợp các hoạt động nhận diện cảm xúc, chuyển hóa áp lực và thử thách 21 ngày giúp người dùng từng bước thay đổi cách nhìn nhận những khó khăn của bản thân. Qua dự án, em nhận ra rằng những giai đoạn khủng hoảng không nhất thiết chỉ mang ý nghĩa tiêu cực mà còn có thể trở thành cơ hội để mỗi người hiểu mình hơn và trưởng thành hơn.`
        ]
      },
      {
        group: "Nhóm 10",
        title: "Chạm bản đồ - Chạm trái tim",
        accent: "#63BF9E",
        blocks: [
          { figs: [
            { img: "./assets/pitch/nhom-10-1.webp", w: 879, h: 490 },
            { img: "./assets/pitch/nhom-10-2.webp", w: 870, h: 495 }
          ], caption: "Slide trình bày về Bản đồ “Chạm trái tim”." },
          `Qua phần trình bày của nhóm, em khá ấn tượng với cách nhóm xây dựng tấm <strong>bản đồ “Chạm trái tim”</strong> nhằm rèn luyện khả năng lắng nghe và thấu cảm. Về hình thức, em rất thích thiết kế như một bản đồ khám phá với ba vùng màu xanh lá, hồng và vàng, tương ứng với ba ý nghĩa: <em>bày tỏ nỗi lòng</em>, <em>thông cảm và lắng nghe</em>, <em>thấu hiểu lẫn nhau</em>. Hình ảnh minh họa sinh động, màu sắc tươi sáng cùng các ô trái tim và ô bốc bài tạo cảm giác gần gũi, thú vị và khuyến khích người chơi tham gia.`,
          `Về nội dung, em đặc biệt tâm đắc với việc nhóm đề cao tinh thần đồng hành thay vì sự hơn thua. Thông qua trò chơi, người chơi có cơ hội thực hành lắng nghe mà không vội phán xét, ngắt lời hay đưa ra lời khuyên. Em nhận thấy đây là những kỹ năng tưởng chừng đơn giản nhưng lại không dễ thực hiện trong giao tiếp hằng ngày. Dự án giúp em hiểu rằng đôi khi, để thấu hiểu một người, chúng ta không cần phải tìm cách giải quyết vấn đề thay họ mà chỉ cần kiên nhẫn lắng nghe và tôn trọng cảm xúc của họ.`
        ]
      },
      {
        group: "Nhóm 11",
        title: "Website “EMO PUZZ”",
        accent: "#DE5C56",
        blocks: [
          `Qua phần trình bày của nhóm 11, em khá ấn tượng với ý tưởng xây dựng website <strong>“Emo Puzz”</strong> như một không gian cộng đồng dành cho những người muốn chia sẻ và khám phá cảm xúc của mình.`,
          `Về hình thức, em thích cách nhóm kết hợp tông màu đỏ trầm, hồng gỗ và trắng kem, tạo nên một giao diện vừa nổi bật vừa gần gũi, giống như một trang tạp chí vậy. Các khu vực chức năng được phân chia rõ ràng, kết hợp với hình ảnh minh họa sinh động, giúp người dùng dễ dàng lựa chọn không gian phù hợp với nhu cầu của mình.`,
          { figs: [
            { img: "./assets/pitch/nhom-11-1.webp", w: 1402, h: 724 },
            { img: "./assets/pitch/nhom-11-2.webp", w: 1434, h: 844 }
          ], caption: "Giao diện chính của website." },
          `Về nội dung, em đánh giá cao việc nhóm kết hợp giữa chia sẻ cá nhân, kết nối cộng đồng và viết nhật ký trong cùng một nền tảng. Mỗi người có thể lựa chọn cách bộc lộ cảm xúc phù hợp với bản thân, thay vì nhất thiết phải chia sẻ với người khác. Em cũng thích ý tưởng xây dựng các nhóm cộng đồng theo từng chủ đề, bởi đôi khi việc nhận ra mình không phải là người duy nhất trải qua một cảm xúc nào đó cũng mang lại sự an ủi. Qua dự án, em nhận thấy rằng việc tạo ra một không gian cởi mở, tôn trọng sự khác biệt trong cảm xúc là điều rất cần thiết, đặc biệt đối với sinh viên trong cuộc sống hiện nay.`
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------
     8. FINAL REFLECTION (long-form)
     ------------------------------------------------------------------ */
  finalReflection: {
    kicker: "Phần 2 · Final Reflection",
    title: "Từ hiểu mình, đến thương người, rồi chảy như một dòng sông.",
    intro: `Khi bước vào lớp học, em hi vọng sẽ học được điều gì đó để trở nên tinh tế và nắm được mọi "bí mật" trong giao tiếp. Em từng nghĩ mình đã khá biết cách ăn nói, người xung quanh cũng nói vậy, và em hiếm khi làm phật lòng ai. Nhưng học cùng cô Kim Dung và các bạn, em nhận ra còn rất nhiều điều mình cần khám phá. Môn học không chỉ giúp em hiểu mình, mà còn hiểu người hơn.`,
    sections: [
      {
        id: "dau-an",
        roman: "I",
        title: "Dấu ấn & Nội dung tâm đắc",
        blocks: [
          `Nhìn lại chặng đường 15 tuần, em thấy đây không chỉ là những tiết học lý thuyết, mà là một hành trình trưởng thành lặng lẽ bên trong. Mỗi cột mốc đều để lại thanh âm riêng, nhưng sâu đậm nhất là những dấu ấn sau.`,
          { h: "Tuần 1 · Khơi nguồn yêu thương" },
          `Buổi đầu tiên, em nhận ra quanh mình là những người bạn quen thuộc để cùng lập nhóm, những <em>teammates</em> ăn ý mà em đã từng làm việc cùng. Hành trình khám phá cảm xúc trọn vẹn hơn rất nhiều khi được đồng hành cùng một tập thể sẵn sàng lắng nghe và giúp đỡ nhau ngay từ đầu.`,
          { h: "Tuần 3 · Hiểu về trái tim" },
          `Trở thành nhóm mở màn chuỗi Book/Film Review vừa hồi hộp vừa đáng nhớ. Đứng trước ánh mắt chăm chú của cô và các bạn, em học cách chuyển hoá lo âu thành tự tin và "tuỳ cơ ứng biến". Đôi khi, cách tốt nhất để kết nối với tập thể là dũng cảm chia sẻ góc nhìn của mình trước tiên.`,
          { h: "Tuần 5 · Mắt thương nhìn cuộc đời" },
          `Em bật cười khi thấy chính mình trong những thiên kiến nhận thức, rồi lặng đi suy tư. Hiểu các sai lệch tâm lý không phải để phán xét sự vô lý của con người, mà để em khiêm nhường hơn trước nhận định của mình, dừng lại một nhịp trước khi dán nhãn ai đó.`,
          { h: "Tuần 6 · Lắng nghe với lòng từ ái" },
          `Buổi học mang tính triết lý sâu sắc nhất về giao tiếp: nói thế nào để người khác muốn lắng nghe, và nghe thế nào để người khác muốn nói? Giao tiếp đỉnh cao không chỉ nằm ở ngôn từ khéo léo, mà ở dung tích trái tim đủ rộng để tạo ra một không gian an toàn.`,
          { h: "Tuần 8 · Tình thương đích thực" },
          `Hai tầng cảm xúc: sự lắng đọng trước Từ, Bi, Hỷ, Xả, và sự cuốn hút trước phần review <em>Good Will Hunting</em> của Nhóm 7 với ngôn từ mềm mại, giàu chất thơ, cho em thấy sức mạnh khi trí tuệ cảm xúc được cất lên bằng một tâm hồn đẹp.`,
          { h: "Tuần 11 · Final Pitch đầu tiên" },
          `Thay vì dừng ở ý tưởng trên giấy, nhóm em đã cùng nhau tạo ra một sản phẩm thực tế, có thể cầm nắm và cảm nhận bằng mọi giác quan. Nhìn ánh mắt thích thú của cô và các bạn, mọi vất vả suốt nhiều tuần chuẩn bị như tan biến. Dù còn chút tiếc vì thời lượng chưa đủ để cả lớp trải nghiệm sâu hơn, cảm giác công sức được nhìn thấy và trân trọng là cái kết đẹp nhất.`,
          { img: "./assets/final-pitch-san-pham.jpg", caption: "Sản phẩm Final Pitch của Nhóm 1" },
          { h: "Toạ đàm online 02/12 · \"Điều tôi chọn\"" },
          `Buổi toạ đàm cùng cô Thu Anh (Hiệu trưởng trường THPT Nguyễn Tất Thành) để lại dấu ấn sâu đậm. Câu hỏi khởi động "Lần gần nhất bạn cảm thấy hụt hẫng là khi nào?" chạm ngay vào những góc rất thật của đời sống sinh viên: áp lực theo kịp bạn bè, cảm giác "mình không đủ giỏi", nỗi nhớ nhà hay sự chật vật khi không biết bày tỏ cảm xúc với gia đình.`,
          `Em ấn tượng nhất với cách cô lý giải "gió thổi bên ngoài, sóng nổi bên trong". Thay vì cố điều khiển cơn gió nghịch cảnh, có bốn cách quay về vỗ về nội tâm: nhận diện và gọi tên cảm xúc, trở về với hơi thở, lắng nghe tín hiệu cơ thể, và dừng lại một nhịp trước khi đáp lời. Lời dặn hãy đối xử với bản thân như thể mình đang bị thương mỗi lúc buồn đã thật sự chạm đến em.`,
          { gallery: [
            { img: "./assets/khoanh-khac-1.jpg", caption: "Khoảnh khắc trên lớp" },   // <- sửa chú thích
            { img: "./assets/khoanh-khac-2.jpg", caption: "Một buổi thuyết trình" }  // <- sửa chú thích
          ]}
        ]
      },
      {
        id: "du-vi",
        roman: "II",
        title: "Dư vị & Chuyển biến cảm xúc",
        blocks: [
          `Khép lại 15 tuần, điều đọng lại không phải là những khái niệm khô khan, mà là một cảm giác nhẹ nhõm và ấm áp khó gọi tên. Em ấn tượng với cách môn học được thiết kế như một dòng chảy tự nhiên: bắt đầu từ việc quay về bên trong để hiểu mình, nhận diện điểm mù của tâm trí, tự vỗ về tổn thương, rồi mới mở rộng trái tim để hiểu người, lắng nghe với lòng từ ái, và cuối cùng là buông bỏ sự cưỡng cầu để đi như một dòng sông. Mạch kiến thức nối tiếp từ gốc rễ đến cành lá, nên em không thấy bị nhồi nhét mà tự nhiên thấm từng chút.`,
          `Chính cách tổ chức lớp học là chất xúc tác lớn nhất. Không gian lớp chưa bao giờ áp lực hay gò bó; cô và các bạn cùng tạo nên một không gian an toàn, cởi mở và tôn trọng, nơi không có phán xét đúng sai cho góc nhìn cá nhân, cũng không có sự ngại ngùng khi ai đó lỡ bộc lộ tổn thương.`,
          { quote: "Trước đây em dễ bị cuốn theo áp lực đồng trang lứa, hay tự trách mình khi mọi thứ không đúng quỹ đạo. Giờ đây, em học được cách chậm lại một nhịp.", cite: "" },
          `Khi đối diện cảm xúc tiêu cực hay biến cố bất như ý, em không còn gồng mình chống đối hay trốn tránh, mà biết ngồi xuống quan sát và chấp nhận nó như một phần tự nhiên của cuộc sống. Em dịu dàng hơn với chính mình, và nhờ vậy có thêm kiên nhẫn để lắng nghe người khác mà không vội phán xét.`,
          `Môn học không biến em thành một người hoàn hảo hay miễn nhiễm với nỗi buồn, nhưng trao cho em chiếc chìa khoá để tự mở cửa trái tim mình, và biết cách gõ cửa trái tim người khác một cách tử tế nhất.`
        ]
      },
      {
        id: "ke-hoach",
        roman: "III",
        title: "Kế hoạch phát triển",
        blocks: [
          `Điểm số hay buổi tổng kết không phải là đích đến, mà là điểm khởi đầu cho một quá trình thực hành bền bỉ. Em tự vạch ra những định hướng nhỏ nhưng thiết thực.`,
          { h: "Với chính mình: 10 đến 15 phút tĩnh lặng mỗi tối" },
          `Thực hành bốn bước quay về: gọi tên cảm xúc trong ngày, trở về với hơi thở, lắng nghe tín hiệu mệt mỏi của cơ thể, và đối xử với mình dịu dàng như với một người bạn cần được vỗ về. Khi "cánh buồm" bên trong đủ vững, em tin mình sẽ bình tĩnh hơn trước những "cơn gió" bất ngờ.`,
          { h: "Với gia đình và bạn bè: có mặt trọn vẹn" },
          `Em hay nghe người khác nói trong khi đầu óc mải nghĩ cách đáp lời. Thời gian tới, em sẽ cất điện thoại khi trò chuyện, nhìn vào mắt người đối diện và kiên nhẫn nghe cả những điều chưa nói thành lời. Với gia đình, em sẽ mở lòng chia sẻ áp lực và nỗi nhớ nhà nhiều hơn, thay vì giữ kín vì sợ mọi người lo.`,
          { h: "Trong học tập và làm việc nhóm: hai cái cây độc lập đứng cạnh nhau" },
          `Rèn luyện việc nhìn vấn đề từ nhiều góc độ để tránh thiên kiến, đón nhận ý kiến trái chiều như những dòng suối hợp lưu. Thay vì chạy theo tiêu chuẩn không thuộc về mình, em tập trung phát triển giá trị cốt lõi, vui trước thành công của bạn bè và nâng đỡ mọi người bằng sự chân thành.`,
          { list: [
            "Mỗi tối: 10 đến 15 phút tĩnh lặng, viết 3 dòng gọi tên cảm xúc.",
            "Mỗi cuộc trò chuyện: cất điện thoại, nhìn vào mắt, nghe hết rồi mới đáp.",
            "Mỗi tuần: gọi về nhà và kể thật một điều khó khăn.",
            "Mỗi lần làm nhóm: hỏi \"bạn nhìn chuyện này thế nào?\" trước khi đưa ra ý mình."
          ]},
          `Chặng đường phía trước còn nhiều thử thách, nhưng với hành trang từ môn học, em tin mình đã biết cách tự thắp ngọn đèn bình an bên trong, để dù đi qua ghềnh thác nào vẫn giữ được một trái tim ấm áp và rộng mở.`
        ]
      },
      {
        id: "loi-cam-on",
        roman: "IV",
        title: "Lời cảm ơn",
        blocks: [] // nội dung lấy từ mục `acknowledgments` bên dưới
      }
    ]
  },

  /* ------------------------------------------------------------------
     9. LỜI CẢM ƠN
     ------------------------------------------------------------------ */
  acknowledgments: [
    {
      to: "Gửi cô Kim Dung và chị trợ giảng",
      text: [
        `Em xin gửi lời tri ân sâu sắc nhất đến cô và chị vì đã thắp lên một khoảng trời thật dịu dàng và an lành suốt 15 tuần học. Cảm ơn cô vì không chỉ truyền đạt kiến thức bằng tâm huyết, mà còn dùng chính sự ấm áp, bao dung của mình để làm dịu những chênh vênh trong tâm hồn chúng em, những đứa trẻ vừa bước vào ngưỡng trưởng thành, dạy chúng em cách tự vỗ về mình và mở lòng ôm ấp thế giới. Em cảm ơn chị trợ giảng vì đã luôn lặng lẽ đồng hành và hỗ trợ lớp bằng tất cả sự chu đáo.`,
        `Kính chúc cô và chị luôn giữ mãi ngọn lửa bình yên trong tim, tiếp tục gieo những hạt mầm từ ái cho thật nhiều thế hệ sinh viên mai sau.`
      ]
    },
    {
      to: "Gửi tập thể lớp FLF1010-03",
      text: [
        `Cảm ơn lớp mình vì đã cùng nhau tạo nên một không gian thật đặc biệt, nơi không có khoảng cách hay phán xét, chỉ có những trái tim sẵn sàng mở ra để lắng nghe và thấu hiểu. Những câu chuyện chân thành và cả những giây phút lặng yên cùng chiêm nghiệm đã biến lớp mình thành một vòng tròn kết nối đầy năng lượng chữa lành. Chúc mỗi mảnh ghép của lớp luôn giữ được một tâm hồn trong veo và vững chãi, thong dong chảy như một dòng sông.`
      ]
    },
    {
      to: "Gửi các thành viên Nhóm 1",
      text: [
        `Ngàn lời cảm ơn vì đã cùng mình đi trọn chặng đường từ những bỡ ngỡ tuần đầu, qua lần mở màn Film Review đầy hồi hộp, đến khoảnh khắc tự hào cầm trên tay thành quả Final Pitch. Cảm ơn các bạn vì sự ăn ý, trách nhiệm và trên hết là sự lắng nghe, giúp đỡ nhau vô điều kiện giữa "những bộn bề deadline". Chúng mình đã thật sự đứng cạnh nhau như những cái cây độc lập nhưng luôn biết nương tựa và cùng vươn về phía ánh sáng.`
      ]
    }
  ],

  /* ------------------------------------------------------------------
     10. FOOTER
     ------------------------------------------------------------------ */
  footer: {
    closing: "Hành trình trên lớp đã khép lại, nhưng những hạt mầm của sự thấu cảm và lòng từ ái sẽ còn tiếp tục lớn lên.",
    signoff: "Em xin chân thành cảm ơn."
  }
};
