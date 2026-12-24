import { registerCms } from "../cms/content";
import highwayArticle from "./newsHighway.json";
import tourismArticle from "./newsTourism.json";
import hotelsArticle from "./newsHotels.json";

// Dữ liệu cho carousel, trang danh sách và trang chi tiết Tin tức. Mọi trường chữ và ảnh sửa được trên CMS.
// Muốn thêm/bớt bài: sửa mảng này trong code (CMS giữ nguyên số bài).
//
// Trường:
//   id              đường dẫn bài: /tin-tuc/<id> (không sửa trên CMS)
//   date            ngày đăng, dạng YYYY-MM-DD
//   title           tiêu đề hiển thị (H1)
//   seoTitle        thẻ <title> (≤ 60 ký tự)
//   excerpt         tóm tắt trên thẻ bài và dưới tiêu đề
//   metaDescription mô tả cho Google (150–160 ký tự)
//   image / imageAlt  ảnh đại diện (tải lên trên CMS) và mô tả ảnh
//   body            nội dung: các đoạn cách nhau bằng 1 dòng trống; dòng bắt đầu "## " là tiêu đề H2, "### " là H3
//   cta             câu kêu gọi ở cuối bài (kèm nút mở form đăng ký)
//   sourceTitle / sourceUrl  tư liệu tham khảo (để trống thì không hiện)
export const newsItems = [
  // news 1
  {
    id: "qtopia-phuoc-hai-2026-tong-quan-du-an",
    date: "2026-11-06",
    category: "Tổng quan",
    title: "QTopia Phước Hải 2026 có gì mới trong tổ hợp nghỉ dưỡng ven biển",
    seoTitle: "QTopia Phước Hải 2026: tổng quan dự án ven biển",
    excerpt:
      "Cập nhật QTopia Phước Hải tháng 11/2026: vị trí, quy mô, loại căn hộ, tiện ích và những điều cần kiểm tra trước khi tìm mua.",
    metaDescription:
      "Cập nhật QTopia Phước Hải tháng 11/2026: vị trí, quy mô, loại căn hộ, tiện ích và những điều cần kiểm tra trước khi tìm mua. Xem bài tổng quan dự án mới nhất.",
    image: "",
    imageAlt: "Phối cảnh tổ hợp căn hộ du lịch QTopia ven biển Phước Hải",
    body: `QTopia Phước Hải 2026 là tên thương mại được sử dụng để giới thiệu tổ hợp căn hộ du lịch, dịch vụ và giải trí ven biển tại xã Phước Hải, TP.HCM. Trong đợt truyền thông tháng 10 và đầu tháng 11/2026, dự án được định vị là “thành phố cuối tuần”, hướng đến khách đi biển ngắn ngày và người tìm hiểu bất động sản lưu trú. Bài viết này tổng hợp những dữ kiện quan trọng để bạn có hình dung ban đầu, đồng thời chỉ ra những mục cần xác nhận trực tiếp bằng hồ sơ dự án.

## QTopia Phước Hải nằm ở đâu

Vị trí được giới thiệu là mặt tiền đường Võ Thị Sáu, thuộc tuyến Tỉnh lộ 44A, xã Phước Hải, TP.HCM; địa danh cũ là thị trấn Phước Hải, huyện Đất Đỏ, tỉnh Bà Rịa – Vũng Tàu. Khu vực này kết nối hành trình du lịch Long Hải – Phước Hải – Hồ Tràm và có cảnh quan biển phía trước, núi Minh Đạm ở phía sau. Đây là lợi thế cảm nhận được của điểm đến, nhưng thời gian lái xe từ TP.HCM sẽ thay đổi theo điểm xuất phát, tuyến đường và thời điểm di chuyển.

## Quy mô và định vị mô hình dự án

Theo thông tin doanh nghiệp công bố qua báo chí, QTopia được giới thiệu với quy mô toàn khu hơn 7,3 ha, gồm 9 tháp cao 20 tầng trong phương án truyền thông. Sản phẩm được mô tả là căn hộ du lịch, thương mại dịch vụ cùng nhiều không gian vui chơi. Cần phân biệt diện tích quy mô toàn khu với diện tích đất cụ thể trong hồ sơ đăng ký đầu tư để tránh so sánh sai thông số.

Định vị Resort City kết hợp Entertainment Complex có nghĩa dự án muốn tạo hành trình trải nghiệm, từ nghỉ dưỡng, ẩm thực, vui chơi ban ngày đến các hoạt động giải trí buổi tối. Đây là định hướng quy hoạch và kinh doanh, không đồng nghĩa mọi hạng mục đã xây xong hoặc vận hành ở thời điểm hiện tại.

## Loại căn hộ và nhóm khách dự kiến

Danh mục giới thiệu trải từ Studio, căn một phòng ngủ, hai phòng ngủ đến ba phòng ngủ; ngoài ra có shophouse và concept Aqua Home gắn với trải nghiệm mặt nước. Căn nhỏ có thể phù hợp cặp đôi hoặc kỳ nghỉ ngắn, trong khi căn nhiều phòng ngủ có thể đáp ứng nhóm bạn, gia đình. Người mua cần xem mặt bằng, diện tích sử dụng, tiêu chuẩn bàn giao và điều kiện khai thác của đúng mã căn đang mở bán.

## Những thông tin cần kiểm tra trước khi đặt chỗ

Trước khi quyết định, hãy yêu cầu bảng giá có ngày hiệu lực, hồ sơ pháp lý của hạng mục sản phẩm, kế hoạch thanh toán, tiến độ bàn giao trong hợp đồng và quy định quản lý vận hành. QTopia là loại hình căn hộ du lịch trên đất thương mại dịch vụ; mục đích sở hữu để nghỉ cuối tuần không tự biến sản phẩm thành nhà ở lâu dài.

## Câu hỏi thường gặp

### QTopia có phải căn hộ để ở lâu dài không

Tên pháp lý và mục đích sử dụng đất cần được kiểm tra theo hồ sơ từng sản phẩm. Không nên tự suy diễn căn hộ du lịch là nhà ở sở hữu lâu dài.

### Nên bắt đầu tìm hiểu QTopia từ thông tin nào

Hãy bắt đầu từ vị trí, quy hoạch, loại căn phù hợp ngân sách, giá theo đợt bán và tài liệu pháp lý do bên bán cung cấp.`,
    cta: "Đăng ký nhận bộ thông tin QTopia mới nhất gồm mặt bằng, bảng giá tham khảo và hồ sơ cần đối chiếu trước khi đặt chỗ.",
    sourceTitle:
      "Qtopia hướng đến mô hình thành phố cuối tuần (VnExpress, 22/10/2026)",
    sourceUrl:
      "https://vnexpress.net/qtopia-huong-den-mo-hinh-thanh-pho-cuoi-tuan-5135670.html",
  },
  // news 2
  {
    id: "tien-do-qtopia-phuoc-hai-thang-11-2026",
    date: "2026-11-06",
    category: "Tiến độ",
    title:
      "Tiến độ QTopia Phước Hải tháng 11 năm 2026 cập nhật những hạng mục đang triển khai",
    seoTitle: "Tiến độ QTopia Phước Hải tháng 11/2026",
    excerpt:
      "Tiến độ QTopia tháng 11/2026: Trạm Quậy, Q Mart, Club House và khu căn hộ mẫu. Phân biệt công trình hiện hữu với phối cảnh dự kiến.",
    metaDescription:
      "Tiến độ QTopia tháng 11/2026: Trạm Quậy, Q Mart, Club House và khu căn hộ mẫu. Phân biệt công trình hiện hữu với phối cảnh dự kiến trước khi đặt chỗ mua.",
    image: "",
    imageAlt:
      "Hình ảnh cập nhật khu Trạm Quậy và hạng mục đang thi công tại QTopia Phước Hải",
    body: `Tiến độ QTopia Phước Hải là thông tin đặc biệt quan trọng với cả người mua để nghỉ dưỡng và nhà đầu tư dự kiến khai thác cho thuê. Tại thời điểm đầu tháng 11/2026, các nguồn phân phối đưa ra hình ảnh khu Trạm Quậy, Q Mart, Club House và khu giới thiệu căn hộ mẫu. Điều cần chú ý là mỗi hình ảnh phản ánh một hạng mục cụ thể; không nên dùng ảnh khu tiện ích đã mở để kết luận toàn bộ chín tháp căn hộ đã hoàn thành.

## Trạm Quậy và các tiện ích ở tầng mặt đất

Bản cập nhật ngày 03/11/2026 của REB mô tả Quảng trường Trạm Quậy đã hình thành phần lớn bề mặt, lối đi lát đá và cảnh quan đang hoàn thiện. Khu này được định hướng tổ chức hoạt động giải trí và sự kiện cuối tuần. Đây là tín hiệu về hoạt động tại điểm đến, nhưng không thể thay thế báo cáo giám sát tiến độ thi công nhà cao tầng.

Nguồn trên cũng ghi nhận Q Mart đã sẵn sàng cung cấp một số dịch vụ thương mại, trong khi Club House còn triển khai nội thất. Những hạng mục đã đưa vào sử dụng cần được phân biệt rõ với các tiện ích đang hoàn thiện hoặc mới tồn tại trên phối cảnh để nội dung truyền thông chính xác.

## Sa bàn và căn hộ mẫu đã được giới thiệu

Ngày 24/10/2026, dự án tổ chức hoạt động ra mắt sa bàn và căn hộ mẫu tại Sales Gallery ở phường Bình Trưng, TP.HCM. Sa bàn giúp quan sát tổng thể quy hoạch; căn hộ mẫu cho phép hình dung tỷ lệ không gian, công năng và cách bố trí nội thất. Tuy nhiên, thiết kế mẫu và danh mục bàn giao theo hợp đồng có thể khác nhau, vì vậy người mua nên yêu cầu bảng vật liệu, nội thất và điều khoản đính kèm.

## Cách đọc tiến độ xây dựng QTopia cho đúng

Một lịch theo dõi hữu ích nên tách ít nhất bốn nhóm: hạ tầng kỹ thuật, khối căn hộ, tiện ích mặt đất và khu khách sạn – thương mại. Mỗi nhóm cần mốc thời gian, tỷ lệ hoàn thành, hình thực tế có ngày chụp và đơn vị phát hành. Hình phối cảnh chỉ giúp hình dung sản phẩm tương lai, không phải minh chứng nghiệm thu.

Người tìm mua nên hỏi rõ tòa và mã căn đang chào bán, đối chiếu thông báo khởi công, hồ sơ thẩm định và lịch bàn giao trong hợp đồng. Khi so sánh tiến độ với cam kết quảng bá, hãy ưu tiên tài liệu pháp lý và văn bản từ đơn vị có trách nhiệm ký kết.

## Câu hỏi thường gặp

### Có thể tham quan QTopia lúc này không

Thông tin báo chí xác nhận khu sa bàn và căn hộ mẫu đã được giới thiệu từ ngày 24/10. Lịch tiếp khách và địa điểm cụ thể cần đặt hẹn với đơn vị tư vấn.

### Trạm Quậy hoạt động có nghĩa căn hộ đã bàn giao không

Không. Tiện ích mặt đất và khối căn hộ có tiến độ riêng; cần kiểm chứng từng hạng mục.`,
    cta: "Nhận bộ ảnh tiến độ có ngày cập nhật và đặt lịch tham quan sa bàn, căn hộ mẫu QTopia.",
    sourceTitle:
      "Tiến độ Qtopia Phước Hải mới nhất cập nhật tháng 11/2026 (REB, 03/11/2026)",
    sourceUrl: "https://reb.vn/tien-do-qtopia-phuoc-hai-cap-nhat-moi-nhat/",
  },
  // news 3
  {
    id: "tram-quay-qtopia-phuoc-hai-khai-truong-7-11",
    date: "2026-11-09",
    category: "Sự kiện",
    title:
      "Trạm Quậy QTopia Phước Hải dự kiến khai trương ngày 7 tháng 11 có gì đáng chú ý",
    seoTitle: "Trạm Quậy QTopia Phước Hải khai trương 7/11/2026",
    excerpt:
      "Trạm Quậy QTopia dự kiến khai trương 7/11/2026: hoạt động, ẩm thực, âm nhạc và ý nghĩa với người tìm hiểu căn hộ du lịch.",
    metaDescription:
      "Trạm Quậy QTopia Phước Hải dự kiến khai trương 7/11/2026. Xem hoạt động, ẩm thực, âm nhạc và vai trò của khu này trong mô hình thành phố cuối tuần của dự án.",
    image: "",
    imageAlt:
      "Phối cảnh không gian trải nghiệm và giải trí tại QTopia Phước Hải",
    body: `Trạm Quậy QTopia được giới thiệu như một không gian clubhouse, ẩm thực và sự kiện tại khu biển Phước Hải. Theo thông tin đăng trên VnExpress cuối tháng 10/2026, dự án dự kiến khai trương khu trải nghiệm này ngày 07/11/2026, nối tiếp hoạt động cộng đồng diễn ra ngày 31/10. Đây là lịch dự kiến tại thời điểm viết bài 06/11; khách muốn tham dự cần kiểm tra lại thông báo tổ chức cập nhật trước khi di chuyển.

## Trạm Quậy là gì trong quy hoạch QTopia

Nếu phần căn hộ phục vụ nhu cầu lưu trú, Trạm Quậy được định hướng giữ vai trò không gian kết nối của điểm đến: nơi có thể ăn uống, tham gia hoạt động ngoài trời, thưởng thức âm nhạc hoặc gặp gỡ bạn bè. Với một tổ hợp nghỉ dưỡng ven biển, những điểm chạm như vậy có thể giúp khách có thêm hoạt động bên ngoài phòng nghỉ.

Trạm Quậy cũng là cách đơn vị phát triển giới thiệu sớm tinh thần của mô hình Entertainment Complex. Tuy nhiên, một sự kiện khai trương không thể đại diện cho lịch hoạt động dài hạn; tần suất sự kiện, dịch vụ thường xuyên và phí sử dụng cần được công bố riêng.

## Những hoạt động được truyền thông cho ngày 7 tháng 11

Theo lịch giới thiệu, chương trình dự kiến có xiếc đường phố, Lô tô show, Random Dance, âm nhạc và hoạt động ẩm thực, bên cạnh các phần trình diễn buổi tối. Danh sách hoạt động hoặc giờ bắt đầu có thể thay đổi theo điều kiện thực tế, thời tiết và quyết định của đơn vị tổ chức.

Nếu đi cùng gia đình có trẻ nhỏ, nên ưu tiên các khung giờ ban ngày và kiểm tra tình trạng khu vực sát biển. Với nhóm bạn, phần âm nhạc và ẩm thực có thể là trải nghiệm đáng quan tâm. Khách tới tham dự nên xác nhận trước quy định gửi xe, lối vào và điều kiện đăng ký nếu có.

## Trạm Quậy có ý nghĩa gì với nhà đầu tư căn hộ du lịch

Đối với người đang nghiên cứu phương án cho thuê, hoạt động trải nghiệm tại dự án là một yếu tố nên quan sát vì nó giúp đánh giá sức hút của điểm đến. Tuy vậy, lượng người tham dự sự kiện miễn phí không bằng công suất phòng trả tiền, và chưa đủ để suy ra giá thuê hay lợi nhuận. Bài toán đầu tư cần dữ liệu vận hành sau khi sản phẩm bàn giao, bao gồm tỷ lệ lấp đầy, giá phòng, phí dịch vụ và chi phí marketing kênh thuê.

## Câu hỏi thường gặp

### Trạm Quậy đã khai trương chưa

Theo thông tin đến 06/11/2026, thời điểm khai trương được thông báo là ngày 07/11. Vui lòng xác nhận với ban tổ chức trước khi đến.

### Có cần sở hữu căn hộ để tham dự không

Quyền tham gia từng hoạt động phụ thuộc quy định của chương trình và đơn vị vận hành; không nên mặc định tất cả sự kiện đều mở cửa miễn phí.`,
    cta: "Nhận lịch sự kiện Trạm Quậy và thông tin cập nhật về các tiện ích đang được triển khai tại QTopia.",
    sourceTitle:
      "Mô hình nghỉ dưỡng kết hợp giải trí, ẩm thực tại Qtopia (VnExpress, 30/10/2026)",
    sourceUrl:
      "https://vnexpress.net/mo-hinh-nghi-duong-ket-hop-giai-tri-am-thuc-tai-qtopia-5138769.html",
  },
  // news 4
  {
    id: "vi-tri-qtopia-phuoc-hai",
    date: "2026-11-09",
    category: "Vị trí",
    title:
      "Vị trí QTopia Phước Hải trên đường Võ Thị Sáu và kết nối du lịch ven biển",
    seoTitle: "Vị trí QTopia Phước Hải: đường Võ Thị Sáu, kết nối",
    excerpt:
      "Vị trí QTopia Phước Hải trên đường Võ Thị Sáu: kết nối Long Hải, Hồ Tràm, thời gian di chuyển và cách khảo sát thực tế.",
    metaDescription:
      "Vị trí QTopia Phước Hải trên đường Võ Thị Sáu, xã Phước Hải, TP.HCM: kết nối Long Hải, Hồ Tràm, thời gian di chuyển và cách khảo sát thực tế trước khi mua.",
    image: "",
    imageAlt:
      "Sơ đồ kết nối vị trí QTopia Phước Hải và các điểm đến khu vực phía Nam",
    body: `Vị trí QTopia Phước Hải được giới thiệu tại mặt tiền đường Võ Thị Sáu, tuyến ven biển thuộc xã Phước Hải, TP.HCM. Trước khi sắp xếp đơn vị hành chính, địa điểm này thuộc thị trấn Phước Hải, huyện Đất Đỏ, tỉnh Bà Rịa – Vũng Tàu. Khi tìm đường trên bản đồ, bạn nên tìm đồng thời các tên Phước Hải, Võ Thị Sáu và Tỉnh lộ 44A để tránh nhầm với đường cùng tên tại khu vực trung tâm TP.HCM.

## Lợi thế cảnh quan trước biển sau núi

Phước Hải có bãi tắm, làng chài và không gian núi Minh Đạm. Với QTopia, địa thế được truyền thông theo hướng trước biển, sau núi, gần rừng. Đây là điểm khác biệt về trải nghiệm cảnh quan, nhất là với khách muốn đi nghỉ cuối tuần mà không phải di chuyển đến điểm đến quá xa. Tuy nhiên, view thực tế của từng căn còn tùy tầng, hướng và các công trình lân cận.

## Kết nối đến Long Hải Hồ Tràm và Vũng Tàu

Từ cung đường ven biển Võ Thị Sáu, du khách có thể kết hợp hành trình qua Long Hải, Phước Hải và Hồ Tràm. Những địa điểm này mang các sắc thái du lịch khác nhau: tắm biển, ẩm thực địa phương, nghỉ dưỡng và tham quan thiên nhiên. Với nhóm khách lưu trú nhiều ngày, đây là các hoạt động bổ trợ cho chương trình trải nghiệm ngay trong dự án.

## Thời gian di chuyển từ TP HCM có cố định không

Một số tài liệu giới thiệu đưa ra mốc khoảng 75 phút từ khu vực TP.HCM và hơn 60 phút từ Đồng Nai khi sử dụng các tuyến cao tốc. Những con số này chỉ mang tính minh họa cho phương án kết nối, không phải thời gian cam kết. Thực tế phụ thuộc điểm xuất phát, giờ cao điểm, các nút giao và điều kiện khai thác từng đoạn đường.

Sân bay Long Thành được doanh nghiệp đề cập như động lực kết nối trong tương lai. Ở thời điểm đầu tháng 11/2026, không nên viết rằng sân bay đã vận hành thương mại toàn diện; lịch khai thác cần đối chiếu thông tin mới từ cơ quan và doanh nghiệp hàng không.

## Gợi ý khảo sát vị trí trước khi mua

Bạn nên đi thực tế vào cả ngày thường và cuối tuần để cảm nhận giao thông, độ ồn, gió biển và tiện ích hiện hữu. Hãy kiểm tra tuyến đi bộ ra bãi tắm, ranh dự án, lối vào khu căn hộ và phạm vi sử dụng bãi biển. Vị trí tốt cho nghỉ dưỡng không tự động bảo đảm công suất cho thuê; còn cần phân tích nguồn khách, mùa vụ và mô hình vận hành.

## Câu hỏi thường gặp

### Địa chỉ QTopia theo hành chính mới là gì

Mặt tiền đường Võ Thị Sáu, xã Phước Hải, TP.HCM. Số nhà cụ thể cần xác nhận từ đơn vị phát triển hoặc hồ sơ địa chính.

### Có phải mọi căn tại QTopia đều nhìn ra biển

Không thể kết luận như vậy từ vị trí toàn khu. Cần xem hướng căn, mặt bằng tầng và tầm nhìn thực tế.`,
    cta: "Nhận sơ đồ vị trí, bản đồ kết nối và mặt bằng các hướng căn QTopia Phước Hải.",
    sourceTitle:
      "Qtopia đón nhu cầu nghỉ dưỡng và giải trí cuối tuần tại phía Nam (VnExpress, 31/10/2026)",
    sourceUrl:
      "https://vnexpress.net/qtopia-don-nhu-cau-nghi-duong-va-giai-tri-cuoi-tuan-tai-phia-nam-5138875.html",
  },
  {
    id: "tien-ich-qtopia-phuoc-hai",
    date: "2026-11-18",
    category: "Tiện ích",
    title: "Tiện ích QTopia Phước Hải có gì trong mô hình giải trí ngày và đêm",
    seoTitle: "Tiện ích QTopia Phước Hải: giải trí ngày và đêm",
    excerpt: "Khám phá tiện ích QTopia Phước Hải: Ocean Galaxy, Oasis Resort, Mega Kids Wonderland, spa, hồ bơi và tổ hợp giải trí ngày đêm.",
    metaDescription: "Khám phá tiện ích QTopia Phước Hải qua phối cảnh Ocean Galaxy, Oasis Resort và Mega Facilities. Tìm hiểu các khu giải trí, hồ bơi và dịch vụ nghỉ dưỡng dự kiến.",
    image: "/images/position-map.webp",
    imageAlt: "Bản đồ vị trí QTopia Phước Hải",
    body: `Tiện ích QTopia Phước Hải là nội dung giúp phân biệt mô hình dự án với một tòa căn hộ du lịch thông thường. Thay vì chỉ bố trí hồ bơi và phòng gym, QTopia giới thiệu concept Resort City kết hợp Entertainment Complex, nơi khách có thể nghỉ ngơi, ăn uống và tham gia nhiều hoạt động trong cùng chuyến đi. Phần lớn hình ảnh được công bố là phối cảnh hoặc ý tưởng quy hoạch, vì vậy cần kiểm tra danh mục bàn giao cuối cùng trước khi mua.

## Ocean Galaxy và nhóm giải trí về đêm

Ocean Galaxy được giới thiệu như một điểm nhấn của trải nghiệm ngày – đêm, gắn với không gian sự kiện, âm nhạc và hoạt động bên hồ bơi. Bên cạnh đó là các ý tưởng beach club, pool party và tuyến ẩm thực. Với nhóm bạn, đây có thể là lý do lựa chọn kỳ nghỉ nhiều hoạt động; với gia đình có trẻ nhỏ, lịch và vùng hoạt động phù hợp cần được cân nhắc riêng.

## Oasis Resort và hệ tiện ích nghỉ dưỡng

Không phải khách nào đến biển cũng tìm kiếm không khí sôi động. QTopia còn truyền thông Oasis Resort và nhóm tiện ích spa, wellness, jacuzzi, hồ bơi thư giãn. Sự kết hợp giữa hai sắc thái năng động và tĩnh tại phù hợp mục tiêu phục vụ nhiều nhóm khách: cặp đôi, gia đình, người trung niên và nhóm bạn.

## Mega Facilities có vai trò gì

Theo phương án giới thiệu, các tầng tiện ích chuyên biệt gồm Mega Kids Wonderland, Mega Entertainment & Gaming Center, Mega Spa & Wellness, Fitness & Recovery và nhiều khu chức năng khác. Lợi ích của cách bố trí này là tổ chức trải nghiệm theo nhu cầu rõ ràng thay vì chỉ tập trung ở một khu sân vườn. Dù vậy, quyền sử dụng, giờ mở cửa, phí và giai đoạn hoàn thiện của từng tiện ích là vấn đề cần được xác minh.

## Tiện ích có giúp hoạt động cho thuê tốt hơn không

Một hệ sinh thái dịch vụ đa dạng có thể tạo thêm lý do để du khách đến, ở lại hoặc quay lại. Đó là cơ sở hợp lý để nghiên cứu tiềm năng lưu trú, nhưng chưa phải bằng chứng về doanh thu. Nhà đầu tư cần xem mức độ hoàn thiện, đơn vị vận hành, chất lượng dịch vụ và phí duy trì trước khi đưa giả định công suất phòng vào mô hình tài chính.

## Câu hỏi thường gặp

### Ocean Galaxy đã hoạt động chưa

Các tài liệu báo chí tháng 10/2026 trình bày Ocean Galaxy dưới dạng định hướng và phối cảnh. Cần xác nhận tiến độ mở cửa theo thông báo mới.

### Khách sở hữu căn hộ có dùng mọi tiện ích miễn phí không

Không nên mặc định. Phụ lục hợp đồng, nội quy vận hành và biểu phí mới xác định quyền lợi cụ thể.`,
    cta: "Nhận sơ đồ tiện ích QTopia, danh mục dự kiến theo từng khu và thông tin cập nhật về tiến độ vận hành.",
    sourceTitle: "Thành phố cuối tuần Qtopia đủ gần để đi mỗi tuần đủ vui để quay lại nhiều lần (30/10/2026)",
    sourceUrl: "https://cafef.vn/thanh-pho-cuoi-tuan-qtopia-du-gan-de-di-moi-tuan-du-vui-de-quay-lai-nhieu-lan-188261030155445041.chn",
  },
  {
    id: "can-ho-mau-qtopia-studio",
    date: "2026-11-18",
    category: "Căn hộ mẫu",
    title: "Căn hộ mẫu QTopia Studio có gì đáng chú ý sau sự kiện ra mắt tháng 10",
    seoTitle: "Căn hộ mẫu QTopia Studio: không gian và nội thất",
    excerpt: "Khám phá căn hộ mẫu QTopia Studio ra mắt ngày 24/10/2026: bố trí nội thất, bồn tắm, công năng và những điểm cần đối chiếu khi mua.",
    metaDescription: "Khám phá căn hộ mẫu QTopia Studio tại Sales Gallery Bình Trưng, từ bố trí không gian đến cách đọc sa bàn và những chi tiết nội thất cần kiểm tra trước khi mua.",
    image: "/images/QTOPIA-can-ho-mau-qtopia-studio.png",
    imageAlt: "Không gian căn hộ mẫu Studio QTopia",
    body: `Căn hộ mẫu QTopia Studio được giới thiệu tại Sales Gallery phường Bình Trưng, TP.HCM trong sự kiện ngày 24/10/2026. Theo bản tin VnExpress, hoạt động ra mắt thu hút gần 1.000 khách hàng và người quan tâm, đồng thời trưng bày sa bàn để khách hình dung cấu trúc khu nghỉ dưỡng. Với người mua, đây là cơ hội kiểm tra cảm nhận không gian tốt hơn nhiều so với chỉ nhìn ảnh phối cảnh.

## Điểm đáng chú ý ở cách tổ chức không gian Studio

Mẫu Studio hướng đến nhu cầu lưu trú ngắn ngày, chú trọng không gian nghỉ, ánh sáng và trải nghiệm thư giãn. Bài báo nhắc đến bồn tắm bố trí ngay trong không gian căn hộ để tăng tính nghỉ dưỡng. Đây là chi tiết tạo nhận diện, nhưng người mua cần xác minh liệu bồn tắm thuộc gói bàn giao của đúng mã căn hay chỉ xuất hiện trong phương án căn hộ mẫu.

Không nên đánh giá căn Studio chỉ bằng số mét vuông. Hãy xem khoảng cách thực tế giữa giường ngủ và khu sinh hoạt, khả năng lưu trữ hành lý, vị trí thiết bị vệ sinh, ánh sáng và cách vệ sinh bảo trì. Với nhu cầu cho thuê, độ bền vật liệu và thời gian dọn phòng cũng ảnh hưởng chi phí vận hành.

## Sa bàn giúp kiểm tra điều gì

Sa bàn cho thấy tương quan giữa các tòa tháp, khu tiện ích, lối vào, cảnh quan và mặt biển. Khi tham quan, hãy đối chiếu với mặt bằng có mã số, vì sa bàn thường trình bày ở tỷ lệ tổng thể và có thể khác thiết kế triển khai cuối cùng. Những căn cùng diện tích nhưng khác hướng hoặc tầng có thể cho trải nghiệm không giống nhau.

## Phương án bàn giao nội thất cần hỏi rõ

QTopia được giới thiệu có phương án bàn giao linh hoạt giữa tiêu chuẩn cơ bản và gói nội thất nâng cấp. Để lập ngân sách chính xác, hãy yêu cầu bảng vật liệu, danh mục thiết bị, số lượng đồ rời, chi phí phát sinh và điều kiện bảo hành. Một mức giá quảng bá ban đầu sẽ không phản ánh đầy đủ vốn đầu tư nếu người mua cần bổ sung nội thất phục vụ kinh doanh lưu trú.

## Câu hỏi thường gặp

### Có thể đặt lịch xem căn hộ mẫu QTopia ở đâu

Sa bàn và căn hộ mẫu được giới thiệu tại Sales Gallery ở phường Bình Trưng, TP.HCM; cần hẹn lịch với đơn vị tiếp nhận khách.

### Thiết kế căn hộ mẫu có giống toàn bộ căn Studio không

Không thể mặc định. Layout, hướng, vật liệu và gói bàn giao cần kiểm tra theo mã căn và phụ lục bán hàng.`,
    cta: "Đăng ký lịch xem căn hộ mẫu và nhận bảng so sánh phương án bàn giao cơ bản với gói nội thất nâng cấp.",
    sourceTitle: "Ra mắt sa bàn và căn hộ mẫu dự án nghỉ dưỡng Qtopia (26/10/2026)",
    sourceUrl: "https://vnexpress.net/ra-mat-sa-ban-va-can-ho-mau-du-an-nghi-duong-qtopia-5134806.html",
  },
  // news 7
  {
    id: "second-home-qtopia-phuoc-hai",
    date: "2026-11-25",
    category: "Second Home",
    title: "Second Home QTopia Phước Hải có phù hợp cho kỳ nghỉ cuối tuần của gia đình",
    seoTitle: "Second Home QTopia Phước Hải cho kỳ nghỉ gia đình",
    excerpt:
      "Tìm hiểu Second Home QTopia Phước Hải: vị trí, tiện ích cho gia đình, lựa chọn căn hộ và những lưu ý về pháp lý căn hộ du lịch.",
    metaDescription:
      "Tìm hiểu Second Home QTopia Phước Hải: vị trí, tiện ích cho gia đình, lựa chọn căn hộ và những lưu ý về pháp lý căn hộ du lịch cho kỳ nghỉ cuối tuần cả nhà.",
    image: "/images/position-map.webp",
    imageAlt: "Bản đồ vị trí QTopia Phước Hải cho kỳ nghỉ cuối tuần của gia đình",
    body: `Second Home QTopia Phước Hải là cách nhiều người mô tả mục đích mua căn hộ du lịch để sử dụng cho các kỳ nghỉ ngắn ngày của bản thân hoặc gia đình. Đây là khái niệm theo nhu cầu sử dụng, không phải một loại pháp lý nhà ở. Vì vậy, khi đánh giá dự án, người mua cần cân bằng trải nghiệm nghỉ dưỡng với điều kiện lưu trú, thời hạn sử dụng và chi phí sở hữu lâu dài.

## Vì sao khoảng cách di chuyển quan trọng với Second Home

Đối với kỳ nghỉ hai ngày một đêm, thời gian ngồi xe ảnh hưởng lớn đến cảm nhận của cả gia đình. QTopia nằm trên đường Võ Thị Sáu ở Phước Hải, kết nối trục du lịch ven biển. Tài liệu bán hàng giới thiệu thời gian tham khảo từ TP.HCM khoảng 75 phút theo tuyến cao tốc, nhưng gia đình nên tự kiểm tra hành trình thực tế từ nhà, nhất là vào tối thứ sáu hoặc chiều chủ nhật.

## Tiện ích phù hợp cho nhiều độ tuổi

Một gia đình ba thế hệ có thể muốn các hoạt động khác nhau: trẻ nhỏ cần vui chơi, người lớn muốn nghỉ ngơi hoặc thể thao, ông bà ưu tiên thư giãn. QTopia giới thiệu hệ sinh thái gồm Mega Kids Wonderland, hồ bơi, Spa & Wellness, các khu ăn uống và hoạt động giải trí. Danh mục này là định hướng concept; hãy hỏi rõ tiện ích nào có trong giai đoạn bàn giao đầu tiên và có phụ thu hay không.

## Chọn căn hộ phù hợp nhu cầu sử dụng thực tế

Với cặp đôi, Studio hoặc 1PN có thể đủ tiện nghi. Gia đình có con nhỏ cần chú trọng không gian ngủ và sinh hoạt; nhóm nhiều người có thể cân nhắc 2PN hoặc 3PN. Ngoài giá bán, hãy xem số phòng vệ sinh, bố trí bếp, không gian cất đồ và tình trạng an toàn ban công. Một căn có view đẹp chưa chắc tối ưu cho sinh hoạt nhiều ngày.

## Tổng chi phí sở hữu cần dự toán

Nếu chỉ sử dụng vài chục ngày mỗi năm, chủ sở hữu vẫn có thể phải trả phí quản lý, bảo trì, sửa chữa nội thất và chi phí đi lại. Hãy ước tính tổng chi phí trong năm rồi đối chiếu với nhu cầu thực tế. Nếu dự kiến cho thuê vào những ngày không sử dụng, cần xác minh quyền khai thác, quy trình quản lý khách và khoản phí chia sẻ doanh thu.

## Câu hỏi thường gặp

### Mua Second Home QTopia có nghĩa được đăng ký thường trú không

Không. Mục đích mua để nghỉ dưỡng không làm thay đổi loại hình pháp lý căn hộ du lịch hoặc quy định về cư trú.

### Có thể kết hợp sử dụng và cho thuê không

Đó là nhu cầu phổ biến được dự án hướng đến, nhưng việc thực hiện phụ thuộc quy định hợp đồng và phương án vận hành cụ thể.`,
    cta: "Nhận tư vấn lựa chọn căn hộ QTopia cho gia đình và bảng so sánh chi phí sử dụng Second Home.",
    sourceTitle: "Thành phố cuối tuần Qtopia đủ gần để đi mỗi tuần đủ vui để quay lại nhiều lần (30/10/2026)",
    sourceUrl: "https://cafef.vn/thanh-pho-cuoi-tuan-qtopia-du-gan-de-di-moi-tuan-du-vui-de-quay-lai-nhieu-lan-188261030155445041.chn",
  },
  // news 8
  {
    id: "dau-tu-can-ho-qtopia-cho-thue-du-lich",
    date: "2026-11-25",
    category: "Đầu tư",
    title: "Đầu tư căn hộ QTopia cho thuê du lịch cần tính những chi phí nào",
    seoTitle: "Đầu tư căn hộ QTopia cho thuê: chi phí cần tính",
    excerpt:
      "Phân tích đầu tư căn hộ QTopia cho thuê du lịch: nguồn khách, giá phòng, công suất, phí quản lý, vốn hoàn thiện và rủi ro vận hành.",
    metaDescription:
      "Phân tích đầu tư căn hộ QTopia cho thuê du lịch: nguồn khách, giá phòng, công suất, phí quản lý, vốn hoàn thiện và rủi ro vận hành theo ba kịch bản dòng tiền.",
    image: "/images/og-qtopia-tien-ich.webp",
    imageAlt: "Phối cảnh hồ bơi Ocean Galaxy và tổ hợp giải trí QTopia phục vụ khách du lịch Phước Hải",
    body: `Đầu tư căn hộ QTopia cho thuê du lịch là một hướng tiếp cận được nhiều khách hàng quan tâm khi tìm hiểu tổ hợp nghỉ dưỡng – giải trí ven biển Phước Hải. Điểm hấp dẫn trong câu chuyện sản phẩm là một điểm đến có nhiều hoạt động hơn việc lưu trú đơn thuần. Tuy nhiên, kết luận đầu tư phải dựa trên dòng tiền sau chi phí, khả năng vận hành và hồ sơ pháp lý, không thể chỉ dựa vào số lượt du khách đi biển cuối tuần.

## Nguồn khách cho thuê có thể đến từ đâu

QTopia định hướng phục vụ cặp đôi, gia đình, nhóm bạn, khách sự kiện và du lịch kết hợp hội nghị. Kết nối từ TP.HCM, Đồng Nai cùng các tỉnh phía Nam là nền tảng cho nhu cầu đi ngắn ngày. Dù vậy, phải tách thị trường khách nghỉ cuối tuần với khách thuê vào ngày thường; công suất trung bình năm không thể suy ra chỉ từ một vài dịp lễ hoặc sự kiện đông người.

## Tính doanh thu cho thuê bằng kịch bản thay vì cam kết

Một mô hình cơ bản lấy doanh thu phòng bằng giá thuê bình quân mỗi đêm nhân số đêm có khách. Sau đó trừ phí nền tảng đặt phòng, quản lý, vệ sinh, điện nước, bảo trì, nội thất và chi phí tài chính. Nên lập ít nhất ba kịch bản thận trọng, cơ sở và tích cực cho tỷ lệ lấp đầy và giá phòng. Khi chưa có dữ liệu vận hành thực tế của QTopia, mọi tỷ lệ doanh thu hoặc lợi nhuận chỉ là giả định.

## Giá mua chưa phải toàn bộ vốn đầu tư

Giá bán tham khảo trên thị trường được giới thiệu từ khoảng 1,19 tỷ đồng cho một số căn khởi điểm. Để khai thác du lịch, người mua có thể cần thêm gói nội thất, trang thiết bị, vốn dự phòng vận hành và phí giao dịch. Các gói thanh toán hoặc ưu đãi vay phải kiểm tra điều kiện, thời hạn và chính sách còn hiệu lực. Việc sử dụng vốn vay có thể làm biến động mạnh dòng tiền ròng.

## Quyền khai thác và đơn vị vận hành cần đọc kỹ

Trước khi mua, cần xác định chủ sở hữu có quyền tự cho thuê hay phải sử dụng đơn vị được chỉ định; phí môi giới đặt phòng, tỷ lệ chia doanh thu, tiêu chuẩn trang bị và trách nhiệm bảo trì được ghi thế nào. Những nội dung này phải dựa trên hợp đồng, nội quy và phụ lục hiện hành, không chỉ là lời tư vấn.

## Câu hỏi thường gặp

### Có thể cam kết lợi nhuận căn hộ QTopia không

Không nên đưa ra con số cam kết khi chưa có hợp đồng hợp lệ và dữ liệu vận hành đủ tin cậy. Giá thuê và công suất sẽ biến động theo mùa, cạnh tranh và quản lý.

### Loại căn nào có hiệu quả cho thuê cao nhất

Cần so sánh giá vốn, nhu cầu khách theo số người, doanh thu phòng và chi phí cụ thể. Không có loại căn thắng tuyệt đối trong mọi kịch bản.`,
    cta: "Đăng ký nhận bảng tính dòng tiền cho thuê mẫu để tự kiểm tra ba kịch bản đầu tư QTopia.",
    sourceTitle: "Qtopia hướng đến mô hình thành phố cuối tuần (VnExpress, 22/10/2026)",
    sourceUrl: "https://vnexpress.net/qtopia-huong-den-mo-hinh-thanh-pho-cuoi-tuan-5135670.html",
  },
];

