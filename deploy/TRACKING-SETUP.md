# QTOPIA – dataLayer, GTM / GA4, Search Console cho 6 domain

Cập nhật 04/12/2026. Theo mẫu Palm River (`palm-river-mkt/deploy/TRACKING-SETUP.md`).

| Domain | Vai trò | GTM (site.env) | GA4 (ManhPL 77196470) |
| --- | --- | --- | --- |
| `qtopialiving.vn` | Domain chính (nội dung gốc) | GTM-53PXRLRW | `G-R9L00H2VL1` |
| `canho-qtopia.vn` | Vệ tinh: người chọn mua căn hộ | GTM-PHFVBLCL | `G-WW3QPXDLZ1` *(đã xác nhận `G-Y9NFTDSE57` là của `qtopia.rever.io.vn`)* |
| `qtopialiving.com` | Vệ tinh: second home / sống cuối tuần | GTM-PQP4TJ2X | `G-TKKHER8QDD` |
| `qtopiaresidence.vn` | Vệ tinh: ngôi nhà thứ hai cho gia đình | GTM-TGRF8KW5 | `G-FYB579QS43` |
| `qtopiaresortcity.vn` | Vệ tinh: tiện ích nghỉ dưỡng (resort city) | GTM-5HMP5JH9 | `G-TBRK81J8CM` |
| `qtopiaseaside.vn` | Vệ tinh: ven biển, vị trí & kết nối | GTM-5HW5ZKMG | `G-XD0KB9MPZS` |

- Code site **chỉ** `window.dataLayer.push` (`src/lib/analytics.js`). GA4 / Google Ads cấu hình **trong GTM**. `VITE_GA4_ID` trong `sites/<domain>/site.env` để trống (đã có GTM, gắn GA4 thẳng sẽ đếm trùng).
- Snippet GTM được chèn vào `<head>` lúc build (`scripts/cms-head.mjs`, mã lấy theo thứ tự: CMS "Thẻ head & tracking" của domain → CMS tất cả domain → `VITE_GTM_ID` trong site.env). Không đổi cơ chế tải.
- Đồng thời gửi dashboard CMS (Supabase Edge Function `collect`, project `qtopia`) qua `src/cms/tracker.js`. Mọi sự kiện CMS được gửi từ **một chỗ** (`src/lib/analytics.js`); tracker chỉ còn heartbeat / leave.

## Sự kiện (dataLayer)

| Sự kiện | Khi nào | Tham số | CMS |
| --- | --- | --- | --- |
| `virtual_page_view` | Vào trang + mỗi lần đổi route SPA | `page_location`, `page_path`, `page_title`, `content_group` | `pageview` |
| `section_view` | Section hiện ≥ 40% (section cao: ≥ 40% chiều cao màn hình) trong ≥ 1 giây, 1 lần/section/trang | `section_id` | `section_view` (label = id) |
| `click_call` | Bấm `a[href^="tel:"]` | `cta_location` | `cta_click` `click_call:<vị trí>` |
| `click_zalo` | Bấm link zalo.me / zalo.vn | `cta_location` | `cta_click` `click_zalo:<vị trí>` |
| `click_cta` | Bấm nút / link khác (không tính nút submit form) | `cta_location`, `cta_text` (≤ 100 ký tự), `link_url` (bỏ query), `outbound` yes/no | `cta_click` `click_cta:<vị trí>` |
| `popup_open` | Mở popup đăng ký | `form_type` (`popup` / `bang-gia` khi mở từ nút Bảng giá nổi), `cta_location` (`auto` khi popup tự mở) | `cta_click` `popup_open:<vị trí>` |
| `form_start` | Lần đầu focus vào ô của 1 form | `form_type` (`popup`, `bang-gia`, `lien-he`) | `form_start` |
| `generate_lead` | **Chỉ khi endpoint lead trả thành công** | `form_type`, `apartment_type` (ô Nhu cầu), `lead_source` (utm_source lần đầu → kênh của phiên → referrer → `(direct)`), `transaction_id` (`id`/`lead_id` endpoint trả về, không có thì UUID), `user_data.phone_number` (E.164 +84…), ngay sau đó push `{ user_data: undefined }` | `lead` (label = form_type) |
| `web_vitals` | LCP / INP / CLS người dùng thật (`web-vitals`, import động) | `metric_name`, `metric_value` (CLS × 1000, làm tròn), `metric_rating`, `metric_id` | – |

