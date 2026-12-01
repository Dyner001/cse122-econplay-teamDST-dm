# Kế hoạch thực hiện BTL CSE122 - EconPlay (6 tuần)

> Đề tài: **EconPlay** - Hệ thống hỗ trợ giảng dạy và học tập Kinh tế vi mô/vĩ mô
> Nhóm: 3 sinh viên · Sản phẩm: frontend nhiều vai trò, CRUD, responsive, mock API
> Khung thời gian: **01/12/2026 → 11/01/2027** (6 tuần, có 2 ngày đệm cuối)

---

## 1. Đọc thang điểm trước khi chia việc

| Trọng số | Hạng mục | Hệ quả cho kế hoạch |
|---|---|---|
| 30% | Độ đầy đủ nghiệp vụ + chất lượng frontend | Không được bỏ màn hình nào trong bảng kiểm kê; mỗi màn hình phải CRUD/trạng thái có nghĩa |
| 25% | Cách truyền đạt kiến thức trực quan (mục 11 của đề) | 3 module đồ thị, mô phỏng, bài giải từng bước phải xong **trước** tuần 5 |
| **30%** | Video OBS giảng giải + khả năng làm lại khi bảo vệ | **Quay ngay khi màn hình xong**, không dồn về cuối |
| 15% | Git/GitHub + Trello + AI usage disclosure | Có từ tuần 1, cập nhật hằng tuần |

**Kết luận chiến lược:** 30% nằm ở video OBS → mỗi tuần phải "đóng" ít nhất 2 màn hình kèm video. Không nhận điểm nào cho việc code xong mà không giảng giải được.

---

## 2. Mốc tiến độ (milestone)

| Mốc | Hạn | Kết quả phải có | Điều kiện qua mốc |
|---|---|---|---|
| **M0** Khung dự án | 03/12 | Repo + `docs/` + `db.json` + `css/` + `js/` dùng chung | `npm run mock` chạy được, 3 người clone về mở được shell |
| **M1** Chốt thiết kế | 07/12 | Figma 16 màn hình + 7 màn hình dùng chung, bảng kiểm kê có người phụ trách | Mỗi màn hình có wireframe desktop + bản mobile + 3 trạng thái |
| **M2** Luồng dọc đầu tiên | 14/12 | Mỗi người 1 luồng end-to-end chạy thật: Figma → HTML → CSS → JS → dữ liệu → PR | 3 PR đã merge `dev`, 3 video OBS đầu tiên |
| **M3** Nghiệp vụ CRUD | 21/12 | Toàn bộ 5 màn giảng viên + 3 màn sinh viên học tập + 3 màn admin | CRUD ghi được xuống `db.json`, trạng thái rỗng/lỗi có thật |
| **M4** Truyền đạt kiến thức | 28/12 | Đồ thị cung-cầu tương tác, mô phỏng thị trường, bài giải từng bước, chấm theo tiêu chí | 3 cách truyền đạt chạy mượt, số liệu đúng công thức |
| **M5** Chất lượng | 04/01 | Responsive 3 breakpoint, a11y cơ bản, kiểm thử đa trình duyệt, dark mode | Checklist "Định nghĩa hoàn thành" đạt 100% cho 16 màn |
| **M6** Nộp & bảo vệ | 11/01 | Đủ video OBS, README, `ai-usage-report.md`, tổng duyệt bảo vệ | Chạy thử bị hỏi ngẫu nhiên và làm lại được tại chỗ |

---

## 3. Kế hoạch theo tuần

### Tuần 1 (01/12 – 07/12) - Dựng nền, chốt thiết kế
**Mục tiêu:** không viết code nghiệp vụ; có thiết kế và hạ tầng dùng chung.

