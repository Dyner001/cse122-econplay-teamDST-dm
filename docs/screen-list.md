# Bảng kiểm kê màn hình - EconPlay

Cập nhật lần cuối: 01/12/2026 · Người cập nhật: cả nhóm

**Chú giải cột tiến độ**

| Ký hiệu | Ý nghĩa |
|---|---|
| M | Bản mô phỏng Figma/Canva |
| H | HTML ngữ nghĩa |
| C | CSS + responsive |
| J | Tương tác JavaScript |
| D | Dữ liệu mock API |
| O | Video OBS giảng giải |
| P | PR đã review + merge `dev` |
| ☐ / ✓ | Chưa xong / Đã xong |

Tiến độ chỉ đạt khi **đủ 7 cột**: một màn hình có code nhưng thiếu video OBS vẫn tính là chưa hoàn thành.

---

## 1. Khách (3 màn hình)

| # | Tệp | Giao diện | CRUD | Người | M | H | C | J | D | O | P | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `index.html` | Trang chủ Khách | R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Giới thiệu khóa, chủ đề nổi bật, CTA đăng ký |
| 2 | `visitor-preview.html` | Preview bài học mẫu | R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Xem thử đồ thị mẫu công khai, không cần đăng nhập |
| 3 | `register.html` | Đăng ký | C | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Chọn vai trò sinh viên/giảng viên, validate email, lớp |

## 2. Sinh viên (5 màn hình)

| # | Tệp | Giao diện | CRUD | Người | M | H | C | J | D | O | P | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 4 | `student-dashboard.html` | Dashboard | R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Chủ đề đã học, điểm bài tập, tiến độ từng chủ đề |
| 5 | `student-graph.html` | Đồ thị cung - cầu | R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | **Cách truyền đạt 1**: Canvas, trượt cung/cầu, P*/Q* động |
| 6 | `student-market-sim.html` | Mô phỏng thị trường | C/R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | **Cách truyền đạt 2**: thuế, trợ cấp, giá trần/sàn, mất không |
| 7 | `student-exercise.html` | Làm bài tập | C/R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | **Cách truyền đạt 3**: nhập đáp số, chấm ngay, lời giải từng bước |
| 8 | `student-submission.html` | Kết quả & phản hồi | R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Điểm, lời giải, nhận xét GV, điểm theo từng tiêu chí |

## 3. Giảng viên (5 màn hình)

| # | Tệp | Giao diện | CRUD | Người | M | H | C | J | D | O | P | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 9 | `teacher-dashboard.html` | Dashboard GV | R | SV2 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Sĩ số, điểm trung bình, bài chờ chấm, hoạt động gần đây |
| 10 | `teacher-concept-manage.html` | Quản lý khái niệm | C/R/U/D | SV2 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Chủ đề, khái niệm, công thức, ví dụ; lưu trữ thay vì xoá |
| 11 | `teacher-sim-build.html` | Dựng đồ thị / mô phỏng | C/R/U/D | SV2 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Nhập a, b, c, d → xem trước đồ thị; cấu hình chính sách |
| 12 | `teacher-exercise-build.html` | Tạo bài tập / đề | C/R/U/D | SV2 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Nhiều trường đáp án + dung sai, lời giải từng bước, gộp đề |
| 13 | `teacher-grading.html` | Chấm bài | R/U | SV2 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | **Cách truyền đạt 4**: chấm theo 3 tiêu chí + nhận xét |

## 4. Quản trị viên (3 màn hình)

| # | Tệp | Giao diện | CRUD | Người | M | H | C | J | D | O | P | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 14 | `admin-dashboard.html` | Dashboard Admin | R | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Người dùng, nội dung, hoạt động hệ thống |
| 15 | `admin-user-management.html` | Quản lý tài khoản | C/R/U/D | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Tạo, gán vai trò, đổi lớp, vô hiệu hoá thay vì xoá |
| 16 | `admin-config.html` | Cấu hình | C/R/U | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Quản lý chủ đề, tham số hệ thống (năm học, thang điểm) |

## 5. Màn hình dùng chung (7 màn + 2 mở rộng tùy chọn)

