# BẢNG THEO DÕI TIẾN ĐỘ & NGHIỆM THU DỰNG HÌNH TOÁN 7 (37 BÀI)

- **Bộ sách đối chiếu:** SGK Toán 7 – *Kết nối tri thức với cuộc sống* (Tập 1 & Tập 2)
- **Nguyên tắc:** Giữ nguyên phong cách giao diện, bộ dụng cụ, toàn màn hình và thuyết minh tiếng Việt của lớp 6; chỉ dựng từng bài theo xác nhận của giáo viên.
- **Điểm khôi phục Git trước khi bổ sung Toán 7 (`H7-21`):** `acf6375`
- **Giai đoạn hiện tại:** Bài **`H7-21`** đã được giáo viên **nghiệm thu** (2026-12-02, commit `4a07aa3`). Bài **`H7-01`** vừa hoàn thành (19 bước đơn thao tác) và đang ở trạng thái **Chờ giáo viên nghiệm thu**. **Dừng dựng bài tiếp theo cho tới khi giáo viên xác nhận.**

---

## Tổng hợp trạng thái (37 mã bài SGK `H7-01` → `H7-37`)

| Trạng thái | Số lượng | Mã bài |
| --- | ---: | --- |
| Đã nghiệm thu | 1 | `H7-21` (giáo viên nghiệm thu ngày 2026-12-02) |
| Chờ giáo viên nghiệm thu | 2 | `H7-01` (mới dựng 19 bước, đầy đủ Voice + Fullscreen), `H7-03` (đã tồn tại 31 bước từ giai đoạn trước; cần đánh giá lại theo tiêu chuẩn Toán 7 + Voice) |
| Đang phát triển | 0 | — |
| Cần sửa | 0 | — |
| Chưa thực hiện | 34 | `H7-02`, `H7-04`..`H7-20`, `H7-22`..`H7-37` |

*(Ghi chú: 5 bài mở rộng Web `W-02`..`W-06` trong mục lục giữ nguyên trạng thái chưa kích hoạt cho tới khi có chỉ định riêng.)*

---

## Chi tiết 37 mã bài theo chương

### CHƯƠNG III – GÓC VÀ ĐƯỜNG THẲNG SONG SONG (Tập 1, Bài 8–11)

| Mã | Nội dung | Trạng thái | Ghi chú đánh giá & kiểm thử |
| --- | --- | --- | --- |
| `H7-01` | Vẽ hai góc đối đỉnh | **Chờ giáo viên nghiệm thu** | `src/data/grade7/H7-01.js` · 19 bước đơn thao tác (thước thẳng + thước đo góc xoay 180° kiểm chứng), `proof.verified = true`, 19/19 `speechText` tiếng Việt; đạt `96/96` test (`npm run verify`) |
| `H7-02` | Vẽ hai góc kề bù | Chưa thực hiện | Chưa có mô phỏng |
| `H7-03` | Dựng tia phân giác của góc | **Chờ giáo viên nghiệm thu** | Đã có mô phỏng 31 bước tại `src/data/lessons/H7-03.js` (`8` test riêng đạt); chưa có `speechText` thủ công từng bước (dùng `formatMathForSpeech`), không tự ghi "Đã nghiệm thu" |
| `H7-04` | Kiểm tra tia phân giác bằng thước đo góc | Chưa thực hiện | Chưa có mô phỏng |
| `H7-05` | Vẽ hai đường thẳng song song và cát tuyến | Chưa thực hiện | Chưa có mô phỏng |
| `H7-06` | Đánh dấu góc đồng vị, so le trong | Chưa thực hiện | Chưa có mô phỏng |
| `H7-07` | Vẽ đường thẳng song song đi qua điểm ngoài đường thẳng | Chưa thực hiện | Chưa có mô phỏng |

### CHƯƠNG IV – TAM GIÁC BẰNG NHAU (Tập 1, Bài 12–16)

