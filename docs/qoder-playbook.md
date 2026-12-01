# Qoder Playbook - dùng AI đúng cách trong BTL

Mục tiêu: dùng Qoder để **nhanh hơn ở phần lặp lại và phần khó hình dung**, nhưng mỗi người vẫn là người hiểu và giải thích được sản phẩm. Toàn bộ nội dung dưới đây phải khớp với `docs/team-assignment.md` và `docs/ai-usage-report.md`.

---

## 1. Bản đồ năng lực Qoder → việc cụ thể trong dự án

| Năng lực | Dùng cho việc gì | Ví dụ trong EconPlay |
|---|---|---|
| Trò chuyện / chế độ Agent (sửa nhiều tệp) | Sinh khung trang, CRUD, refactor lặp lại | "Tạo `teacher-exercise-build.html` dùng app shell sẵn có" |
| Chế độ lập kế hoạch | Chốt kiến trúc trước khi code | "Lập kế hoạch tách `teacher-sim-build` thành 3 vùng: form tham số, canvas, bảng kết quả" |
| Tìm kiếm trong codebase | Rà toàn bộ 16 tệp tìm chỗ sai quy ước | "Tìm mọi chỗ gọi `fetch` trực tiếp thay vì `api.js`" |
| Khám phá nhanh (subagent) | Đọc hiểu code của bạn cùng nhóm trước khi review PR | "Tóm tắt cách `teacher-grading.html` đang tính tổng điểm" |
| Terminal tích hợp | Chạy mock API, git, kiểm tra cú pháp | `npm run mock`, `npm run check` |
| Trình duyệt tự động | Chụp màn hình, kiểm console, kiểm responsive | Mở `student-graph.html` ở 360/768/1024, chụp lại để đưa vào báo cáo |
| Tạo ảnh (ImageGen) | Ảnh hero trang chủ, ảnh minh họa khái niệm | Ảnh bìa chủ đề "cung - cầu"; **không** dùng cho icon (dùng SVG inline) |
| Skill tài liệu | Báo cáo, bảng điểm, slide bảo vệ | Xuất `docs/` thành Word, bảng điểm lớp thành Excel, slide 10 phút bảo vệ |
| Vẽ sơ đồ (Canvas) | Sơ đồ trang, luồng người dùng, kiến trúc module | Sơ đồ luồng "sinh viên chọn bài → nộp → GV chấm → nhận phản hồi" |
| `AGENTS.md` + ghi nhớ dự án | Buộc AI sinh code đúng quy ước của nhóm | Đã có `AGENTS.md` ở gốc repo; đọc trước khi nhờ AI |
| Git | Viết commit message, mô tả PR | "Viết commit conventional cho thay đổi này" |

---

## 2. Quy trình 2 vòng bắt buộc

**Vòng 1 - Nháp.** Nhờ AI sinh bản nháp. Không đọc kỹ, không commit.

**Vòng 2 - Hiểu và làm chủ.** Làm đủ 4 bước sau rồi mới commit:

1. **Giải thích lại**: yêu cầu AI giải thích từng khối (nhất là vòng lặp, toạ độ Canvas, công thức).
2. **Gõ lại phần cốt lõi**: phần JS xử lý sự kiện và công thức kinh tế bạn phải tự gõ lại bằng tay.
3. **Kiểm chứng bằng dữ liệu**: mở `db.json`, đối chiếu con số trên màn hình với số đã tính tay.
4. **Ghi vào `docs/ai-usage-report.md`**: prompt chính, phần AI sinh, phần tự sửa, cách kiểm chứng.

Nếu không làm được bước 2 hoặc 3 thì **không dùng** đoạn code đó.

---

## 3. Sáu mẫu prompt dùng trực tiếp

### Mẫu 1 - Sinh một màn hình mới theo đúng quy ước repo

