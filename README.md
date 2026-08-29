# ResiStay - Website Giới Thiệu & Quản Lý Khách Sạn

Dự án thực hành môn Thiết kế Web - Trường Đại học Mở TP.HCM.

## Liên kết dự án

- **Demo Website:** [URL GitHub Pages của bạn]
- **File Figma thiết kế:** [Link Figma của bạn]

## Danh sách tính năng tương tác

1. Menu điều hướng Mobile hỗ trợ phím ESC và bắt sự kiện ngoài vùng[cite: 4].
2. Navbar sticky đổi trạng thái đổ bóng bằng IntersectionObserver[cite: 4].
3. Accordion FAQ xử lý bằng Event Delegation, đóng mở độc lập[cite: 4].
4. Chuyển đổi Dark Mode / Light Mode lưu LocalStorage, chống nháy trắng[cite: 4].
5. Bảng giá chuyển đổi Tháng / Năm định dạng tiền tệ qua `Intl.NumberFormat`[cite: 4].
6. Slider cảm nhận viết tay, hỗ trợ thuộc tính `inert` cho khả năng tiếp cận[cite: 4].
7. Hiệu ứng Scroll Reveal tôn trọng cài đặt `prefers-reduced-motion`[cite: 4].
8. Trang quản trị dữ liệu động (`dashboard.html`) kết hợp Tìm kiếm (Debounce), Lọc, Sắp xếp và Thêm/Xóa bản ghi an toàn qua `<template>`[cite: 5].
9. Kiểm tra dữ liệu Form (Constraint Validation API) báo lỗi tiếng Việt trực quan[cite: 5].

## Hướng dẫn cài đặt và chạy

```bash
npm install
npm run dev
# Build bản nén Production
npm run build
```