| # | Tệp | Giao diện | CRUD | Người | M | H | C | J | D | O | P | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 17 | `login.html` | Đăng nhập | R | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Chọn vai trò để vào đúng khu vực; hiển thị lỗi sai mật khẩu |
| 18 | `forgot-password.html` | Quên mật khẩu | C | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Gửi yêu cầu, trạng thái "đã gửi" + đếm ngược gửi lại |
| 19 | `profile.html` | Hồ sơ | R/U | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Thông tin cá nhân theo vai trò, đổi ảnh đại diện mô phỏng |
| 20 | `settings.html` | Cài đặt | R/U | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Sáng/tối, ngôn ngữ, thông báo, lưu vào LocalStorage |
| 21 | `notifications.html` | Thông báo | R/U | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Danh sách, đánh dấu đã đọc, lọc chưa đọc |
| 22 | `403.html` | Không có quyền | R | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Vai trò không được vào trang; có nút quay về dashboard |
| 23 | `404.html` | Không tìm thấy | R | SV3 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Có ô tìm kiếm về trang chủ |
| 24 | `student-submission.html` (in) | Bản in kết quả | R | SV1 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Tùy chọn: `@media print` cho trang kết quả |
| 25 | `teacher-grading.html` (modal) | Hộp thoại chấm nhanh | U | SV2 | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | Tùy chọn: chấm trong modal, không rời danh sách |

> #24 và #25 là mở rộng tùy chọn. Nếu thiếu thời gian thì cắt, không ảnh hưởng 16 màn bắt buộc.

---

## 6. Ma trận bao phủ trạng thái

Bắt buộc theo đề: đang tải, rỗng, thành công, lỗi, vô hiệu hoá, đang chờ, bị từ chối, hoàn thành, đã huỷ/lưu trữ.

| Màn hình | Đang tải | Rỗng | Lỗi API | Vô hiệu hoá | Đang chờ | Bị từ chối | Hoàn thành | Lưu trữ |
|---|---|---|---|---|---|---|---|---|
| `student-dashboard` | ✓ | ✓ | ✓ | — | — | — | ✓ | — |
| `student-graph` | ✓ | — | ✓ | ✓ | — | — | — | — |
| `student-market-sim` | ✓ | ✓ | ✓ | ✓ | — | — | ✓ | ✓ |
| `student-exercise` | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ | — |
| `student-submission` | ✓ | ✓ | ✓ | — | ✓ | ✓ | ✓ | — |
| `teacher-dashboard` | ✓ | ✓ | ✓ | — | ✓ | — | — | — |
| `teacher-concept-manage` | ✓ | ✓ | ✓ | ✓ | — | — | — | ✓ |
| `teacher-sim-build` | — | ✓ | ✓ | — | — | — | ✓ | ✓ |
| `teacher-exercise-build` | — | ✓ | ✓ | — | ✓ | — | — | ✓ |
| `teacher-grading` | ✓ | ✓ | ✓ | — | ✓ | ✓ | ✓ | — |
| `admin-dashboard` | ✓ | ✓ | ✓ | ✓ | — | — | — | — |
| `admin-user-management` | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | ✓ |
| `admin-config` | ✓ | — | ✓ | — | — | — | — | — |

`✓` = có xử lý thật trên giao diện, `—` = không áp dụng. Khi làm xong màn nào thì tick vào đây, đây là bằng chứng cho mục "bao phủ trạng thái bắt buộc" của đề.

---

## 7. Định nghĩa hoàn thành (áp cho từng màn hình)

- [ ] Bản mô phỏng Figma/Canva có link trong `design/`
- [ ] HTML ngữ nghĩa: `header`, `nav`, `main`, `section`, `table` + `caption`, `label` gắn `for`
- [ ] CSS hoàn chỉnh, responsive ở 360 / 768 / 1024 / 1440
- [ ] Tương tác JavaScript có ý nghĩa (không nút chết)
- [ ] Kiểm tra hợp lệ biểu mẫu bằng `validateForm()` và `data-rule`
- [ ] Dữ liệu lấy qua `js/api.js`, không hardcode trong HTML
- [ ] Trạng thái rỗng + đang tải + lỗi dùng `setState()`
- [ ] Tiếp cận cơ bản: `skip-link`, focus thấy được, `aria-current`, contrast đạt
- [ ] PR đã review và merge vào `dev`
- [ ] Video OBS giảng giải + chứng minh làm lại được
- [ ] Dòng tương ứng trong file này đã tick đủ M H C J D O P
