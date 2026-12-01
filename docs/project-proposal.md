# Đề xuất dự án - EconPlay

## 1. Lĩnh vực
Giáo dục đại học / Giảng dạy Kinh tế vi mô và vĩ mô.

## 2. Tóm tắt sản phẩm
**EconPlay** là hệ thống hỗ trợ giảng dạy và học tập môn Kinh tế (vi mô/vĩ mô). Giảng viên dựng học liệu trực quan (đồ thị cung - cầu, mô phỏng thị trường, bài tập tính toán, đề kiểm tra) và chấm bài theo tiêu chí. Sinh viên tiếp thu khái niệm qua đồ thị tương tác, mô phỏng chính sách và bài giải từng bước.

Sản phẩm tập trung phát triển **frontend nhiều trang, nhiều vai trò**, dữ liệu qua **mock API**.

## 3. Ngữ cảnh
Kinh tế vi mô/vĩ mô là môn nền tảng của khối ngành kinh tế nhưng sinh viên khó hình dung quan hệ cung - cầu, điểm cân bằng và tác động của chính sách khi chỉ đọc lý thuyết trên slide tĩnh. Bài tập tính toán rải rác, thiếu kênh luyện tập có phản hồi tức thì.

## 4. Phát biểu vấn đề

| Mã | Vấn đề |
|---|---|
| P1 | Sinh viên khó hình dung đồ thị cung - cầu, điểm cân bằng và sự dịch chuyển khi chỉ đọc lý thuyết |
| P2 | Khó mô phỏng tác động của chính sách (thuế, trợ cấp, giá trần) lên thị trường |
| P3 | Giảng viên tốn công ra và chấm bài tập, khó phát hiện sớm sinh viên hiểu sai khái niệm |
| P4 | Sinh viên thiếu kênh luyện tập và tự kiểm tra với phản hồi tức thì trước kỳ thi |

## 5. Mục tiêu

| Mã | Mục tiêu |
|---|---|
| O1 | Biến bài toán dạy - học Kinh tế thành sản phẩm frontend có hành trình người dùng rõ ràng |
| O2 | Thiết kế đầy đủ giao diện cho từng vai trò: Khách 3, Sinh viên 5, Giảng viên 5, Admin 3 |
| O3 | Thể hiện CRUD và trạng thái nghiệp vụ: chủ đề, khái niệm, đồ thị, mô phỏng, bài tập, nộp bài, chấm |
| O4 | Dùng JavaScript/DOM để vẽ đồ thị Canvas, mô phỏng tương tác, tìm kiếm, lọc, kiểm tra hợp lệ |
| O5 | Dựng dữ liệu qua mock API (`db.json` + JSON Server) |
| O6 | Đề xuất tối thiểu 3 ý tưởng AI mô phỏng ở frontend (tùy chọn nâng cao) |
| O7 | Làm việc nhóm bằng Trello + Git/GitHub theo nhánh và PR |

## 6. Vai trò

| Vai trò | Trách nhiệm chính | Số màn |
|---|---|---|
| Khách | Xem giới thiệu khóa học, xem bài mẫu công khai, đăng ký tài khoản | 3 |
| Sinh viên | Xem đồ thị tương tác, chạy mô phỏng thị trường, làm bài tập, xem điểm | 5 |
| Giảng viên | Dựng chủ đề, khái niệm, đồ thị, mô phỏng, bài tập; chấm và phản hồi | 5 |
| Quản trị viên | Quản lý tài khoản, chủ đề, cấu hình, báo cáo | 3 |

## 7. Hành trình người dùng tổng quát

```
Khám phá / đăng nhập
  → Thực hiện nghiệp vụ chính theo vai trò
  → Xem trạng thái / dữ liệu / phản hồi
  → (Tùy chọn) AI hồ trợ phân tích, gợi ý
  → Người dùng Chấp nhận / Sửa / Từ chối / Lưu
  → Vai trò vận hành duyệt / xử lý
  → Bảng điều khiển / báo cáo / hoàn tất
```

## 8. Cách truyền đạt kiến thức (điểm nhấn sáng tạo)

| Cách | Màn hình | Mô tả |
|---|---|---|
| 1. Đồ thị cung - cầu tương tác | `student-graph.html` | Canvas, trượt tham số dịch chuyển đường, P*/Q* cập nhật động |
| 2. Mô phỏng thị trường | `student-market-sim.html` | Thuế, trợ cấp, giá trần/sàn → thặng dư, mất không, thiếu hụt |
| 3. Bài tập có lời giải từng bước | `student-exercise.html` | Nhập đáp số, chấm ngay, sai thì mở lời giải từng bước |
| 4. Chấm theo tiêu chí phân tích | `teacher-grading.html` | Nhận diện đồ thị / tính toán / lập luận, kèm nhận xét |

## 9. Công nghệ và phạm vi

| Hạng mục | Lựa chọn |
|---|---|
| Frontend | HTML ngữ nghĩa, CSS thuần (design token), JavaScript ES module, Canvas 2D |
| Không dùng | Framework JS (React/Vue), Tailwind, backend thật |
| Mock API | `db.json` + JSON Server (`npm run mock`) |
| Đồ thị | Canvas 2D tự viết, công thức tập trung ở `js/modules/econ-math.js` |
| Lưu trữ cục bộ | LocalStorage cho theme, phiên đăng nhập demo |
| Quản lý | Git/GitHub (nhánh + PR), Trello 5 cột |
| Phạm vi | 16 màn hình bắt buộc + 7 màn dùng chung |

## 10. Ngoài phạm vi
Thanh toán, backend thật, xác thực thật, gửi email thật, LLM API trả phí. Mọi tính năng AI (nếu làm) đều là mô phỏng ở frontend và được khai báo trong `docs/ai-usage-report.md`.
