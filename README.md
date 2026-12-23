# NDuong · Dự án cá nhân

Trang hồ sơ dựa trên mẫu personal-profile, giới thiệu Iris SVM, Breast Cancer SVM Studio, Khí Quyển và MovieMatch.

## Chạy trên máy

Cần Node.js 22.13 trở lên. Trong thư mục repository, chạy:

```powershell
node server.mjs --setup
node --env-file-if-exists=.env server.mjs
```

Mở [trang chủ](http://127.0.0.1:8080) và chọn **Dự án** để xem bốn dự án. Mở [Quản trị](http://127.0.0.1:8080/admin.html) và đăng nhập bằng tài khoản `admin` với mật khẩu `ADMIN_PASSWORD` trong tệp `.env`. Lệnh setup tạo mật khẩu ngẫu nhiên nếu chưa có tệp.

Admin có thể sửa tên hiển thị, phần giới thiệu, tên, nhóm, mô tả và liên kết của bốn dự án. Sau khi lưu, trang chủ đọc dữ liệu mới từ máy chủ. Cấu hình ban đầu nằm ở `config/portfolio.json`. Dữ liệu chỉnh sửa nằm ở `.data/portfolio.json` theo mặc định.

## Triển khai

Chạy máy chủ Node bằng lệnh khởi động ở trên. Khi triển khai qua HTTPS, đặt `PUBLIC_ORIGIN` theo địa chỉ công khai chính xác, `HOST=0.0.0.0`, `PORT` theo cấu hình dịch vụ và `ADMIN_PASSWORD` qua biến môi trường. Có thể đặt `ADMIN_USER` để đổi tên đăng nhập. Trỏ `DATA_DIR` đến thư mục lưu trữ bền vững có quyền ghi để giữ dữ liệu qua lần triển khai lại. Chạy một tiến trình máy chủ cho thư mục dữ liệu này. Sau khi máy chủ khởi động lại, admin cần đăng nhập lại.

GitHub lưu mã nguồn. Giao diện công khai có thể mở trực tiếp qua `index.html`. Chức năng đăng nhập và lưu chỉnh sửa cần máy chủ Node.js.

### Render

Trong project `Nduong-Hatoki`, Web Service dùng runtime Node và nhánh `main`. Build Command là `node --check server.mjs` và Start Command là `node server.mjs`. Render cung cấp `PORT` và `RENDER_EXTERNAL_URL`. Với tên miền riêng, đặt thêm `PUBLIC_ORIGIN` bằng địa chỉ HTTPS của tên miền đó.

Khi dùng ổ đĩa Render, gắn ổ đĩa vào `/var/data` và đặt `DATA_DIR=/var/data`. Đặt `ADMIN_PASSWORD` trong Environment Variables của dịch vụ. Render Free không hỗ trợ gắn ổ đĩa. Dữ liệu ghi vào filesystem mặc định của gói Free có thể mất sau khi dịch vụ khởi động lại.

Với Render Free, chạy migration `supabase/portfolio.sql` trong SQL Editor của một project Supabase dành riêng cho trang. Đặt `SUPABASE_URL` và `SUPABASE_SECRET_KEY` trong Environment Variables của Render. Máy chủ lưu hồ sơ và bốn dự án vào Supabase. Project Supabase Free có thể tạm dừng sau thời gian ít hoạt động và cần được mở lại từ dashboard khi đó.
