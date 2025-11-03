# Image Generator API

API tạo ảnh tự động với nhiều template khác nhau. Hỗ trợ bot Messenger, Discord và các ứng dụng khác.

## 🚀 Tính năng

- ✅ API đơn giản, chỉ cần 1 endpoint
- ✅ Hỗ trợ nhiều template (Roblox, Sinh viên, ...)
- ✅ Dễ dàng mở rộng thêm template mới
- ✅ Trả về ảnh PNG trực tiếp
- ✅ Hỗ trợ cả GET và POST request
- ✅ Sẵn sàng deploy lên Railway

## 📦 Cài đặt

```bash
npm install
npm start
```

## 🎯 Sử dụng

### Endpoint chính: `/api/create`

#### Phương thức GET

**Tạo ảnh Roblox:**
```
GET /api/create?type=roblox&username=PlayerName&displayname=Pro&level=99&coins=5000&robux=1500
```

**Tạo thẻ sinh viên:**
```
GET /api/create?type=sinhvien&name=Nguyen Van A&studentId=2024001&major=CNTT&class=K19CNTT&year=2024-2025
```

#### Phương thức POST

**Tạo ảnh Roblox:**
```json
POST /api/create
Content-Type: application/json

{
  "type": "roblox",
  "data": {
    "username": "PlayerName",
    "displayname": "Pro",
    "level": "99",
    "coins": "5000",
    "robux": "1500"
  }
}
```

**Tạo thẻ sinh viên:**
```json
POST /api/create
Content-Type: application/json

{
  "type": "sinhvien",
  "data": {
    "name": "Nguyễn Văn A",
    "studentId": "2024001",
    "major": "Công nghệ thông tin",
    "class": "K19CNTT",
    "year": "2024-2025"
  }
}
```

## 📝 Các template hiện có

### 1. Roblox Player Card (`type=roblox`)
Tạo ảnh player card cho game Roblox

**Parameters:**
- `username` - Tên người dùng
- `displayname` - Tên hiển thị
- `level` - Level của người chơi
- `coins` - Số coins
- `robux` - Số robux

### 2. Thẻ sinh viên (`type=sinhvien`)
Tạo thẻ sinh viên

**Parameters:**
- `name` - Họ và tên
- `studentId` - Mã sinh viên
- `major` - Ngành học
- `class` - Lớp
- `year` - Năm học

## 🤖 Tích hợp với Bot

### Discord Bot Example
```javascript
const axios = require('axios');

// Tạo ảnh Roblox
const response = await axios.get('YOUR_API_URL/api/create', {
  params: {
    type: 'roblox',
    username: 'Player123',
    level: '50',
    coins: '1000'
  },
  responseType: 'arraybuffer'
});

// Gửi ảnh vào Discord
await interaction.reply({
  files: [{
    attachment: response.data,
    name: 'roblox-card.png'
  }]
});
```

### Messenger Bot Example
```javascript
const axios = require('axios');

// Tạo ảnh
const imageUrl = `YOUR_API_URL/api/create?type=sinhvien&name=Nguyen Van A&studentId=2024001`;

// Gửi ảnh qua Messenger
await sendAPI({
  recipient: { id: userId },
  message: {
    attachment: {
      type: 'image',
      payload: { url: imageUrl }
    }
  }
});
```

## 🔧 Thêm template mới

1. Tạo file mới trong thư mục `Apitaoanh/`, ví dụ: `taoanhmoi.js`
2. Export function tạo ảnh:
```javascript
const { createCanvas } = require('canvas');

async function createNewImage(data) {
  const canvas = createCanvas(800, 600);
  const ctx = canvas.getContext('2d');
  
  // Vẽ ảnh của bạn ở đây
  
  return canvas.toBuffer('image/png');
}

module.exports = { createNewImage };
```

3. Import và thêm case mới trong `index.js`:
```javascript
const { createNewImage } = require('./Apitaoanh/taoanhmoi');

// Trong switch case
case 'moi':
  imageBuffer = await createNewImage(params);
  break;
```

## 🚂 Deploy lên Railway

1. Push code lên GitHub
2. Tạo project mới trên Railway
3. Connect repository
4. Railway sẽ tự động deploy

Hoặc sử dụng Railway CLI:
```bash
railway login
railway init
railway up
```

## 📂 Cấu trúc thư mục

```
.
├── Apitaoanh/
│   ├── taoanhroblox.js       # Module tạo ảnh Roblox
│   └── taoanhsinhvien.js     # Module tạo thẻ sinh viên
├── assets/                    # Thư mục lưu assets (nếu cần)
├── index.js                   # API server chính
├── package.json
├── railway.json              # Config Railway
├── nixpacks.toml            # Config build cho Railway
└── README.md
```

## 🌐 Environment Variables

Không cần environment variables đặc biệt. Server tự động sử dụng `PORT` từ Railway hoặc mặc định là 5000.

## 📄 License

MIT