- `cta_location`: `[data-cta-location]` gần nhất → `form` → `header` → `footer` → id section → `other`. Nút nổi và thanh dưới (FloatingButtons, ValueNav) gắn `floating`; menu mobile `mobile_menu`; rail bên phải `side_rail`.
- `section_id` thật trên trang chủ: `top`, `tong-quan`, `so-lieu`, `nightlife`, `vi-tri`, `tien-ich`, `tien-ich-noi-bat`, `mat-bang`, `chinh-sach`, `tin-tuc`, `phap-ly`, `faq`, `lien-he`; trang chủ đề thêm `thong-tin-chi-tiet`.
- `content_group`: Trang chủ (`/`) · Tin tức - danh sách (`/tin-tuc`) · Tin tức - bài viết (`/tin-tuc/*`) · Cảm ơn (`/cam-on`) · Khác (trang chủ đề, 404).
- Máy nội bộ: mở site với `?no_track=1` → localStorage `no_track=1` → push `{ traffic_type: 'internal' }` trước mọi sự kiện, tracker CMS không gửi gì. `?no_track=0` gỡ.
- Không đẩy tên / email / SĐT thô vào dataLayer. SĐT chỉ ở `user_data.phone_number` (E.164) cho Enhanced Conversions và bị xoá ngay.
- Trang `/cam-on` **không** bắn conversion (không có `gtag('event','conversion')`). Conversion Google Ads bắn theo `generate_lead` trong GTM.

### Đổi so với bản cũ (nếu container cũ đang dùng)

| Cũ | Mới |
| --- | --- |
| `page_view` (push từ code khi đổi route) | `virtual_page_view` (cả lần vào trang đầu) |
| `web_vital` (`metric_delta`, `metric_unit`, `page_path`) | `web_vitals` (`metric_value` làm tròn, CLS × 1000, `metric_id`) |
| `generate_lead { form_location }` | `generate_lead { form_type, apartment_type, lead_source, transaction_id, user_data, form_location }` (giữ `form_location` để tương thích) |
| `click_cta` chỉ cho phần tử có `data-cta-name` (`cta_name`, `cta_target`) | `click_cta` cho mọi nút/link (`cta_text`, `link_url`, `outbound`) |
| `section_view` ngưỡng 35%, không chờ | ≥ 40% và ≥ 1 giây |
| `cta_location`: `sticky_bar`, `sticky_bar_explore`, `floating_mobile` | `floating` |
| CMS `cta_click` nhãn `call`, `zalo`, `<cta_name>@<vị trí>` | `click_call:<vị trí>`, `click_zalo:<vị trí>`, `click_cta:<vị trí>`, `popup_open:<vị trí>`; thêm `form_start` |

Vẫn giữ (không có trong container import): `scroll_depth { percent }`, `view_floorplan`, `select_floorplan_tower`, `select_payment_method`. GA4 `scroll` do trigger Scroll Depth của GTM gửi.

## File import GTM: `deploy/gtm-qtopia-import.json`

Sinh từ container Palm River (16 tag, 12 trigger, 21 biến). Import vào **từng** container của 6 domain (Admin → Import container → Merge, Rename conflicting).