| Việc | Người | Ghi chú |
|---|---|---|
| Khởi tạo repo `cse122-econplay-teamXX`, nhánh `main`/`dev`, mời GV vào repo | SV3 | Commit đầu: scaffold hiện có |
| Trello 5 cột + toàn bộ task TASK-01 → TASK-08 (mỗi màn hình 1 task) | SV3 | Mỗi task phải có: mã, tệp, người, deadline, nhánh |
| `db.json` 9 entity × 5–8 bản ghi (đã có bản mẫu) | SV2 | Kiểm tra số liệu kinh tế khớp bài tập |
| Figma: sơ đồ trang, luồng người dùng, design token màu/typo | SV3 | Bám `css/style.css` để Figma và code khớp nhau |
| Wireframe 16 màn: mỗi người 5–6 màn | Cả nhóm | Bắt buộc có bản mobile cho 4 màn phức tạp nhất |
| Viết `docs/project-proposal.md`, `docs/screen-list.md` | SV1 | Lấy số liệu từ đề bài, không tự bịa thêm vai trò |

**Chốt tuần 1:** họp 45 phút duyệt 16 wireframe, chốt ai làm màn nào, sau đó **không đổi phạm vi**.

---

### Tuần 2 (08/12 – 14/12) - Shell + luồng dọc đầu tiên
**Mục tiêu:** mỗi người chứng minh được trọn vẹn 1 luồng: mockup → code → dữ liệu → PR → video.

| Người | Luồng dọc chọn làm trước | Tệp |
|---|---|---|
| SV1 | Khách: trang chủ → preview bài học mẫu | `index.html`, `visitor-preview.html` |
| SV2 | Giảng viên: quản lý khái niệm (CRUD đầu tiên) | `teacher-concept-manage.html` |
| SV3 | Admin: quản lý tài khoản | `admin-user-management.html` |

Việc chung:
- Chốt app shell: `data-shell="sidebar"` + `data-shell="topbar"` (đã có trong `js/main.js`).
- Chuẩn hoá 3 trạng thái mẫu: loading / rỗng / lỗi bằng `setState()`.
- Tạo form mẫu dùng `validateForm()` để cả nhóm copy cách làm.

**Chốt tuần 2:** 3 PR merge `dev`; 3 video OBS đầu tiên (đặt tên đúng quy ước); demo 5 phút trong buổi họp.

---

### Tuần 3 (15/12 – 21/12) - CRUD nghiệp vụ
**Mục tiêu:** phủ hết màn hình bắt buộc, mọi nút bấm có tác dụng thật.

| Người | Màn hình |
|---|---|
| SV1 | `student-dashboard.html`, `student-graph.html` (vẽ Canvas trước, chưa cần mô phỏng sâu), `student-submission.html` |
| SV2 | `teacher-dashboard.html`, `teacher-sim-build.html`, `teacher-exercise-build.html`, `teacher-grading.html` |
| SV3 | `admin-dashboard.html`, `admin-config.html`, `login.html`, `forgot-password.html`, `403.html`, `404.html` |

Quy ước tránh xung đột:
- `css/style.css`, `js/main.js`, `js/api.js`, `db.json`: **chỉ SV3 merge** sau khi review.
- Mỗi người thêm CSS riêng cho trang vào `css/pages/<trang>.css` nếu cần.
- Mỗi người thêm JS riêng vào `js/pages/<trang>.js`, import từ `api.js` và `main.js`.

**Chốt tuần 3:** CRUD tạo/sửa/xoá ghi được vào `db.json` (mở file kiểm tra), không còn nút "giả".

---

### Tuần 4 (22/12 – 28/12) - Ba cách truyền đạt kiến thức
Đây là 25% điểm, ưu tiên cao nhất về chất lượng.

| Module | Người chính | Người review | Yêu cầu kỹ thuật |
|---|---|---|---|
| Đồ thị cung-cầu tương tác (`student-graph.html`) | SV1 | SV2 | Canvas + slider dịch chuyển, P*/Q* cập nhật động, có nhãn trục, đơn vị, chú giải |
| Mô phỏng thị trường (`student-market-sim.html`) | SV1 | SV2 | Thuế/trợ cấp/giá trần/giá sàn → thiếu hụt, dư thừa, mất không; nêu rõ ai chịu thuế |
| Bài giải từng bước (`student-exercise.html`) | SV2 | SV1 | Chấm ngay theo `tolerance`, sai thì mở lời giải từng bước, đếm số lần thử |
| Chấm theo tiêu chí (`teacher-grading.html`) | SV2 | SV3 | 3 tiêu chí: nhận diện đồ thị / tính toán / lập luận, tổng điểm tự động |

