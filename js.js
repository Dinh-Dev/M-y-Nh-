document.querySelector('.search-button').addEventListener('click', function() {
  let keyword = document.querySelector('.search-input').value;
  console.log('Đang tìm kiếm:', keyword);
  // Thêm logic tìm kiếm thực tế: gọi API, lọc dữ liệu...
});

document.querySelector('.search-input').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    let keyword = e.target.value;
    console.log('Đang tìm kiếm:', keyword);
    // Thêm logic tìm kiếm thực tế ở đây
  }
});