- Mọi trigger có điều kiện `Page Hostname` khớp `^(www\.)?(qtopialiving\.vn|canho-qtopia\.vn|qtopialiving\.com|qtopiaresidence\.vn|qtopiaresortcity\.vn|qtopiaseaside\.vn)$` → localhost / domain khác không gửi dữ liệu.
- Measurement ID: biến **LT - GA4 ID theo hostname** (lookup theo Page Hostname), mặc định `{{CONST - GA4 ID}}` = `G-XXXXXXXXXX`. Đã điền `canho-qtopia.vn → G-Y9NFTDSE57` (mã đang có trong `.env.production`, xác nhận lại); các domain khác `G-XXXXXXXXXX`.
- Google Ads: `CONST - Google Ads ID = AW-XXXXXXXXXX`, conversion ID / label placeholder, **mọi tag Google Ads đang Pause**. Conversion Linker giữ.
- Đã bỏ Microsoft Clarity và các ID của Palm River.
- `RT - content_group` map `/cam-on` → Cảm ơn.

## Việc cần người có quyền GTM / GA4 / GSC / Ads

1. **GA4**: tạo property QTOPIA (hoặc một property, mỗi domain một data stream) → dán Measurement ID vào `LT - GA4 ID theo hostname` (và `CONST - GA4 ID`). Xác nhận `G-Y9NFTDSE57` thuộc canho-qtopia.vn.
2. **GTM**: import file vào 6 container (GTM-53PXRLRW, GTM-PHFVBLCL, GTM-PQP4TJ2X, GTM-TGRF8KW5, GTM-5HMP5JH9, GTM-5HW5ZKMG) → Preview trên domain thật (bấm Gọi, Zalo, nút Nhận thông tin, menu, gửi 1 form "TEST REVER" rồi xoá lead test) → Publish. Xoá tag cũ trong container nếu đang gửi `page_view`/GA4 trùng.
3. **GA4 Admin** (mỗi stream): Enhanced measurement TẮT "Page changes based on browser history events" và "Scrolls" (làm cùng lúc deploy). Custom dimension (Event): `form_type`, `cta_location`, `cta_text`, `link_url`, `outbound`, `section_id`, `apartment_type`, `lead_source`, `percent_scrolled`, `metric_name`, `metric_rating`; (User) `has_lead`. Custom metric `metric_value`. Key event: `generate_lead`, `click_call`, `click_zalo`. Data filter Internal traffic `traffic_type = internal` → Active sau khi kiểm tra. Data retention 14 tháng.
4. **Google Ads** (khi có tài khoản): dán `AW-…` và label conversion → bỏ Pause; tag Lead form bật Enhanced Conversions → Manual → Phone = `{{DLV - user_data.phone_number}}`.
5. **CMS "Thẻ head & tracking"**: để trống ô GA4 (và GTM nếu muốn dùng mã trong site.env), tránh gắn trùng.
6. **Search Console**: thêm từng domain (Domain property qua DNS, hoặc URL-prefix bằng thẻ meta). Thẻ meta: điền `VITE_GSC_VERIFICATION=<mã>` trong `sites/<domain>/site.env` (hoặc ô "Xác minh Google" trong CMS cho domain đó — CMS thắng) → build lại → thẻ `<meta name="google-site-verification">` có trong mọi trang prerender. Gửi `https://<domain>/sitemap.xml` cho từng domain.

## Search Console / SEO theo domain (đã kiểm tra bản build)

- Mỗi domain canonical tự trỏ về chính nó (`https://<domain>/…`), `robots` `index, follow`, `sitemap.xml` + `robots.txt` riêng (`Sitemap: https://<domain>/sitemap.xml`). Vệ tinh đã khác nội dung tiêu đề/SEO nên **không** canonical về domain chính, **không** noindex.
- Nội dung riêng của vệ tinh: `sites/<domain>/content.json` (`seo` theo route: title / description / h1; `headings`: chuỗi tiêu đề gốc → chuỗi của domain), nạp lúc build bằng module ảo `virtual:qtopia-site-content` (vite.config.js) và áp trong `src/cms/site-file.js`. Ưu tiên: content.json > CMS chung > mặc định trong code. Domain chính không có file → nội dung giữ nguyên. Sửa chuỗi gốc trong code thì cập nhật khoá tương ứng trong 5 file content.json (khoá không khớp → domain đó hiện chuỗi gốc).