Điểm bắt buộc: mọi con số trên màn hình phải tính từ `js/modules/econ-math.js`, không hardcode. Điều này giúp 3 người ra cùng một kết quả và dễ giải thích khi bảo vệ.

**Chốt tuần 4:** mỗi module có 1 video OBS riêng dài 4–6 phút giải thích công thức → code → màn hình.

---

### Tuần 5 (29/12 – 04/01) - Chất lượng, trạng thái, responsive
- Rà 11 tiêu chí "Định nghĩa hoàn thành" cho từng màn hình, ghi kết quả vào `docs/screen-list.md`.
- Phủ đủ trạng thái: đang tải, rỗng, thành công, lỗi, vô hiệu hoá, đang chờ, bị từ chối, hoàn thành, lưu trữ.
- Responsive: kiểm 360px / 768px / 1024px / 1440px bằng trình duyệt nhúng và DevTools.
- Tiếp cận: `skip-link`, `aria-current`, `label` cho mọi ô nhập, focus rõ ràng, contrast ≥ 4.5:1.
- Kiểm thử: Chrome, Edge, Firefox + tắt mạng (xem banner lỗi API có hiện đúng).
- Viết `README.md` hướng dẫn chạy, `docs/ai-usage-report.md` bản nháp.

**Chốt tuần 5:** đóng băng tính năng (feature freeze). Từ đây chỉ sửa lỗi.

---

### Tuần 6 (05/01 – 11/01) - Minh chứng và bảo vệ
- Quay bù các video còn thiếu. Mỗi video: mặt + giọng, mở mockup → nói lý do thiết kế → mở HTML/CSS/JS → sửa tại chỗ 1 thay đổi nhỏ → commit → chạy lại.
- `docs/ai-usage-report.md` bản cuối: công cụ, prompt chính, phần AI sinh, phần tự sửa, cách kiểm chứng.
- Tổng duyệt: mỗi người bị 2 bạn khác yêu cầu thay đổi ngẫu nhiên 5–10 phút (thêm filter, đổi bảng thành card, thêm field + validation, xử lý API rỗng).
- 09/01: merge `dev` → `main`, tag `v1.0`.
- 10–11/01: đệm, nộp bài.

---

## 4. Qoder được dùng ở đâu trong từng giai đoạn

Nguyên tắc: **Qoder là công cụ tăng tốc phần lặp lại và phần khó hình dung, không phải người làm bài.** Mọi đoạn code phải giải thích được trong video.

| Giai đoạn | Việc giao cho Qoder | Cách làm đúng |
|---|---|---|
| M0 Khung | Sinh `db.json` 9 entity, dựng design token, viết `api.js`, `main.js` | Đã thực hiện: dùng làm nền chung, cả nhóm đọc hiểu trước khi dùng |
| M1 Thiết kế | Liệt kê trạng thái cho từng màn, gợi ý bố cục dashboard, vẽ sơ đồ luồng | Dùng chế độ lập kế hoạch và Canvas để ra sơ đồ; chốt bằng tay trên Figma |
| M2 Luồng dọc | Sinh khung HTML ngữ nghĩa + bảng CRUD theo mẫu của repo | Yêu cầu Qoder **giải thích từng khối** sau khi sinh; tự gõ lại phần JS xử lý sự kiện |
| M3 CRUD | Sinh form + validation + gọi `api.<entity>.create/patch/remove` | Chỉ nhận code dùng đúng `js/api.js`, không cho phép tự tạo fetch mới |
| M4 Đồ thị/mô phỏng | Vẽ Canvas: trục, đường cung/cầu, điểm cân bằng, vùng mất không | Bắt Qoder giải thích hệ toạ độ và công thức trước; tự kiểm bằng số liệu trong `db.json` |
| M5 Chất lượng | Rà a11y, sinh media query, tìm chỗ thiếu trạng thái rỗng | Dùng chế độ tìm kiếm trong codebase để rà toàn bộ 16 tệp |
| M6 Bảo vệ | Đặt câu hỏi phản biện: "vì sao dùng grid ở đây", "nếu xoá biến này thì sao" | Tự trả lời bằng lời của mình; không đọc nguyên văn |

