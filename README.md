# EconPlay

Hệ thống hỗ trợ giảng dạy và học tập môn **Kinh tế vi mô / vĩ mô** - bài tập lớn môn Phát triển ứng dụng web cơ bản (CSE122).

Giảng viên dựng học liệu trực quan (đồ thị cung - cầu, mô phỏng thị trường, bài tập tính toán, đề kiểm tra) và chấm bài theo tiêu chí. Sinh viên học qua đồ thị tương tác, mô phỏng chính sách và bài giải từng bước.

## Thông tin nhóm

| | Họ tên | Mã sinh viên | Vai trò sản phẩm |
|---|---|---|---|
| SV1 | | | Khách + Sinh viên |
| SV2 | Đ Đ D | 2551261014 | Giảng viên |
| SV3 | | | Quản trị viên + tích hợp |

Repo: `cse122-econplay-teamXX`

## Công nghệ

| Hạng mục | Lựa chọn |
|---|---|
| Giao diện | HTML ngữ nghĩa, CSS thuần (design token + dark mode), JavaScript ES module |
| Đồ thị | Canvas 2D tự viết, công thức tập trung ở `js/modules/econ-math.js` |
| Dữ liệu | `db.json` + JSON Server (mock API) |
| Lưu cục bộ | LocalStorage (theme, phiên đăng nhập demo) |
| Không dùng | Framework JS, CSS framework, backend |

## Chạy dự án

```bash
npm install
npm run dev      # mock API ở :3000 và máy chủ tĩnh ở :5173
```

Hoặc chạy riêng:

```bash
npm run mock     # http://localhost:3000  (dữ liệu db.json)
npm run serve    # http://localhost:5173  (mở các trang HTML tại đây, KHÔNG mở file://)
```

Mở `http://localhost:5173/index.html`. Chuyển vai trò để xem các khu vực khác bằng ô "Chế độ demo: xem vai trò" ở chân sidebar.

> Nếu chưa chạy `npm run mock`, mỗi trang sẽ hiện banner cảnh báo và các vùng dữ liệu sẽ ở trạng thái lỗi - đây là trạng thái được thiết kế, không phải bug.

## Cấu trúc

```
├── *.html                 # 16 màn hình bắt buộc + 7 màn dùng chung
├── css/style.css          # token, layout, component
├── css/responsive.css     # media query dùng chung
├── css/pages/*.css        # CSS riêng từng trang
├── js/api.js              # lớp gọi mock API
├── js/main.js             # app shell, theme, toast, trạng thái, validate form
├── js/modules/econ-math.js# công thức kinh tế dùng chung
├── js/pages/*.js          # logic riêng từng trang
├── db.json                # 9 entity, 63 bản ghi mẫu
├── docs/                  # kế hoạch, bảng kiểm kê, phân công, AI disclosure
└── design/                # link Figma, ảnh mockup
```

Chi tiết quy ước code: [AGENTS.md](AGENTS.md).

## Tài liệu

| Tệp | Nội dung |
|---|---|
| [docs/plan.md](docs/plan.md) | Kế hoạch 6 tuần, mốc tiến độ, cách dùng Qoder theo từng giai đoạn |
| [docs/screen-list.md](docs/screen-list.md) | Bảng kiểm kê 25 màn hình, ma trận trạng thái, định nghĩa hoàn thành |
| [docs/team-assignment.md](docs/team-assignment.md) | Phân công, trách nhiệm chéo, quy ước Git/PR, quy ước video OBS |
| [docs/project-proposal.md](docs/project-proposal.md) | Đề xuất dự án: vấn đề, mục tiêu, vai trò, phạm vi |
| [docs/qoder-playbook.md](docs/qoder-playbook.md) | Sáu mẫu prompt, quy trình 2 vòng, checklist kiểm chứng AI |
| [docs/ai-usage-report.md](docs/ai-usage-report.md) | Khai báo công cụ AI, phần AI sinh, phần tự sửa |

## Ba cách truyền đạt kiến thức

1. **Đồ thị cung - cầu tương tác** (`student-graph.html`) - kéo slider dịch chuyển đường, điểm cân bằng P*, Q* cập nhật ngay.
2. **Mô phỏng thị trường** (`student-market-sim.html`) - thuế, trợ cấp, giá trần/sàn → thiếu hụt, dư thừa, mất không xã hội.
3. **Bài tập có lời giải từng bước** (`student-exercise.html`) - nhập đáp số, chấm ngay theo dung sai, sai thì mở từng bước giải.

## Quy ước làm việc

- Nhánh: `main` ← `dev` ← `feature/<TASK-ID>-<mô-tả>`. Mỗi PR một màn hình.
- Commit theo Conventional Commits, tiếng Anh không dấu.
- Mỗi màn hình phải có video OBS giảng giải mới được tính là hoàn thành.
