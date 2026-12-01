# AGENTS.md - quy ước làm việc trong repo EconPlay

Tài liệu này dành cho cả người và AI agent. Mọi mã sinh ra phải tuân thủ các quy ước dưới đây. Đọc hết trước khi sửa bất kỳ tệp nào.

## 1. Bối cảnh

EconPlay là sản phẩm bài tập lớn môn CSE122: **frontend nhiều trang, 4 vai trò** (khách, sinh viên, giảng viên, quản trị viên), dữ liệu qua mock API JSON Server. Mục tiêu học thuật: chứng minh hiểu HTML ngữ nghĩa, CSS responsive, JavaScript DOM, dữ liệu JSON, Git theo nhánh/PR.

## 2. Ràng buộc kỹ thuật (không thương lượng)

- **Không** thêm framework/thư viện CSS hay JS (React, Vue, Tailwind, Bootstrap, jQuery, Chart.js, Lodash).
- **Không** thêm backend, không gọi API bên ngoài, không cài thêm dependency ngoài `json-server`, `serve`.
- JavaScript dùng **ES module** (`<script type="module">`), không dùng biến toàn cục ngầm.
- CSS thuần với biến CSS. Mọi màu, khoảng cách, bo góc lấy từ token trong `css/style.css`.
- Trang phải chạy được qua HTTP tĩnh (`npm run serve`), không dựa vào `file://`.
- Ngôn ngữ giao diện: tiếng Việt. Thuộc tính mã, tên biến, commit: tiếng Anh không dấu.

## 3. Cấu trúc thư mục

```
<gốc repo>
├── *.html                  # 16 màn hình bắt buộc + 7 màn dùng chung, tên tệp đúng như đề
├── css/
│   ├── style.css           # token + component dùng chung  (CHỈ SV3 merge)
│   ├── responsive.css      # media query dùng chung        (CHỈ SV3 merge)
│   └── pages/<tên-trang>.css   # CSS riêng của từng trang (ai làm trang đó tự tạo)
├── js/
│   ├── api.js              # lớp truy cập dữ liệu          (CHỈ SV3 merge)
│   ├── main.js             # app shell, theme, toast, form  (CHỈ SV3 merge)
│   ├── modules/econ-math.js# công thức kinh tế dùng chung   (CHỈ SV3 merge)
│   └── pages/<tên-trang>.js# logic riêng của từng trang
├── db.json                 # mock API, nguồn dữ liệu duy nhất
├── docs/                   # kế hoạch, bảng kiểm kê, phân công, AI disclosure
├── design/                 # link Figma, ảnh mockup
└── assets/images, assets/icons
```

## 4. Mẫu trang chuẩn (bắt buộc)

Mọi tệp HTML mới phải theo đúng khung này. `data-role` quyết định menu, `data-page` quyết định mục đang chọn.

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Quản lý khái niệm · EconPlay</title>
  <link rel="stylesheet" href="css/style.css" />
  <link rel="stylesheet" href="css/responsive.css" />
  <link rel="stylesheet" href="css/pages/teacher-concept-manage.css" />
</head>
<body data-role="teacher" data-page="teacher-concept-manage">
  <a class="skip-link" href="#main-content">Bỏ qua điều hướng</a>

  <div class="app-shell">
    <aside class="sidebar" data-shell="sidebar"></aside>

    <main class="main" id="main-content">
      <header class="topbar" data-shell="topbar"></header>

      <div class="page">
        <div class="page-header">
          <div class="page-header__text">
            <h1>Quản lý khái niệm</h1>
            <p class="lead">Mô tả ngắn mục đích màn hình.</p>
          </div>
          <div class="page-header__actions">
            <button class="btn" type="button" data-action="create">Thêm khái niệm</button>
          </div>
        </div>

        <section class="card card--flush" aria-labelledby="concept-list-title">
          <h2 class="visually-hidden" id="concept-list-title">Danh sách khái niệm</h2>
          <div class="toolbar">
            <div class="toolbar__search">
              <label class="visually-hidden" for="concept-search">Tìm khái niệm</label>
              <input id="concept-search" type="search" placeholder="Tìm theo tên hoặc công thức" />
            </div>
          </div>
          <div data-role="list"></div>
        </section>
      </div>
    </main>
  </div>

  <script type="module" src="js/pages/teacher-concept-manage.js"></script>