// Keep the approved map cover when a release loads older CMS image overrides.
const amenitiesArticle = newsItems.find((item) => item.id === "tien-ich-qtopia-phuoc-hai");
const amenitiesCover = amenitiesArticle.image;
registerCms("newsItems", newsItems);
amenitiesArticle.image = amenitiesCover;

// Add domain-specific news after applying the existing CMS array indices.
if (import.meta.env?.VITE_SITE_URL === "https://qtopialiving.vn") {
  newsItems.unshift(hotelsArticle, tourismArticle, highwayArticle);
}

export const getNewsHref = (id) => `/tin-tuc/${id}`;

/** Bài mẫu/lorem ipsum: không index, không vào sitemap (checklist 5.3). Bài thật từ CMS có `sample: false`. */
export const isSampleNews = (item) =>
  item.sample === true ||
  (item.sample !== false &&
    /lorem ipsum|bài viết mẫu/i.test(`${item.title} ${item.excerpt}`));
export const hasRealNews = () => newsItems.some((item) => !isSampleNews(item));

/** 2026-11-06 → 06/11/2026 */
export const formatNewsDate = (iso) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
};

/** Tách body thành khối: { type: 'h2' | 'h3' | 'p', text } */
export function parseNewsBody(body = "") {
  return body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const h = /^(#{2,3})\s+(.+)$/s.exec(block);
      if (h)
        return { type: h[1].length === 2 ? "h2" : "h3", text: h[2].trim() };
      return { type: "p", text: block };
    });
}