```
Đọc AGENTS.md, css/style.css, js/main.js và js/api.js trong repo EconPlay trước khi làm.

Tạo tệp teacher-concept-manage.html cho vai trò giảng viên, chức năng quản lý khái niệm (C/R/U/D).

Yêu cầu cụ thể:
- Dùng đúng app shell: <body data-role="teacher" data-page="teacher-concept-manage"> và 2 vùng
  data-shell="sidebar" / data-shell="topbar". Không tự viết lại nav.
- Điều hướng, theme, toast dùng hàm có sẵn trong main.js.
- Bảng danh sách khái niệm: tên, chủ đề, công thức, trạng thái, thao tác.
- Toolbar có ô tìm kiếm (debounce) và lọc theo chủ đề, đọc dữ liệu từ db.json qua api.concepts.
- Form thêm/sửa trong modal, validate bằng data-rule và validateForm().
- Xoá dùng lưu trữ (status = archived), không xoá cứng.
- Trạng thái: loading dùng setState(el,'loading'), rỗng, lỗi API có nút thử lại.
- CSS riêng (nếu cần) đặt ở css/pages/teacher-concept-manage.css, không sửa style.css.
- JS đặt ở js/pages/teacher-concept-manage.js, dùng ES module.

Sau khi sinh xong: giải thích luồng dữ liệu từ lúc mở trang tới lúc bảng hiển thị,
và chỉ ra chỗ nào tôi nên tự viết lại để hiểu.
```

### Mẫu 2 - Vẽ đồ thị cung - cầu bằng Canvas

```
Trong repo EconPlay, tôi cần hoàn thiện js/pages/student-graph.js cho trang student-graph.html.

Ngữ cảnh: dữ liệu đồ thị đã có trong db.json (entity graphs, params {a,b,c,d}),
công thức đã có trong js/modules/econ-math.js (equilibrium, demandQuantity, supplyQuantity).
Màu đường đã có token --curve-demand, --curve-supply, --curve-equilibrium.

Yêu cầu:
- Vẽ hệ trục có nhãn "Giá (P)" và "Lượng (Q)", chia vạch tự động theo dữ liệu.
- Vẽ đường cầu Qd = a + b*P và đường cung Qs = c + d*P, chỉ vẽ phần Q >= 0.
- Đánh dấu điểm cân bằng, hiện nhãn P* và Q*.
- Hai slider: dịch chuyển cầu (đổi hệ số a) và dịch chuyển cung (đổi hệ số c).
  Khi kéo, đồ thị và nhãn cập nhật ngay, có ghi chú "cầu dịch phải 20 đơn vị".
- Hỗ trợ thiết bị có devicePixelRatio > 1 để nét trên màn retina.
- Tôn trọng prefers-reduced-motion.

Không hardcode công thức trong file này, phải import từ econ-math.js.
Sau khi sinh: giải thích cách quy đổi toạ độ kinh tế sang toạ độ canvas,
và nêu 2 lỗi thường gặp khi tự viết phần này.
```

### Mẫu 3 - Mô phỏng chính sách

```
Trong repo EconPlay, hoàn thiện student-market-sim.html + js/pages/student-market-sim.js.

Luồng nghiệp vụ: chọn chính sách (thuế / trợ cấp / giá trần / giá sàn) → nhập giá trị
→ bấm "Chạy mô phỏng" → gọi policyOutcome() trong econ-math.js → hiện: giá người mua,
giá người bán, lượng giao dịch, thiếu hụt/dư thừa, mất không xã hội, kèm giải thích bằng lời.
Lưu kết quả vào entity simulations qua api.simulations.create.

Ràng buộc:
- Giá trị thuế/trợ cấp 0–20, giá trần/sàn 0–60, validate bằng data-rule.
- Nếu giá trần cao hơn giá cân bằng: hiện rõ "chính sách không có hiệu lực".
- Có trạng thái đang xử lý, thành công, lỗi API.
- Giải thích mất không xã hội bằng câu ngắn, không dùng thuật ngữ chưa giới thiệu.

Sau khi sinh: kiểm tra với a=100,b=-2,c=-20,d=3 và thuế 5, kết quả phải là P=27, Q=46.
Nếu lệch, chỉ ra lỗi ở đâu.
```