Chi tiết prompt và quy trình: `docs/qoder-playbook.md`.

**Ba điều cấm:**
1. Không nhận code mình không giải thích được (mất 30% điểm OBS).
2. Không để Qoder sửa `css/style.css`, `js/main.js`, `js/api.js`, `db.json` mà không review — đây là tài sản chung.
3. Không giấu việc dùng AI; khai báo trong `docs/ai-usage-report.md`.

---

## 5. Nhịp làm việc hằng tuần

| Thời điểm | Hoạt động | Đầu ra |
|---|---|---|
| Thứ 2, 20:00 | Planning 30 phút: chọn task tuần, gán người, tạo nhánh | Bảng Trello cập nhật |
| Thứ 4 | PR nhỏ, mỗi PR ≤ 1 màn hình; nhờ 1 bạn review | Comment review trong PR |
| Thứ 5 | Review chéo: chạy thử máy người khác, bấm hết các nút | Danh sách lỗi trong Trello |
| Chủ nhật | Merge `dev` → `main`, quay video OBS cho màn đã xong | Video + commit ghi trong task |

---

## 6. Rủi ro và cách chặn

| Rủi ro | Dấu hiệu | Cách chặn |
|---|---|---|
| Video OBS dồn tuần cuối | Tuần 4 chưa có video nào | Quy tắc: màn hình chưa có video thì **không** được tính là xong |
| Canvas đồ thị sa lầy | 2 ngày chưa ra điểm cân bằng | Dùng `js/modules/econ-math.js`; chỉ lo phần vẽ; nhờ SV2 review công thức |
| Xung đột file dùng chung | PR sửa `style.css` bị conflict | Chỉ SV3 merge file dùng chung; người khác tạo `css/pages/*.css` |
| `json-server` không chạy khi chấm | Trang trắng, không có dữ liệu | Banner offline đã có; README ghi rõ 2 lệnh; chuẩn bị phương án dự phòng dữ liệu tĩnh |
| AI làm hộ, không hiểu bài | Trả lời ấp úng khi bị hỏi | Mỗi người tự gõ lại phần JS sự kiện; bắt buộc giải thích trong OBS |
| Thiếu thời gian tuần 6 | Còn 3 màn chưa xong | Cắt phần AI tùy chọn (mục 12) trước, không cắt 3 cách truyền đạt kiến thức |

---

## 7. Checklist riêng cho SV2 (vai trò Giảng viên)

Thứ tự làm đề xuất, mỗi bước là 1 nhánh + 1 PR:

1. `feature/teacher-concept-manage` - CRUD khái niệm (chủ đề, công thức, ví dụ), bảng + form + xoá mềm.
2. `feature/teacher-dashboard` - KPI lớp: sĩ số, điểm trung bình, bài chờ chấm; bảng sinh viên + lọc theo lớp.
3. `feature/teacher-exercise-build` - tạo bài tập nhiều trường đáp án, gắn chủ đề, xem trước lời giải từng bước.
4. `feature/teacher-sim-build` - cấu hình tham số a, b, c, d; xem trước đồ thị ngay khi nhập; lưu mô phỏng.
5. `feature/teacher-grading` - danh sách bài chờ chấm, chấm theo 3 tiêu chí, ghi nhận xét, trả bài.
6. `feature/teacher-shared-docs` - cập nhật `docs/screen-list.md` + `ai-usage-report.md` cho 5 màn của mình.

Trách nhiệm chéo của SV2 theo đề: **JavaScript / dữ liệu / mock API** và **review PR**. Nghĩa là ngoài 5 màn của mình, SV2 là người review PR của SV1 và SV3 trước khi merge `dev`.
