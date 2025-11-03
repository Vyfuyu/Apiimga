# Image Generator API - Replit Project

## Tổng quan dự án

API tool tạo ảnh tự động với nhiều template khác nhau, được thiết kế để tích hợp dễ dàng với bot Messenger, Discord và các ứng dụng khác.

**Ngày tạo:** 03/11/2025
**Trạng thái:** Hoàn thành và đang chạy

## Kiến trúc dự án

### Cấu trúc thư mục
```
├── Apitaoanh/              # Thư mục chứa các module tạo ảnh
│   ├── taoanhroblox.js     # Module tạo ảnh Roblox player card
│   └── taoanhsinhvien.js   # Module tạo thẻ sinh viên
├── assets/                  # Thư mục lưu assets (dự phòng)
├── index.js                 # API server chính (Express)
├── package.json            # Dependencies và scripts
├── railway.json            # Cấu hình Railway deployment
├── nixpacks.toml          # Cấu hình build cho Railway/Nixpacks
└── README.md              # Tài liệu hướng dẫn chi tiết
```

### Stack công nghệ
- **Runtime:** Node.js
- **Framework:** Express.js
- **Image Processing:** node-canvas
- **HTTP Client:** Axios
- **Deployment:** Railway ready (với cấu hình nixpacks)

## Tính năng chính

1. **Single Endpoint API** - Chỉ cần 1 endpoint `/api/create` cho tất cả các template
2. **Flexible Input** - Hỗ trợ cả GET (query params) và POST (JSON body)
3. **Modular Design** - Dễ dàng thêm template mới
4. **Direct Image Response** - Trả về ảnh PNG trực tiếp
5. **Bot Integration Ready** - Tích hợp dễ dàng với Messenger, Discord bot

## Template hiện có

### 1. Roblox Player Card (`type=roblox`)
- Tạo player card với thông tin: username, displayname, level, coins, robux
- Thiết kế đẹp mắt với gradient màu đỏ-xanh
- Hiển thị avatar placeholder và stats boxes

### 2. Student Card (`type=sinhvien` hoặc `type=student`)
- Tạo thẻ sinh viên với thông tin: tên, MSSV, ngành, lớp, năm học
- Thiết kế chuyên nghiệp với border và header màu xanh dương
- Có QR code placeholder và chữ ký hiệu trưởng

## API Endpoints

### Trang chủ: `GET /`
Hiển thị tài liệu API đầy đủ với ví dụ

### Health check: `GET /health`
Kiểm tra trạng thái server (cho Railway monitoring)

### Tạo ảnh: `GET/POST /api/create`

**GET Example:**
```
/api/create?type=roblox&username=Player&level=99&coins=5000
```

**POST Example:**
```json
{
  "type": "roblox",
  "data": {
    "username": "Player",
    "level": "99",
    "coins": "5000"
  }
}
```

## Deployment

### Railway Configuration
- **Build:** Nixpacks với system dependencies cho Canvas
- **Port:** 5000 (tự động từ `process.env.PORT`)
- **Restart Policy:** ON_FAILURE với max 10 retries

### System Dependencies
Canvas library yêu cầu các package sau:
- cairo
- pango
- libjpeg
- giflib
- librsvg
- pixman
- libuuid

## Thay đổi gần đây

**03/11/2025:**
- ✅ Khởi tạo project với Express server
- ✅ Tạo module taoanhroblox.js với design hoàn chỉnh
- ✅ Tạo module taoanhsinhvien.js với layout chuyên nghiệp
- ✅ Cấu hình Railway deployment
- ✅ Thêm CORS support cho cross-origin requests
- ✅ Test thành công cả GET và POST endpoints
- ✅ Cài đặt system dependencies cho Canvas

## Cách thêm template mới

1. Tạo file mới trong `Apitaoanh/`, ví dụ: `taoanhxyz.js`
2. Export async function nhận `data` object, return `canvas.toBuffer('image/png')`
3. Import vào `index.js` và thêm case mới trong switch statement
4. Update tài liệu trong response của endpoint `/`

## Sở thích người dùng

- **Ngôn ngữ:** Tiếng Việt
- **Mục đích:** Tạo API cho bot messenger/discord
- **Ưu tiên:** Dễ quản lý, cấu trúc module hóa, ready to deploy

## Notes

- Tất cả parameters đều optional, có giá trị mặc định
- API không yêu cầu authentication (public access)
- Images được generate on-the-fly, không lưu trữ
- Phù hợp cho bot traffic (fast response time)
