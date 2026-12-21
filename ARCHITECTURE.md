# Kiến Trúc Hệ Thống: Lịch Việt & Gia Lễ (Fullstack Clone)

Tài liệu phân tích ngược (Reverse-Engineering) và thiết kế kiến trúc cho bản sao hoạt động độc lập của `https://lichvietvn.com/`.

---

## 1. Phân Tích Frontend & Design System (Giai đoạn 1)

### 1.1 Sitemap & Luồng Điều Hướng
Ứng dụng vận hành theo mô hình **Mobile-First App Shell** (rộng `520px`, mở rộng `700px` trên màn hình `>= 900px`) đặt trên nền sơn mài tối (`radial-gradient(circle at 50% 0%, #4a1912, #1b0d08)`):

| Route | Tab Chính | Tab Con / Chức Năng |
|---|---|---|
| `/` | **Tờ Lịch** | `Lịch Ngày` (Bloc lịch xé), `Lịch Tháng` (lưới âm dương), `Đổi Ngày` (âm ↔ dương & đếm ngược), `Ghi Chú` (nhắc lịch & mẫu nhanh) |
| `/xem-ngay` | **Xem Ngày** | 8 nhóm việc (Động thổ, Cất nóc, Nhập trạch, Cưới hỏi, Khai trương, Mua xe/đất, Xuất hành, Cúng tế), chấm điểm 0–100, kiểm tra Tam Tai / Kim Lâu / Hoang Ốc, Top 6 ngày tốt, hóa giải |
| `/tu-vi` | **Tử Vi** | `Tử Vi Hôm Nay`, `Tử Vi Năm` (Sao Cửu Diệu, Hạn Tuổi, Vận Niên), `Phong Thủy Bát Trạch` (Cung Phi + La Bàn 8 hướng) |
| `/van-khan` | **Văn Khấn** | `Sớ Khấn & In A4` (tự điền thông tin gia chủ, máy nhắc chữ Teleprompter, in A4), `Văn Khấn Cổ` (11 chuyên mục), `Phong Tục 3 Miền`, `Mẹo Vặt Gia Đình` |
| `/gia-tien` | **Gia Tiên** | `Sổ Giỗ & Lễ Chạp` (tự tính ngày dương lịch kế tiếp + ngày Cáo Giỗ, sao lưu JSON), `Cây Gia Phả & Vai Vế` (Nội Tộc / Ngoại Tộc, tính xưng hô 3 miền, CRUD thành viên) |
| `/thuoc-lo-ban` | **Tiện Ích** | `Thước Lỗ Ban 3 Loại` đồng bộ (`52.2cm` Thông thủy, `42.9cm` Dương trạch, `38.8cm` Âm phần/Đồ thờ) |

### 1.2 Hệ Thống Thiết Kế (Design System)
- **Typography:** `Lora` (serif, tiêu đề / ca dao / sớ khấn) và `Plus Jakarta Sans` (sans-serif, giao diện). Hỗ trợ 3 mức cỡ chữ (`Thường` 1x, `A+ To` 1.1x, `A++ Rất To` 1.22x).
- **3 Giao diện (Skins) qua `[data-ui-skin]`:**
  1. `traditional` (*Sơn Son Thếp Vàng*): Giấy xuyến `#F9F0DC`, Thẻ kem `#FFFDF7`, Son thẫm `#6D1212`, Son tươi `#8B1E1E`, Vàng kim `#C28E3A`, Ngọc bích `#15803D`.
  2. `youth-jade` (*Thanh Xuân Men Ngọc*): Nền `#EFF7F5`, Chủ đạo `#0D7A6D`, Đậm `#094F46`, Viền `#A8DED4`.
  3. `royal-hue` (*Pháp Lam Cố Đô*): Nền `#F2F5FC`, Chủ đạo `#1E3F7A`, Đậm `#163161`, Viền `#B8CAEA`.

---

## 2. Thiết Kế Cơ Sở Dữ Liệu (Giai đoạn 2 - Prisma + SQLite)

| Bảng | Mô tả | Trường chính |
|---|---|---|
| `User` | Tài khoản người dùng (tùy chọn đăng nhập JWT để đồng bộ cloud) | `id`, `email`, `passwordHash`, `fullName`, `role`, `createdAt` |
| `HostProfile` | Hồ sơ gia chủ (tự động điền Sớ A4, Xem Ngày, Tử Vi, Bát Trạch) | `id`, `userId`, `ownerName`, `spouseName`, `birthYear`, `gender`, `region`, `address`, `uiSkin`, `fontScale` |
| `Note` | Ghi chú & nhắc lịch âm/dương cá nhân | `id`, `userId`, `guestKey`, `title`, `content`, `category`, `dateType` (`SOLAR`/`LUNAR`), `solarDate`, `lunarDay`, `lunarMonth`, `isRecurring`, `priority`, `completed` |
| `MemorialEvent` | Sổ Giỗ & Lễ Chạp gia tộc | `id`, `userId`, `guestKey`, `branchLabel`, `eventName`, `deceasedTitle`, `deceasedName`, `lunarDay`, `lunarMonth`, `deathYear`, `notes` |
| `FamilyMember` | Thành viên Cây Gia Phả (Nội Tộc / Ngoại Tộc) | `id`, `userId`, `guestKey`, `treeSide`, `generation`, `fullName`, `courtesyName`, `gender`, `birthYear`, `deathYear`, `isAlive`, `roleTitle`, `parentId`, `spouseId`, `phone`, `address`, `notes` |
| `PrayerCategory` | 11 nhóm văn khấn cổ truyền | `id`, `slug`, `name`, `description`, `sortOrder` |
| `Prayer` | Kho bài văn khấn cổ truyền (có placeholder `{{ownerName}}`, `{{address}}`, `{{lunarDate}}`...) | `id`, `categoryId`, `slug`, `title`, `meaning`, `offerings`, `content`, `couplets`, `regionNote` |
| `FolkCustom` | Bách khoa phong tục 3 miền Bắc - Trung - Nam | `id`, `slug`, `topic`, `title`, `region`, `summary`, `details`, `tags` |
| `HouseholdTip` | Kho mẹo vặt đời sống & gia đình | `id`, `category`, `title`, `content` |