| Mã | Nội dung | Trạng thái | Ghi chú đánh giá & kiểm thử |
| --- | --- | --- | --- |
| `H7-08` | Vẽ tam giác biết ba cạnh | Chưa thực hiện | Chưa có mô phỏng |
| `H7-09` | Vẽ tam giác biết hai cạnh và góc xen giữa | Chưa thực hiện | Chưa có mô phỏng |
| `H7-10` | Vẽ tam giác biết một cạnh và hai góc kề | Chưa thực hiện | Chưa có mô phỏng |
| `H7-11` | Vẽ tam giác bằng tam giác mẫu theo c.c.c | Chưa thực hiện | Chưa có mô phỏng |
| `H7-12` | Vẽ tam giác bằng tam giác mẫu theo c.g.c | Chưa thực hiện | Chưa có mô phỏng |
| `H7-13` | Vẽ tam giác bằng tam giác mẫu theo g.c.g | Chưa thực hiện | Chưa có mô phỏng |
| `H7-14` | Vẽ tam giác vuông biết hai cạnh góc vuông | Chưa thực hiện | Chưa có mô phỏng |
| `H7-15` | Vẽ tam giác vuông biết cạnh huyền và góc nhọn | Chưa thực hiện | Chưa có mô phỏng |
| `H7-16` | Vẽ tam giác vuông biết cạnh huyền và cạnh góc vuông | Chưa thực hiện | Chưa có mô phỏng |
| `H7-17` | Vẽ tam giác cân biết cạnh đáy và cạnh bên | Chưa thực hiện | Chưa có mô phỏng |
| `H7-18` | Vẽ tam giác cân biết cạnh đáy và góc ở đáy | Chưa thực hiện | Chưa có mô phỏng |
| `H7-19` | Vẽ tam giác đều | Chưa thực hiện | Chưa có mô phỏng |
| `H7-20` | Xác định đường trung trực bằng gấp giấy | Chưa thực hiện | Chưa có mô phỏng |
| `H7-21` | Dựng đường trung trực bằng thước và compa | **Đã nghiệm thu** | `src/data/grade7/H7-21.js` · 24 bước đơn thao tác, `proof.verified = true`, 24/24 `speechText` tiếng Việt; giáo viên nghiệm thu ngày 2026-12-02 |

### CHƯƠNG V – THU THẬP VÀ BIỂU DIỄN DỮ LIỆU (Tập 1, Bài 18–19)

| Mã | Nội dung | Trạng thái | Ghi chú đánh giá & kiểm thử |
| --- | --- | --- | --- |
| `H7-34` | Vẽ biểu đồ hình quạt tròn | Chưa thực hiện | Chưa có mô phỏng |
| `H7-35` | Vẽ biểu đồ đoạn thẳng | Chưa thực hiện | Chưa có mô phỏng |

### CHƯƠNG IX – QUAN HỆ GIỮA CÁC YẾU TỐ TRONG TAM GIÁC (Tập 2, Bài 31–35)

| Mã | Nội dung | Trạng thái | Ghi chú đánh giá & kiểm thử |
| --- | --- | --- | --- |
| `H7-22` | Vẽ góc và cạnh đối diện trong tam giác | Chưa thực hiện | Chưa có mô phỏng |
| `H7-23` | Vẽ đường vuông góc qua điểm thuộc đường thẳng | Chưa thực hiện | Chưa có mô phỏng |
| `H7-24` | Hạ đường vuông góc từ điểm ngoài đường thẳng | Chưa thực hiện | Chưa có mô phỏng |
| `H7-25` | Vẽ đường xiên và hình chiếu vuông góc | Chưa thực hiện | Chưa có mô phỏng |
| `H7-26` | Vẽ tam giác thỏa mãn bất đẳng thức tam giác | Chưa thực hiện | Chưa có mô phỏng |
| `H7-27` | Vẽ đường trung tuyến | Chưa thực hiện | Chưa có mô phỏng |
| `H7-28` | Vẽ ba đường trung tuyến và trọng tâm | Chưa thực hiện | Chưa có mô phỏng |
| `H7-29` | Vẽ đường phân giác của tam giác | Chưa thực hiện | Chưa có mô phỏng |
| `H7-30` | Vẽ ba đường phân giác và giao điểm | Chưa thực hiện | Chưa có mô phỏng |
| `H7-31` | Vẽ ba đường trung trực và giao điểm | Chưa thực hiện | Chưa có mô phỏng |
| `H7-32` | Vẽ đường cao trong tam giác nhọn, vuông, tù | Chưa thực hiện | Chưa có mô phỏng |
| `H7-33` | Vẽ ba đường cao và trực tâm | Chưa thực hiện | Chưa có mô phỏng |

### CHƯƠNG X – MỘT SỐ HÌNH KHỐI TRONG THỰC TIỄN (Tập 2, Bài 36–37)

| Mã | Nội dung | Trạng thái | Ghi chú đánh giá & kiểm thử |
| --- | --- | --- | --- |
| `H7-36` | Vẽ hình hộp chữ nhật, hình lập phương | Chưa thực hiện | Chưa có mô phỏng |
| `H7-37` | Vẽ hình lăng trụ đứng tam giác, tứ giác | Chưa thực hiện | Chưa có mô phỏng |

---

## Nhật ký kiểm thử bài nghiệm thu đầu tiên – `H7-21`

