function showSection(sectionId, btnElement) {
    // Lấy tất cả các section
    const sections = document.querySelectorAll('.glass-section');
    
    // Tạo hiệu ứng mờ dần (fade out) trước khi chuyển
    sections.forEach(section => {
        if(section.classList.contains('active')) {
            section.style.opacity = '0';
            setTimeout(() => {
                section.classList.add('hidden');
                section.classList.remove('active');
                section.style.opacity = ''; // Reset inline style
            }, 300); // Đợi 300ms cho mượt
        }
    });

    // Bỏ highlight tất cả các nút
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Sau 300ms, hiện trang mới lên
    setTimeout(() => {
        const activeSection = document.getElementById(sectionId);
        activeSection.classList.remove('hidden');
        activeSection.classList.add('active');
        
        // Cập nhật nút bấm
        btnElement.classList.add('active');
        
        // Tự động cuộn lên đầu trang nhẹ nhàng (tính toán trừ đi chiều cao của Navbar)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}