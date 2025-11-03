const express = require('express');
const { createRobloxImage } = require('./Apitaoanh/taoanhroblox');
const { createStudentCard } = require('./Apitaoanh/taoanhsinhvien');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Route chính - API tạo ảnh
app.get('/api/create', async (req, res) => {
  try {
    const { type, ...params } = req.query;

    if (!type) {
      return res.status(400).json({
        success: false,
        error: 'Thiếu tham số "type". Vui lòng chỉ định loại ảnh cần tạo (roblox, sinhvien)'
      });
    }

    let imageBuffer;

    // Route đến module tương ứng dựa trên type
    switch (type.toLowerCase()) {
      case 'roblox':
      case 'taoanhroblox':
        imageBuffer = await createRobloxImage(params);
        break;

      case 'sinhvien':
      case 'student':
      case 'taoanhsinhvien':
        imageBuffer = await createStudentCard(params);
        break;

      default:
        return res.status(400).json({
          success: false,
          error: `Loại ảnh "${type}" không được hỗ trợ. Các loại hợp lệ: roblox, sinhvien`
        });
    }

    // Trả về ảnh
    res.set('Content-Type', 'image/png');
    res.send(imageBuffer);

  } catch (error) {
    console.error('Error creating image:', error);
    res.status(500).json({
      success: false,
      error: 'Lỗi khi tạo ảnh',
      details: error.message
    });
  }
});

// POST endpoint cho các bot cần gửi data phức tạp
app.post('/api/create', async (req, res) => {
  try {
    const { type, data } = req.body;

    if (!type) {
      return res.status(400).json({
        success: false,
        error: 'Thiếu tham số "type". Vui lòng chỉ định loại ảnh cần tạo (roblox, sinhvien)'
      });
    }

    let imageBuffer;

    // Route đến module tương ứng dựa trên type
    switch (type.toLowerCase()) {
      case 'roblox':
      case 'taoanhroblox':
        imageBuffer = await createRobloxImage(data || {});
        break;

      case 'sinhvien':
      case 'student':
      case 'taoanhsinhvien':
        imageBuffer = await createStudentCard(data || {});
        break;

      default:
        return res.status(400).json({
          success: false,
          error: `Loại ảnh "${type}" không được hỗ trợ. Các loại hợp lệ: roblox, sinhvien`
        });
    }

    // Trả về ảnh
    res.set('Content-Type', 'image/png');
    res.send(imageBuffer);

  } catch (error) {
    console.error('Error creating image:', error);
    res.status(500).json({
      success: false,
      error: 'Lỗi khi tạo ảnh',
      details: error.message
    });
  }
});

// Route trang chủ với hướng dẫn sử dụng
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Image Generator API',
    version: '1.0.0',
    endpoints: {
      create: '/api/create',
      methods: ['GET', 'POST']
    },
    usage: {
      description: 'Tạo ảnh với nhiều template khác nhau',
      examples: {
        roblox_get: {
          method: 'GET',
          url: '/api/create?type=roblox&username=PlayerName&displayname=DisplayName&level=50&coins=1000&robux=500',
          parameters: {
            type: 'roblox | taoanhroblox',
            username: 'Tên người dùng',
            displayname: 'Tên hiển thị',
            level: 'Level của người chơi',
            coins: 'Số coins',
            robux: 'Số robux'
          }
        },
        sinhvien_get: {
          method: 'GET',
          url: '/api/create?type=sinhvien&name=Nguyen Van A&studentId=2024001&major=CNTT&class=K19CNTT&year=2024-2025',
          parameters: {
            type: 'sinhvien | student | taoanhsinhvien',
            name: 'Họ và tên',
            studentId: 'Mã sinh viên',
            major: 'Ngành học',
            class: 'Lớp',
            year: 'Năm học'
          }
        },
        roblox_post: {
          method: 'POST',
          url: '/api/create',
          body: {
            type: 'roblox',
            data: {
              username: 'PlayerName',
              displayname: 'DisplayName',
              level: '50',
              coins: '1000',
              robux: '500'
            }
          }
        },
        sinhvien_post: {
          method: 'POST',
          url: '/api/create',
          body: {
            type: 'sinhvien',
            data: {
              name: 'Nguyễn Văn A',
              studentId: '2024001',
              major: 'Công nghệ thông tin',
              class: 'K19CNTT',
              year: '2024-2025'
            }
          }
        }
      }
    },
    available_types: [
      'roblox - Tạo ảnh player card Roblox',
      'sinhvien - Tạo thẻ sinh viên'
    ],
    notes: [
      'Sử dụng GET với query parameters hoặc POST với JSON body',
      'Tất cả parameters đều optional, sẽ sử dụng giá trị mặc định nếu không cung cấp',
      'API trả về ảnh PNG trực tiếp'
    ]
  });
});

// Health check endpoint cho Railway
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Image Generator API đang chạy tại http://0.0.0.0:${PORT}`);
  console.log(`📝 Xem hướng dẫn tại: http://0.0.0.0:${PORT}/`);
  console.log(`🎨 Tạo ảnh tại: http://0.0.0.0:${PORT}/api/create`);
});

module.exports = app;