- **URL chạy thử cục bộ:** `http://localhost:5173/#H7-21`
- **Dữ kiện & kiểm chứng số:** `A = (290, 340)`, `B = (650, 340)`, `AB = 360`, `r = 225 (> 180)` → tính tự động `M = (470, 205)`, `N = (470, 475)`, `H = (470, 340)`; `MA = MB = NA = NB = 225`; `AH = HB = 180`; tích vô hướng `u · v = 0`; kiểm thử tổng quát với đoạn nghiêng và chặn dữ kiện sai (`A = B`, `r ≤ AB/2`).
- **Ảnh SVG xuất từ engine các pha chính (`docs/snapshots/H7-21/`):**
  1. `01-dat-compa.svg` – Bước 06: Đặt mũi nhọn compa tại `A`.
  2. `02-ve-cung.svg` – Bước 08: Quay cung tròn phía trên tâm `A` bán kính `r = 225`.
  3. `03-doi-compa.svg` – Bước 11: Dời compa từ `A` sang `B` giữ nguyên khẩu độ `r = 225`.
  4. `04-giao-cung.svg` – Bước 13: Hoàn tất cung phía dưới từ `B`, hiện rõ hai giao điểm `M, N`.
  5. `05-hoan-chinh.svg` – Bước 24: Đường trung trực `MN` vuông góc `AB` tại trung điểm `H`, ẩn nét phụ, làm nổi bật `AH = HB` và góc vuông tại `H`.
- **Kiểm thử tự động (`npm.cmd run verify`):** **91/91** bài kiểm thử đạt (`0` lỗi), `42` tệp nguồn hợp lệ, build `dist/` thành công.
- **Kiểm thử trình duyệt thực tế (báo cáo trung thực):** Chưa kết nối được tự động tới Google Chrome qua Chrome DevTools MCP do Chrome trên máy chưa bật `chrome://inspect/#remote-debugging` (`ENOENT: DevToolsActivePort`), nên chưa chụp ảnh màn hình trực tiếp từ Chrome và chưa kiểm thử trên điện thoại thật; đã xuất sẵn 5 ảnh SVG kết xuất trực tiếp từ bộ máy tại `docs/snapshots/H7-21/` để giáo viên xem trước và kính mời giáo viên mở `http://localhost:5173/#H7-21` kiểm tra thực tế.
- **Bảo toàn Lớp 6:** Toàn bộ `33/33` bài lớp 6 (`H6-01`..`H6-33`), `H7-03`, `H8-13`, `H9-28` và `classic.html` hoạt động bình thường.

---

## Nhật ký kiểm thử bài `H7-01` – Vẽ hai góc đối đỉnh

- **URL chạy thử cục bộ:** `http://localhost:5173/#H7-01`
- **Đối chiếu SGK:** Toán 7 – Kết nối tri thức với cuộc sống – Tập 1 – Chương III – Bài 8 (*Góc ở vị trí đặc biệt. Tia phân giác của một góc*).
- **Dữ kiện & kiểm chứng số:** Đỉnh chung `O = (480, 310)`, hai đường thẳng `xx'` và `yy'` cắt nhau tại `O`, `∠xOy = 50°` → kiểm chứng tự động hai cặp tia đối nhau (`dot(u_Ox, u_Ox') = -1`, `dot(u_Oy, u_Oy') = -1`), `∠xOy = ∠x'Oy' = 50°`, góc kề bù `∠xOy' = ∠x'Oy = 130°` (`50° + 130° = 180°`); kiểm thử tổng quát với `35°`, `72°`, `120°` và chặn góc không hợp lệ (`≤ 0°`, `≥ 180°`).
- **Ảnh SVG xuất từ engine các pha chính (`docs/snapshots/H7-01/`):**
  1. `01-ke-duong-xx.svg` – Bước 04: Kẻ tia đối `Ox'` tạo đường thẳng `xx'`.
  2. `02-do-50-do.svg` – Bước 08: Đặt tâm thước đo góc tại `O`, đánh dấu vạch `50°`.
  3. `03-ke-duong-yy.svg` – Bước 12: Kẻ tia đối `Oy'` tạo đường thẳng `yy'` cắt `xx'` tại `O`.
  4. `04-kiem-tra-goc-doi-dinh.svg` – Bước 17: Xoay thước đo góc `180°` quanh `O` để đo kiểm chứng `∠x'Oy' = 50°`.
  5. `05-hoan-chinh.svg` – Bước 19: Kết luận hai góc đối đỉnh `∠xOy = ∠x'Oy' = 50°` kèm ký hiệu hai góc bằng nhau.
- **Kiểm thử tự động (`npm.cmd run verify`):** **96/96** bài kiểm thử đạt (`0` lỗi), `43` tệp nguồn hợp lệ, build `dist/` thành công.
- **Bảo toàn:** Toàn bộ `33/33` bài lớp 6, `H7-21` (**Đã nghiệm thu**), `H7-03`, `H8-13`, `H9-28` và `classic.html` đều đạt kiểm thử hồi quy; không dựng thêm bài lớp 7 khác (`H7-02`, `H7-04`.. giữ nguyên trạng thái chưa có mô phỏng).