</body>
</html>
```

Giá trị `data-role`: `visitor` | `student` | `teacher` | `admin`.
Giá trị `data-page`: tên tệp không có `.html` (ví dụ `student-graph`).

## 5. Mẫu logic trang (`js/pages/<trang>.js`)

```js
import { api, ApiError } from '../api.js';
import { setState, stateFromError, toast, formatDate, escapeHtml, validateForm } from '../main.js';

const listEl = document.querySelector('[data-role="list"]');

async function load() {
  setState(listEl, 'loading');
  try {
    const items = await api.concepts.list({ sort: 'order', order: 'asc' });
    if (!items.length) {
      setState(listEl, 'empty', { title: 'Chưa có khái niệm', action: '<button class="btn btn--sm" data-action="create">Thêm khái niệm đầu tiên</button>' });
      return;
    }
    setState(listEl, 'ready');
    listEl.innerHTML = renderItems(items);
  } catch (error) {
    setState(listEl, 'error', { ...stateFromError(error), onRetry: load });
  }
}

load();
```

Quy tắc:
- Không gọi `fetch` trực tiếp; chỉ dùng `api.<entity>`.
- Không viết lại nav, theme, toast; đã có trong `main.js` và tự chạy.
- Mọi chỗ hiển thị dữ liệu người dùng nhập phải qua `escapeHtml()`.
- Xử lý đủ 3 nhánh: thành công, rỗng, lỗi.

## 6. Dữ liệu (db.json) - tóm tắt trường chính

| Entity | Trường quan trọng | Ghi chú |
|---|---|---|
| `users` | id, name, email, role, class, status, avgScore | role: student/teacher/admin; status: active/pending/disabled |
| `topics` | id, name, type, description, order, status | type: micro/macro; status: draft/published/archived |
| `concepts` | id, topicId, name, formula, example, explanation, status | |
| `graphs` | id, conceptId, topicId, name, type, unit, params{a,b,c,d} | Qd = a + b·P, Qs = c + d·P |
| `simulations` | id, graphId, name, policy, value, unit, note | policy: tax/subsidy/priceCeiling/priceFloor |
| `exercises` | id, topicId, title, question, answerText, answerFields[], steps[], points | answerFields có value + tolerance để chấm số |
| `examSets` | id, title, topicIds[], exerciseIds[], durationMin, status | |
| `submissions` | id, exerciseId, studentId, answers{}, score, status, criteria[], feedback | status: pending/graded/returned |
| `progressLogs` | id, studentId, action, refType, refId, durationSec | action: view_graph/run_simulation/submit_exercise |

Số liệu kinh tế phải nhất quán: với `a=100, b=-2, c=-20, d=3` thì P*=24, Q*=52; thuế 5 → P=27, Q=46; trợ cấp 5 → P=21, Q=58; giá trần 18 → thiếu hụt 30.

## 7. Công thức dùng chung

Tất cả phép tính kinh tế lấy từ `js/modules/econ-math.js`: `equilibrium`, `applyPolicy`, `policyOutcome`, `priceElasticity`, `marginalCost`, `profitMaxQuantity`, `isAnswerCorrect`. **Không** hardcode lại công thức trong file trang.

## 8. Thành phần CSS có sẵn (dùng lại, không tự tạo mới)

Layout: `.app-shell`, `.sidebar`, `.main`, `.topbar`, `.page`, `.page-header`, `.grid--2/3/sidebar`, `.stack`, `.row`
Nội dung: `.card`, `.card--flush`, `.stat-grid`, `.stat`, `.table-wrap`, `.table`, `.badge--*`
Biểu mẫu: `.form-grid`, `.field`, `.field__hint`, `.field__error`, `.checkbox`, `.range-row`
Điều khiển: `.btn`, `.btn--secondary/ghost/danger/sm/block`, `.icon-btn`, `.segmented`, `.toolbar`
Trạng thái: `.state`, `.skeleton`, `.toast`, `.banner`, `.progress`, `.steps`, `.readout`, `.legend`
Đồ thị: `.chart-panel`, `.chart-canvas-holder`, màu đường `--curve-demand/supply/equilibrium/ceiling/floor`

Nếu thiếu component, báo SV3 bổ sung vào `style.css`; không viết CSS trùng lặp trong `css/pages/`.

`table` muốn chuyển thành card trên điện thoại thì bọc `.table-wrap--cards` và đặt `data-label="Tên cột"` cho mỗi `td`.

## 9. Quy ước trạng thái

| Trạng thái nghiệp vụ | Cách hiển thị |
|---|---|
| Đang tải | `setState(el, 'loading')` |
| Rỗng | `setState(el, 'empty', {title, text, action})` |
| Lỗi | `setState(el, 'error', {...stateFromError(error), onRetry})` |
| Thành công | `toast('Đã lưu', {type:'success'})` |
| Bị vô hiệu hoá | `.badge--muted` + ẩn nút thao tác, giữ nút "Kích hoạt lại" |
| Đang chờ | `.badge--warning` |
| Bị từ chối | `.badge--danger` + hiện lý do |
| Hoàn thành | `.badge--success` |
| Lưu trữ | `.badge--muted` + lọc "Đã lưu trữ" |

Xoá dữ liệu nghiệp vụ luôn là **lưu trữ / vô hiệu hoá** (`status`), không xoá cứng, trừ khi đề ghi rõ.

## 10. Quy tắc khi AI sinh code

Được:
- Sinh khung HTML ngữ nghĩa, bảng, form, modal theo mẫu ở mục 4.
- Sinh hàm render, lọc, tìm kiếm, sắp xếp, kiểm tra hợp lệ.
- Gợi ý bố cục, đặt tên, viết lời giải thích bằng tiếng Việt.

Không được:
- Tạo `fetch` mới, tạo nav mới, tạo toast mới, tạo biến màu mới ngoài token.
- Thêm dependency hoặc thư viện.
- Sửa `css/style.css`, `css/responsive.css`, `js/api.js`, `js/main.js`, `js/modules/econ-math.js`, `db.json` khi không được giao.
- Sinh code không xử lý trạng thái rỗng/lỗi.
- Viết comment mô tả lại điều code đã nói rõ.

Bắt buộc khi sinh xong: giải thích luồng dữ liệu và chỉ ra phần người học nên tự viết lại. Mọi sử dụng AI phải ghi vào `docs/ai-usage-report.md`.

## 11. Định nghĩa hoàn thành một màn hình

Đủ 11 mục trong `docs/screen-list.md` mục 7. Tóm tắt: mockup → HTML ngữ nghĩa → CSS responsive 4 breakpoint → JS có ý nghĩa → validation → dữ liệu qua `api.js` → trạng thái rỗng/tải/lỗi → a11y cơ bản → PR review → video OBS → tick bảng kiểm kê.

## 12. Git

Nhánh: `main` (nộp) ← `dev` (tích hợp) ← `feature/<TASK-ID>-<mô-tả>`.
Commit Conventional Commits: `feat(scope):`, `fix(scope):`, `style(scope):`, `refactor(scope):`, `docs(scope):`.
Cấm: `update`, `done`, `final`, `fix code`, commit gộp 20 tệp.
PR: 1 màn hình / PR, có ảnh chụp desktop + mobile, ghi rõ task và link video OBS (nếu có).

## 13. Lệnh thường dùng

```bash
npm install            # cài json-server, serve
npm run mock           # http://localhost:3000  (mock API)
npm run serve          # http://localhost:5173  (máy chủ tĩnh cho các trang)
npm run dev            # chạy song song 2 lệnh trên
npm run check          # kiểm tra cú pháp 3 file JS dùng chung
```

Khi mở trang mà không thấy dữ liệu, kiểm tra theo thứ tự: `npm run mock` đã chạy chưa → console có lỗi CORS không → `db.json` có đúng tên collection không.