### Mẫu 4 - Tạo `db.json` mở rộng

```
Tạo thêm 4 bản ghi cho entity exercises trong db.json hiện tại (đang có 8 bản ghi id 1..8),
chủ đề 4 "Thị trường độc quyền", giữ đúng schema đang dùng:
id, topicId, conceptId, title, type, difficulty, points, question, answerText,
answerFields[{key,label,value,unit,tolerance}], steps[], status, createdBy, createdAt, updatedAt.

Yêu cầu nội dung: số liệu phải tự nhất quán (đáp án đúng với đề bài), lời giải từng bước
bằng tiếng Việt, 4–6 bước. createdAt trong khoảng 2026-11-01 đến 2026-12-01.

Xuất JSON hợp lệ, không kèm giải thích ngoài JSON.
Sau đó liệt kê từng bài và chỉ ra cách tôi kiểm tra đáp án bằng tay.
```

### Mẫu 5 - Rà soát trước khi nộp

```
Đọc toàn bộ các tệp HTML ở gốc repo EconPlay và báo cáo:
1. Tệp nào chưa có <body data-role="..." data-page="..."> hoặc thiếu vùng data-shell.
2. Tệp nào gọi fetch trực tiếp thay vì js/api.js.
3. Tệp nào hardcode màu (#...), không dùng biến CSS.
4. Tệp nào thiếu trạng thái loading/rỗng/lỗi.
5. Tệp nào có <img> thiếu alt, hoặc input thiếu label.
Xuất bảng: tệp | vấn đề | dòng | cách sửa. Không tự sửa, chỉ báo cáo.
```

### Mẫu 6 - Luyện bảo vệ

```
Đóng vai giảng viên chấm BTL môn lập trình web. Đặt cho tôi 8 câu hỏi phản biện về
student-market-sim.html và js/modules/econ-math.js trong repo này: hỏi về lựa chọn cấu trúc dữ liệu,
cách tính mất không xã hội, vì sao tách công thức ra module riêng, và cách xử lý khi API lỗi.
Hỏi từng câu một, chờ tôi trả lời rồi mới nhận xét đúng/sai và hỏi tiếp.
```

---

## 4. Checklist trước khi commit code có AI hỗ trợ

- [ ] Tôi giải thích được từng khối code bằng lời của mình
- [ ] Tôi đã tự gõ lại phần xử lý sự kiện và công thức chính
- [ ] Số liệu trên màn hình khớp với `db.json` và tính tay
- [ ] Code dùng đúng `api.js`, `setState()`, `validateForm()`, token CSS
- [ ] Có xử lý trạng thái rỗng / lỗi, không chỉ đường happy path
- [ ] Chạy được ở 360px và 1440px
- [ ] Không có `console.log` sót lại, không có code chết
- [ ] Đã ghi vào `docs/ai-usage-report.md`

---

## 5. Khi AI sinh sai

| Triệu chứng | Cách xử lý |
|---|---|
| Bịa tên hàm/hàm không tồn tại | Yêu cầu đọc lại file thật trước khi sửa: "đọc `js/api.js` rồi mới viết" |
| Số liệu kinh tế sai | Đưa số cụ thể vào prompt và yêu cầu tự kiểm bằng phép thay ngược |
| Sinh lại cả khung nav/shell | Nhắc: "không sửa `js/main.js`, chỉ dùng `mountShell()` có sẵn" |
| Code quá dài, nhiều abstraction lạ | Yêu cầu viết lại tối giản, không thêm thư viện |
| Sửa lan sang file dùng chung | Huỷ thay đổi, tách PR nhỏ, chỉ SV3 được sửa file dùng chung |

Nguyên tắc: **dừng lại, đọc file gốc, rồi mới hỏi tiếp**. Không sửa mù theo gợi ý của AI.
