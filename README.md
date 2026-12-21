# Lịch Việt & Gia Lễ — Ứng Dụng Đa Nền Tảng (Web, iPhone PWA & Android APK)

Ứng dụng **Lịch Vạn Niên – Xem Ngày Tốt – Văn Khấn & In Sớ A4 – 240 Bài Phong Tục 3 Miền – Thời Tiết 63 Tỉnh Thành** hoạt động **100% độc lập ngay trên thiết bị** (không cần bật máy tính hay thuê máy chủ backend; dữ liệu Ghi chú, Ngày Giỗ, Sổ Hiếu Hỷ và Hồ sơ gia chủ lưu cục bộ trên máy, có xuất/nhập sao lưu JSON 1 chạm).

## 1. Mở nhanh trên Máy tính & Điện thoại (cùng Wi-Fi)
1. Nhấp đúp **[start.bat](start.bat)** để khởi chạy ứng dụng (`node serve-app.js`, cổng `3000`).
2. Trên **điện thoại** (kết nối cùng Wi-Fi): mở trình duyệt và nhập địa chỉ hiển thị trong cửa sổ vừa mở (ví dụ `http://192.168.1.104:3000`).
3. Cài thành App toàn màn hình:
   - **iPhone (Safari)**: Bấm nút **Chia sẻ (⎋)** → **Thêm vào Màn hình chính**.
   - **Android (Chrome)**: Bấm menu **⋮** → **Cài đặt ứng dụng** (hoặc nút **📲 Cài App Lên Điện Thoại** trong menu Drawer).
4. Tắt ứng dụng bằng **[stop.bat](stop.bat)**.

## 2. Đưa lên mạng Miễn Phí (dùng mọi lúc trên 4G/5G cho cả iPhone & Android)
Vì toàn bộ ứng dụng đã biên dịch tĩnh hoàn toàn trong `frontend/out` (không cần backend server):
- Upload thư mục `frontend` lên **Vercel**, **Netlify**, hoặc **Cloudflare Pages** (Build command: `npm run build`, Output directory: `out`).
- Mở link HTTPS trên iPhone / Android → bấm **Cài App Lên Điện Thoại** → chạy mượt toàn màn hình, hoạt động cả khi mất mạng!

## 3. Tạo file cài đặt `.apk` cho Android (Capacitor)
Dự án Android Native đã được cấu hình sẵn tại `d:\Lich\frontend\android` (App ID: `vn.lichviet.giale`).

- **Cách A — Tự động build `.apk` miễn phí trên Cloud (không cần cài Android Studio)**:
  1. Đẩy thư mục dự án lên GitHub.
  2. Vào tab **Actions** → chọn workflow **Build Android APK (Lich Viet & Gia Le)** → bấm **Run workflow**.
  3. Tải file `LichViet-GiaLe-Android-APK` (`app-debug.apk`) về gửi sang điện thoại Android cài trực tiếp!
- **Cách B — Build `.apk` trực tiếp trên máy tính (nếu đã cài Java JDK 17 & Android Studio)**:
  ```powershell
  Set-Location d:\Lich\frontend
  npm run build
  npx cap sync android
  Set-Location android
  .\gradlew.bat assembleDebug
  ```
  File APK sẽ nằm tại `d:\Lich\frontend\android\app\build\outputs\apk\debug\app-debug.apk`.

## 4. Tạo file cài đặt `.ipa` cho iPhone (cài qua chứng chỉ / Sideloadly / ESign / AltStore)
Dự án iOS Native đã được cấu hình sẵn tại `d:\Lich\frontend\ios` (Bundle ID: `vn.lichviet.giale`, icon Trống Đồng Đông Sơn 1024×1024).
1. Mở tab **Actions** trên GitHub → chọn workflow **Build iOS IPA (Lich Viet & Gia Le)** (tự động chạy trên máy macOS Xcode của GitHub mỗi khi push).
2. Tải về tệp **`LichViet-GiaLe-iOS-IPA`** → giải nén lấy file **`LichViet-GiaLe-unsigned.ipa`**.
3. Ký và cài lên iPhone bằng chứng chỉ của bạn (ESign, GBox, Scarlet, Sideloadly, AltStore hoặc SideStore).