---

## 3. Thiết Kế RESTful API

### Authentication & Profile
- `POST /api/auth/register` — Đăng ký tài khoản (`email`, `password`, `fullName`) → trả về JWT + `user` + `profile`.
- `POST /api/auth/login` — Đăng nhập (`email`, `password`) → trả về JWT + `user` + `profile`.
- `GET /api/auth/me` — Lấy thông tin tài khoản hiện tại (JWT Bearer).
- `PUT /api/auth/profile` — Cập nhật `HostProfile` (tên gia chủ, năm sinh, giới tính, vùng miền, địa chỉ, skin, cỡ chữ).

### Lịch Âm Dương & Thuật Toán Thiên Văn (Tính toán thực thời gian thực)
- `GET /api/calendar/day?date=YYYY-MM-DD` — Trả về toàn bộ thông tin Bloc Lịch: Dương lịch, Âm lịch (có tháng nhuận), Can Chi (năm/tháng/ngày/giờ), Nạp Âm 60 Hoa Giáp, 6 Giờ Hoàng Đạo, Trực, Nhị Thập Bát Tú, Tiết Khí, Hỷ Thần / Tài Thần, Xuất Hành Khổng Minh, 6 khung giờ Lý Thuần Phong, Ca dao tục ngữ, Ngày lễ.
- `GET /api/calendar/month?year=2026&month=12` — Trả về lưới lịch tháng kèm âm lịch, trạng thái Hoàng Đạo / Hắc Đạo, ngày lễ.
- `GET /api/calendar/convert?type=solar|lunar&day=13&month=12&year=2026&isLeap=false` — Chuyển đổi hai chiều Dương ↔ Âm lịch chính xác theo thuật toán Hồ Ngọc Đức (múi giờ UTC+7).

### Xem Ngày Tốt Xấu, Tử Vi & Phong Thủy
- `GET /api/auspicious/check?date=YYYY-MM-DD&event=dong-tho&birthYear=1991&region=TRUNG` — Chấm điểm 0–100, kiểm tra Tam Tai / Kim Lâu / Hoang Ốc, gợi ý Mượn Tuổi, ngày kỵ (Nguyệt Kỵ, Tam Nương, Sát Chủ), cách hóa giải, lễ vật theo miền.
- `GET /api/auspicious/top-dates?year=2026&month=12&event=dong-tho&birthYear=1991` — Quét toàn bộ tháng và trả về Top 6 ngày tốt nhất.
- `GET /api/horoscope/daily?date=YYYY-MM-DD&birthYear=1991&gender=MALE` — Tử vi hôm nay (điểm Cát Khí, Công việc / Tài lộc / Gia đạo, màu hợp, bảng 12 con giáp).
- `GET /api/horoscope/yearly?year=2026&birthYear=1991&gender=MALE` — Tử vi năm (Sao Cửu Diệu, Hạn Tuổi, Vận Niên, độ tương hợp Ngũ Hành/Can/Chi).
- `GET /api/horoscope/fengshui?birthYear=1991&gender=MALE` — Tính Cung Phi Bát Trạch, 4 hướng tốt (Sinh Khí, Thiên Y, Diên Niên, Phục Vị) và 4 hướng xấu.
- `GET /api/horoscope/loban?mm=1270` — Tra cứu đồng thời 3 loại thước Lỗ Ban (`52.2cm`, `42.9cm`, `38.8cm`).

### Văn Khấn, Phong Tục & Mẹo Vặt
- `GET /api/prayers/categories` — Danh sách 11 nhóm văn khấn kèm số lượng bài.
- `GET /api/prayers?categoryId=&q=` — Tìm kiếm / lọc bài văn khấn.
- `GET /api/prayers/:slug` — Chi tiết bài văn khấn.
- `GET /api/customs?region=&topic=&q=` — Bách khoa phong tục 3 miền.
- `GET /api/tips?category=&q=` — Mẹo vặt gia đình.

### Ghi Chú, Sổ Giỗ & Cây Gia Phả (CRUD + Guest/User Sync)
- `GET/POST /api/notes`, `PUT/DELETE /api/notes/:id` — Quản lý ghi chú & nhắc lịch.
- `GET/POST /api/memorials`, `PUT/DELETE /api/memorials/:id`, `POST /api/memorials/import` — Quản lý Sổ Giỗ & Lễ Chạp, tự động tính ngày dương lịch kế tiếp và ngày Cáo Giỗ.
- `GET/POST /api/family`, `PUT/DELETE /api/family/:id` — Quản lý Cây Gia Phả (Nội/Ngoại Tộc) kèm tính xưng hô theo vai vế 3 miền.
