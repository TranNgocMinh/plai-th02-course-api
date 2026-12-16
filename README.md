# PLAI / TH02 — React Native REST API

**Bài mẫu của giảng viên dùng kiểm tra tĩnh G.9.5; không phải dữ liệu nghiên cứu sinh viên.**

## Yêu cầu và minh chứng

| Nội dung | Vị trí mã nguồn |
|---|---|
| Gọi REST API | `src/api/coursesApi.js` — `fetch`, kiểm tra `response.ok`, parse JSON |
| Hiển thị dữ liệu | `App.js` — `setCourses`, `FlatList`; `src/components/CourseCard.js` |
| Trạng thái loading/error | `App.js` — `loading`, `ActivityIndicator`, `error` |
| Tìm kiếm/lọc | `App.js` — `TextInput`, `.filter`, `.includes` |
| Tải lại sau lỗi | `App.js` — `retry`, nút `Tải lại` |
| README/kiểm thử | Tệp này |

API công khai `https://jsonplaceholder.typicode.com/posts?_limit=24` cung cấp **bài đăng giả lập**.
Ứng dụng ánh xạ chúng thành học liệu minh họa. **Không phải API khóa học thực tế**.
Không cần API key và không gửi dữ liệu người học ra bên ngoài.

## Cài đặt và chạy trên máy tính

Yêu cầu: Node.js 22.13+ (khuyến nghị), điện thoại có Expo Go hoặc Android Emulator.

```bash
npm install
npm run check
npx expo install --check
npx expo start
```

Thư viện dùng Expo SDK 58 và React Native; không cần backend riêng. Khi `expo install --check`
đề xuất điều chỉnh phiên bản, dùng `npx expo install --fix` rồi kiểm tra lại trước khi commit.
Không đưa `node_modules`, API key hoặc token lên GitHub.

## Kiểm thử thủ công (chưa được xác nhận trên thiết bị trong bản nguồn)

1. Bật Internet, mở ứng dụng → có danh sách mục từ REST API.
2. Gõ một từ khóa nằm trong tiêu đề → danh sách được lọc.
3. Gõ từ khóa không khớp → thông báo không tìm thấy.
4. Tắt mạng, nhấn **Tải lại** → xuất hiện thông báo lỗi.
5. Bật mạng trở lại, nhấn **Tải lại** → tải lại thành công.
6. Chạy `npm run check` → xác nhận cấu trúc tệp (không thay cho chạy thực tế).

## Giới hạn

- JSONPlaceholder là API mô phỏng, dữ liệu có thể thay đổi hoặc ngừng hoạt động.
- Không kết luận ứng dụng chạy đúng chỉ từ regex hoặc các dòng mã.
- Không tự động cho điểm; giảng viên đánh giá theo rubric TH02.

## Tài liệu tham khảo

- API mẫu: https://jsonplaceholder.typicode.com/
- Expo: https://docs.expo.dev/
