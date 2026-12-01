# Phân công nhóm 3 sinh viên

## 1. Phân công theo vai trò sản phẩm

| Sinh viên | Màn hình phụ trách | Trách nhiệm chéo | Số màn |
|---|---|---|---|
| **SV1** | Khách (3) + Sinh viên (5) | Giao diện dùng chung, responsive, chất lượng đồ thị trên màn nhỏ | 8 |
| **SV2** | Giảng viên (5) | JavaScript / dữ liệu / mock API, review PR của SV1 và SV3 | 5 |
| **SV3** | Quản trị viên (3) + 7 màn dùng chung | Tích hợp bố cục, điều hướng, dashboard, phát hành, design system | 10 |

Danh sách tệp chi tiết ở `docs/screen-list.md`.

## 2. Trách nhiệm chéo bắt buộc (theo đề)

| Mảng | Người chịu trách nhiệm chính | Người cùng làm | Sản phẩm bàn giao |
|---|---|---|---|
| Hệ thống thiết kế / điều hướng / tiếp cận | SV3 | SV1 | `css/style.css`, `js/main.js`, kiểm a11y 16 màn |
| JavaScript / dữ liệu / tương tác | SV2 | SV3 | `js/api.js`, `js/modules/econ-math.js`, `db.json` |
| Responsive / tích hợp / phát hành / đảm bảo chất lượng | SV1 | SV3 | Bảng kiểm responsive, merge `dev` → `main` |

Mỗi người vẫn phải tự làm đủ HTML + CSS + JS + Git + video OBS cho màn của mình. Trách nhiệm chéo là **thêm**, không phải thay thế.

## 3. Cặp review PR

| PR của | Review bởi | Bắt buộc kiểm gì |
|---|---|---|
| SV1 | SV2 | Dữ liệu lấy qua `api.js`; công thức kinh tế đúng; trạng thái lỗi |
| SV2 | SV3 | Form validation; CSS dùng token, không hardcode màu; responsive |
| SV3 | SV1 | Điều hướng nhất quán; không phá layout ở màn 360px; a11y |
| Sửa `css/style.css`, `js/main.js`, `js/api.js`, `db.json` | Cả 2 bạn còn lại | Chỉ SV3 merge sau khi cả 2 đồng ý |

Người viết PR không tự merge PR của mình.

## 4. Quy ước Git

Nhánh:
```
main        # nộp bài, chỉ merge từ dev
dev         # nhánh tích hợp
feature/<mã-task>-<mô-tả>   # ví dụ: feature/TASK-11-teacher-sim-build
fix/<mã-task>-<mô-tả>
docs/<nội-dung>
```

Commit (Conventional Commits, tiếng Anh, không dấu):
```
feat(teacher): add concept CRUD with soft delete
fix(student-graph): correct equilibrium label position
style(dashboard): align KPI cards on tablet
refactor(api): extract resource factory
docs(screen-list): tick completed screens week 2
```

Không chấp nhận: `update`, `done`, `final`, `fix code`, `abc`. Mỗi commit một ý, không commit 20 file cùng lúc.

Luồng:
```
task trên Trello → tạo nhánh từ dev → code → commit nhỏ → push → mở PR vào dev
→ bạn cùng nhóm review → sửa theo comment → merge (squash) → xoá nhánh
→ Chủ nhật: merge dev → main
```

## 5. Quy ước video OBS

Tên tệp: `<MãSV>-<số thứ tự>-<tên-tệp>.mp4`

```
SV1-01-student-graph.mp4
SV2-01-teacher-concept-manage.mp4
SV3-01-admin-user-management.mp4
```

Nội dung bắt buộc trong mỗi video (theo đề):
1. Mở camera + giọng nói của người làm.
2. Mở mockup Figma/Canva, nói vì sao thiết kế như vậy.
3. Mở đúng tệp HTML/CSS/JS của màn hình.
4. Giải thích layout, logic nghiệp vụ, ý nghĩa từng phần UI.
5. Sửa một thay đổi nhỏ tại chỗ rồi chạy lại chứng minh.
6. Commit thay đổi, nói rõ task / nhánh / commit.
7. Làm lại một thao tác bị yêu cầu (chứng minh "hiểu và làm lại được").

Thời lượng hợp lý: 4–7 phút mỗi màn. Tổng 21 video nếu làm cả màn dùng chung; tối thiểu 16 video cho 16 màn bắt buộc.

## 6. Mã task Trello

| Mã | Nội dung | Người |
|---|---|---|
| TASK-01 | Mockup 16 màn hình | Cả nhóm |
| TASK-02 | HTML vai trò Khách | SV1 |
| TASK-03 | CSS responsive + token | SV1, SV3 |
| TASK-04 | JS đồ thị & mô phỏng | SV1 |
| TASK-05 | Mock API + `db.json` | SV2 |
| TASK-06 | (tùy chọn) AI mock | Người rảnh |
| TASK-07 | Kiểm thử đa trình duyệt | SV3 |
| TASK-08 | OBS + README | Cả nhóm |

Mỗi task trên Trello phải có: mã, tệp/giao diện, người phụ trách, deadline, nhánh, link PR/commit, link video OBS.

## 7. Lịch họp

| Thời điểm | Nội dung | Thời lượng |
|---|---|---|
| Thứ 2, 20:00 | Chốt task tuần, tạo nhánh | 30 phút |
| Thứ 5, 21:00 | Review chéo, chạy thử máy nhau | 45 phút |
| Chủ nhật, 20:00 | Merge `dev` → `main`, ghi nhận video | 30 phút |

Vắng họp phải comment trước vào task trên Trello.
