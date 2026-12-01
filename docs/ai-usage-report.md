# AI Usage Disclosure - EconPlay

> Đề nghị: điền **trung thực** và cập nhật mỗi tuần. Mục nào chưa làm thì ghi "Chưa áp dụng", không xoá dòng.
> Hồ sơ này tính vào 15% điểm Git/GitHub/Trello/AI disclosure.

## 1. Công cụ đã dùng

| Công cụ | Dùng ở đâu | Người dùng | Mức độ |
|---|---|---|---|
| Qoder | Sinh khung dự án, `db.json`, design token, `api.js`, `main.js`, `econ-math.js`; hỗ trợ CRUD; review trước khi nộp | Cả nhóm | Hỗ trợ chính (kèm kiểm chứng) |
| | | | |
| | | | |

## 2. Nhật ký sử dụng theo từng hạng mục

| Ngày | Hạng mục | Prompt chính (rút gọn) | AI sinh ra | Phần tự sửa | Cách kiểm chứng | Điều học được |
|---|---|---|---|---|---|---|
| 01/12/2026 | Khung dự án + `db.json` | "Tạo db.json cho EconPlay gồm 9 entity, 5–8 bản ghi mẫu theo môn Kinh tế, có id và timestamps" | 9 entity, 63 bản ghi, công thức kinh tế | Sửa lỗi số học bài tập độ co giãn (Ed −0,5 → −0,25), sửa dấu tiếng Việt | Giải lại từng bài bằng tay; chạy `node` để parse JSON | Phải tự tính lại mọi đáp án, AI hay sai vài chỗ nhỏ |
| 01/12/2026 | `js/modules/econ-math.js` | "Viết module giải Qd=Qs, áp thuế/trợ cấp/giá trần/giá sàn, tính mất không xã hội" | Các hàm equilibrium, policyOutcome, priceElasticity | Tự kiểm công thức cân bằng, bổ sung nhãn tiếng Việt | Chạy test nhanh: a=100,b=−2,c=−20,d=3 ra P=24, Q=52; thuế 5 ra P=27, Q=46 | Hiểu vì sao thuế vào người bán là dịch đường cung |
| | | | | | | |

Bổ sung dòng mới cho mỗi màn hình / tính năng có dùng AI.

## 3. Phần AI sinh và phần tự làm (tóm tắt theo hạng mục)

| Hạng mục | AI sinh | Tự làm |
|---|---|---|
| Khung dự án | Thư mục, `package.json`, `.gitignore` | Đọc lại, chốt cấu trúc |
| `db.json` | Nội dung 9 entity | Kiểm số liệu, sửa đáp án |
| `css/style.css` | Token + component | Chỉnh theo Figma của nhóm |
| `js/api.js`, `main.js` | Lớp gọi API, app shell, toast, form | Hiểu luồng, tự viết phần trang nghiệp vụ |
| Màn hình giảng viên (SV2) | Khung HTML/JS mỗi màn | Tự viết phần chấm theo tiêu chí, sửa CSS |
| Đồ thị Canvas (SV1) | Hàm vẽ trục, đường, điểm | Tự chỉnh toạ độ, kiểm với dữ liệu |
| Admin (SV3) | Bảng CRUD, modal | Tự làm phân quyền hiển thị, responsive |

## 4. Lỗi gặp phải và cách xử lý

| Lỗi | Nguyên nhân | Cách xử lý |
|---|---|---|
| AI sinh đáp án bài tập không nhất quán với lời giải | Không tự kiểm phép thay ngược | Thêm bước kiểm bằng tay vào quy trình, sửa lại dữ liệu |
| AI tự viết lại nav thay vì dùng `mountShell()` | Prompt thiếu ngữ cảnh | Bổ sung "đọc AGENTS.md trước", nhắc không sửa file dùng chung |
| Code sinh ra dùng `fetch` trực tiếp | Không biết `api.js` tồn tại | Đưa `js/api.js` vào ngữ cảnh, yêu cầu dùng `api.<entity>` |
| | | |

## 5. Tính năng mô phỏng và tính năng thật

| Tính năng | Trạng thái thực tế |
|---|---|
| Đăng nhập / phân quyền | **Mô phỏng**: chọn vai trò trong sidebar hoặc LocalStorage, không có xác thực thật |
| Dữ liệu | **Thật trong phạm vi mock**: ghi/đọc qua JSON Server trên `db.json` |
| Đồ thị cung - cầu, mô phỏng chính sách | **Thật**: tính bằng công thức trong `econ-math.js`, vẽ Canvas |
| Chấm bài tự động | **Thật** với bài số có dung sai; chấm theo tiêu chí do giảng viên nhập tay |
| Ý tưởng AI (mục 12 của đề) | **Chưa làm** / **Mô phỏng bằng quy tắc JS** / **Gọi LLM thật** (chọn đúng) |
| Gửi email, thanh toán, upload thật | **Không làm**, ngoài phạm vi |

## 6. Cam kết

- Không nộp đoạn code mà nhóm không giải thích được.
- Mọi số liệu kinh tế trên sản phẩm đã được kiểm tra bằng tay.
- Sẵn sàng làm lại tại chỗ bất kỳ phần nào trong video OBS khi được yêu cầu.
