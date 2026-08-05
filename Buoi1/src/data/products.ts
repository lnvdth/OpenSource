import { Product, Category, Review } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'arduino',
    name: 'Arduino',
    iconName: 'Cpu',
    count: 142,
    description: 'Bo mạch lập trình vi điều khiển phổ biến cho học tập & làm đồ án'
  },
  {
    id: 'esp32',
    name: 'ESP32 / ESP8266',
    iconName: 'Wifi',
    count: 98,
    description: 'Bo mạch tích hợp WiFi & Bluetooth cho dự án IoT thông minh'
  },
  {
    id: 'raspberry',
    name: 'Raspberry Pi',
    iconName: 'HardDrive',
    count: 45,
    description: 'Máy tính nhúng nhỏ gọn hiệu năng cao cho hệ thống thông minh'
  },
  {
    id: 'module',
    name: 'Module Điện Tử',
    iconName: 'Layers',
    count: 320,
    description: 'Module hiển thị, rơ le, điều khiển động cơ, công suất'
  },
  {
    id: 'sensor',
    name: 'Cảm Biến',
    iconName: 'Activity',
    count: 215,
    description: 'Cảm biến nhiệt độ, độ ẩm, ánh sáng, siêu âm, khí gas'
  },
  {
    id: 'ic',
    name: 'Vi Mạch IC',
    iconName: 'Microchip',
    count: 450,
    description: 'IC chức năng, vi điều khiển, IC nguồn, khuếch đại thuật toán'
  },
  {
    id: 'resistor',
    name: 'Điện Trở & Tụ Điện',
    iconName: 'Zap',
    count: 850,
    description: 'Linh kiện thụ động các loại: Điện trở vạch, tụ hóa, tụ gốm'
  },
  {
    id: 'power',
    name: 'Nguồn & Pin',
    iconName: 'BatteryCharging',
    count: 110,
    description: 'Nguồn tổ ong, Adapter, mạch sạc pin Li-ion, module hạ áp'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Bo Mạch Arduino Uno R3 DIP (CH340G)',
    category: 'arduino',
    price: 145000,
    originalPrice: 180000,
    rating: 5.0,
    reviewsCount: 128,
    image: 'https://images.unsplash.com/photo-1608564697071-ddf911d81370?auto=format&fit=crop&w=600&q=80',
    description: 'Bo mạch Arduino Uno R3 bản DIP chân cắm tiện lợi, nạp code dễ dàng qua cổng USB CH340G. Thích hợp cho học sinh, sinh viên bắt đầu học lập trình nhúng.',
    specs: [
      'Vi điều khiển: ATmega328P (Bản DIP)',
      'Điện áp hoạt động: 5V DC',
      'Điện áp vào gợi ý: 7-12V DC',
      'Số chân Digital I/O: 14 chân (6 chân PWM)',
      'Số chân Analog Input: 6 chân',
      'Dung lượng Flash: 32 KB (ATmega328P)'
    ],
    inStock: true,
    sku: 'ARD-UNO-R3-DIP'
  },
  {
    id: 'prod-2',
    name: 'Bo Mạch NodeMCU ESP32 WROOM-32 (30 Chân)',
    category: 'esp32',
    price: 115000,
    originalPrice: 150000,
    rating: 5.0,
    reviewsCount: 254,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    description: 'Bo mạch phát triển ESP32 trang bị kết nối WiFi 802.11 b/g/n và Bluetooth 4.2 BLE. Vi xử lý 2 nhân 32-bit xung nhịp tối đa 240MHz, phù hợp làm ứng dụng IoT cao cấp.',
    specs: [
      'Chipset: ESP-WROOM-32 (Xtensa Dual-Core 32-bit LX6)',
      'Tích hợp WiFi 802.11 b/g/n & Bluetooth 4.2 BR/EDR & BLE',
      'Bộ nhớ Flash: 4MB (32Mbit)',
      'Tần số thạch anh: 240MHz',
      'Tích hợp anten PCB chuẩn, 30 chân cắm tiện lợi'
    ],
    inStock: true,
    sku: 'ESP32-WROOM-30P'
  },
  {
    id: 'prod-3',
    name: 'Máy Tính Nhúng Raspberry Pi 4 Model B (4GB RAM)',
    category: 'raspberry',
    price: 1650000,
    originalPrice: 1850000,
    rating: 5.0,
    reviewsCount: 98,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    description: 'Raspberry Pi 4 Model B nâng cấp vượt trội với vi xử lý Broadcom BCM2711 quad-core 1.5GHz, 4GB RAM LPDDR4, cổng mạng Gigabit Ethernet và 2 cổng xuất màn hình 4K.',
    specs: [
      'CPU: Quad-core ARM Cortex-A72 1.5GHz 64-bit',
      'RAM: 4GB LPDDR4-3200',
      'Kết nối: WiFi 2.4/5.0 GHz, Bluetooth 5.0 BLE',
      'Cổng xuất hình: 2 x micro-HDMI (Hỗ trợ 4K60p)',
      'Cổng USB: 2 x USB 3.0, 2 x USB 2.0',
      'Nguồn cấp: 5V/3A qua cổng USB-C'
    ],
    inStock: true,
    sku: 'RPI4-4GB-OFFICIAL'
  },
  {
    id: 'prod-4',
    name: 'Module Cảm Biến Nhiệt Độ Độ Ẩm DHT11',
    category: 'sensor',
    price: 25000,
    originalPrice: 35000,
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    description: 'Module cảm biến DHT11 tích hợp sẵn điện trở kéo lên 10k, ra chân cắm 3 pin tiện lợi kết nối ngay với Arduino/ESP32 để đo thông số môi trường.',
    specs: [
      'Điện áp hoạt động: 3.3V - 5V DC',
      'Dải đo độ ẩm: 20% - 90% RH (Sai số ±5%)',
      'Dải đo nhiệt độ: 0°C - 50°C (Sai số ±2°C)',
      'Chuẩn giao tiếp: Single-bus Digital signal',
      'Kèm dây cắm Female-Female 20cm'
    ],
    inStock: true,
    sku: 'MOD-SEN-DHT11'
  },
  {
    id: 'prod-5',
    name: 'Module Cảm Biến Siêu Âm Đo Khoảng Cách HC-SR04',
    category: 'sensor',
    price: 30000,
    originalPrice: 40000,
    rating: 5.0,
    reviewsCount: 189,
    image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80',
    description: 'Cảm biến siêu âm HC-SR04 ứng dụng nguyên lý sóng siêu âm phản hồi để đo khoảng cách từ 2cm đến 400cm với độ chính xác lên tới 3mm.',
    specs: [
      'Điện áp cấp: 5V DC',
      'Dòng điện hoạt động: 15mA',
      'Tần số phát sóng: 40KHz',
      'Khoảng cách đo: 2cm - 400cm',
      'Góc đo hiệu quả: <15 độ'
    ],
    inStock: true,
    sku: 'MOD-HCSR04-STD'
  },
  {
    id: 'prod-6',
    name: 'Màn Hình OLED 0.96 Inch I2C 128x64 (Xanh Dương)',
    category: 'module',
    price: 65000,
    originalPrice: 85000,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=600&q=80',
    description: 'Màn hình hiển thị OLED 0.96 inch sắc nét tự phát sáng không cần đèn nền, tiết kiệm điện năng tối đa, kết nối chuẩn giao tiếp I2C chỉ với 4 dây.',
    specs: [
      'Kích thước hiển thị: 0.96 inch OLED',
      'Độ phân giải: 128 x 64 Pixels',
      'Màu sắc hiển thị: Xanh dương (Blue)',
      'Chuẩn giao tiếp: I2C (Địa chỉ mặc định 0x3C)',
      'Điện áp nguồn: 3.3V - 5V DC'
    ],
    inStock: true,
    sku: 'DSP-OLED-096-I2C'
  },
  {
    id: 'prod-7',
    name: 'Bộ IC Khuếch Đại Thuật Toán LM358 DIP-8 (Combo 10 con)',
    category: 'ic',
    price: 18000,
    originalPrice: 25000,
    rating: 5.0,
    reviewsCount: 87,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    description: 'IC LM358 chứa 2 bộ khuếch đại thuật toán (Operational Amplifier) bên trong chân DIP-8 tiêu chuẩn. Linh kiện không thể thiếu cho xử lý tín hiệu analog.',
    specs: [
      'Số kênh khuếch đại: 2 Kênh (Dual Op-Amp)',
      'Điện áp nguồn đơn: 3V - 32V DC',
      'Điện áp nguồn đôi: ±1.5V đến ±16V DC',
      'Đóng gói: DIP-8 chân cắm xuyên lỗ',
      'Số lượng: 10 con/túi'
    ],
    inStock: true,
    sku: 'IC-LM358-DIP8-10P'
  },
  {
    id: 'prod-8',
    name: 'Nguồn Tổ Ong 12V 10A 120W Chống Nhiễu Cao Cấp',
    category: 'power',
    price: 135000,
    originalPrice: 170000,
    rating: 4.9,
    reviewsCount: 165,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    description: 'Bộ nguồn xung tổ ong 12V 10A vỏ nhôm tản nhiệt nhanh, trang bị mạch bảo vệ quá tải, quá áp và ngắn mạch. Chuyên dùng cho LED, động cơ DC và thiết bị điện tử.',
    specs: [
      'Điện áp vào AC: 110V / 220V ±15%',
      'Điện áp ra DC: 12V (Có biến trở tinh chỉnh ±10%)',
      'Dòng ra tối đa: 10A (Công suất 120W)',
      'Hiệu suất chuyển đổi: >85%',
      'Bảo vệ: Quá tải, quá áp, ngắn mạch tự ngắt'
    ],
    inStock: true,
    sku: 'PWR-12V10A-120W'
  },
  {
    id: 'prod-9',
    name: 'Hộp Điện Trở Vạch 1/4W 1% (600 Con - 30 Giá Trị)',
    category: 'resistor',
    price: 45000,
    originalPrice: 60000,
    rating: 5.0,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80',
    description: 'Bộ sưu tập 600 điện trở vạch kim loại 5 vòng màu chân đồng chống oxy hóa. Bao gồm 30 giá trị thông dụng từ 10Ω đến 1MΩ (20 con mỗi loại).',
    specs: [
      'Công suất định mức: 1/4W (0.25W)',
      'Sai số: 1% (Vạch kim loại 5 màu)',
      'Số lượng: 600 con (30 dải giá trị thông dụng)',
      'Chân cắm: Chân đồng nguyên chất dễ hàn',
      'Đóng gói chia ngăn dán nhãn giá trị rõ ràng'
    ],
    inStock: true,
    sku: 'RES-BOX-600P-14W'
  },
  {
    id: 'prod-10',
    name: 'Module Mạch Hạ Áp DC-DC LM2596 Có Đèn Hiển Thị Volt',
    category: 'module',
    price: 38000,
    originalPrice: 50000,
    rating: 4.9,
    reviewsCount: 175,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    description: 'Module hạ áp Buck DC-DC dựa trên IC LM2596 tích hợp màn hình LED 7 đoạn báo điện áp vào/ra cực kỳ trực quan, tinh chỉnh qua biến trở xoay.',
    specs: [
      'Điện áp vào: 4V - 40V DC',
      'Điện áp ra: 1.25V - 37V DC (Điều chỉnh biến trở)',
      'Dòng ra tối đa: 3A (Gợi ý dùng liên tục 2A)',
      'Hiệu suất: Lên tới 92%',
      'Có nút bấm bật/tắt hiển thị màn hình LED'
    ],
    inStock: true,
    sku: 'MOD-LM2596-LED'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Trần Anh Quân',
    role: 'Sinh viên ĐH Bách Khoa TP.HCM',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Mua linh kiện ESP32 và cảm biến về làm đồ án tốt nghiệp IoT. Giao hàng siêu nhanh chỉ trong 2 tiếng tại TP.HCM, linh kiện còn nguyên túi bọc chống tĩnh điện. Đội ngũ kỹ thuật hỗ trợ gửi luôn cả thư viện code và sơ đồ nguyên lý cực nhiệt tình!',
    date: '12/07/2026'
  },
  {
    id: 'rev-2',
    name: 'Nguyễn Minh Trí',
    role: 'Kỹ sư Trưởng tại Embedded System VN',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Cửa hàng cung cấp hàng chuẩn chính hãng 100%. Các bo mạch Arduino DIP và Raspberry Pi 4 đều có tem bảo hành đầy đủ, giá tốt hơn nhiều chỗ mua lẻ khác. Đã đặt hơn 50 đơn hàng sản xuất thử nghiệm cho công ty và rất hài lòng.',
    date: '28/06/2026'
  },
  {
    id: 'rev-3',
    name: 'Lê Hoàng Nam',
    role: 'Maker & Đam Mê Robot Tự Động',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Điện trở vạch, IC và module hạ áp đóng gói rất cẩn thận, dán nhãn thông số rõ ràng dễ sắp xếp khay đồ nghề. Đặc biệt có tính năng Tư vấn Sơ đồ mạch thông minh trên website rất tiện lợi cho các bạn mới vạch ý tưởng dự án!',
    date: '04/08/2026'
  }
];
