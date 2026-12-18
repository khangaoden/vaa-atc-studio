# VAA ATC Studio

Giao diện web học **Thuật ngữ chuyên ngành & Thực hành Kiểm soát Không lưu (ATC)** dành cho sinh viên Học viện Hàng không Việt Nam (VAA), thiết kế thuần tĩnh (`HTML / CSS / JS`) để chạy trực tiếp hoặc host miễn phí trên **GitHub Pages**.

## Tính năng hiện có ở Giao diện chính
- Đồng hồ **UTC / ZULU** và giờ **ICT (+07:00)** chạy thời gian thực.
- Giao diện 2 chế độ: **Night Radar (Tối)** và **Day Tower (Sáng)**.
- Thanh tra cứu nhanh thuật ngữ ICAO & mã sân bay Việt Nam (phím tắt `/`).
- Lộ trình 6 module chia làm 2 giai đoạn:
  - **Giai đoạn 1 (Kỳ hiện tại):** Flashcard SRS thuật ngữ, Drill NATO Phonetic & Đọc số, Phòng luyện Nghe & Readback R/T, Giải mã METAR/ATIS.
  - **Giai đoạn 2 (Thực hành):** Bảng băng phi diễn (Flight Progress Strips), Mini Radar & Phân cách.
- Bảng thuật ngữ nền ICAO (24 thuật ngữ cốt lõi) có lưu trạng thái **Đã thuộc** vào `localStorage`, mẫu thoại R/T Tân Sơn Nhất Tower (có nút nghe phát âm) và bảng tra cứu sân bay Việt Nam + NATO Phonetic.

## Cách đưa lên GitHub Pages
1. Tạo một repository mới trên GitHub (ví dụ `vaa-atc-studio`).
2. Đưa toàn bộ file trong thư mục này (`index.html`, `.nojekyll`, `css/`, `js/`, `README.md`) lên nhánh `main`.
3. Vào **Settings → Pages → Source: Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, bấm **Save**.
4. Sau khoảng 1 phút, trang web sẽ chạy tại địa chỉ `https://<ten-github-cua-ban>.github.io/vaa-atc-studio/`.
