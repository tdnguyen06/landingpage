# 3 Landing Page Độc Lập — AI5 & MMO5A

Mã nguồn dùng chung cho 3 landing page riêng biệt, mỗi chương trình deploy lên một dự án (domain) Vercel độc lập:

| STT | Chương trình | Giá trị `VITE_PROGRAM_ID` | Tệp dữ liệu JSON |
| --- | --- | --- | --- |
| 1 | **AI ENGINEER 360** (`AI5`) | `ai-engineer-360` | `public/data/ai-engineer-360.json` |
| 2 | **AI MOBILE APP ENGINEER PRO** (`MMO5A`) | `ai-mobile-app-engineer-pro` | `public/data/ai-mobile-app-engineer-pro.json` |
| 3 | **EMBEDDED & IoT ENGINEER** (`AI5`) | `embedded-iot-engineer` | `public/data/embedded-iot-engineer.json` |

## 1. Cách deploy 3 Landing Page lên 3 Project Vercel khác nhau

Từ cùng repository GitHub `https://github.com/tdnguyen06/landingpage`, thực hiện **Import Project** tại `https://vercel.com/new` **3 lần** (mỗi lần 1 Project Name & domain riêng):

### Project 1 — AI Engineer 360
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variable**:
  - `VITE_PROGRAM_ID` = `ai-engineer-360`

### Project 2 — AI Mobile App Engineer Pro
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variable**:
  - `VITE_PROGRAM_ID` = `ai-mobile-app-engineer-pro`

### Project 3 — Embedded & IoT Engineer
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variable**:
  - `VITE_PROGRAM_ID` = `embedded-iot-engineer`

> Khi push code mới lên nhánh `main`, cả 3 project Vercel sẽ tự động rebuild với đúng giao diện, tiêu đề SEO (`<title>`, `<meta description>`), dữ liệu JSON và form giữ chỗ Online riêng của từng khóa học.

## 2. Chạy thử từng Landing Page trên máy cục bộ

```bash
npm install

# Chạy riêng từng trang:
npm run dev:ai360
npm run dev:mobile
npm run dev:embedded
```

Hoặc chạy `npm run dev` và chuyển nhanh trên URL (chỉ hoạt động ở chế độ dev):
- `http://localhost:5173/?program=ai-engineer-360`
- `http://localhost:5173/?program=ai-mobile-app-engineer-pro`
- `http://localhost:5173/?program=embedded-iot-engineer`

## 3. Build kiểm tra cả 3 bản

```bash
npm run build:all
```

Kết quả build sẽ được xuất riêng ra 3 thư mục:
- `dist/ai-engineer-360`
- `dist/ai-mobile-app-engineer-pro`
- `dist/embedded-iot-engineer`

## 4. Cập nhật nội dung không cần sửa mã nguồn

Chỉ cần chỉnh sửa trực tiếp tệp JSON tương ứng trong `public/data/`:
- `public/data/ai-engineer-360.json`
- `public/data/ai-mobile-app-engineer-pro.json`
- `public/data/embedded-iot-engineer.json`
