const courses = [
    {
        title: "Lập trình Web Full Stack",
        description: "Học cách xây dựng website từ frontend đến backend.",
        image: "aa.webp",
        price: 499000
    },
    {
        title: "Lập trình Scratch & Python cho trẻ em",
        description: "Giúp trẻ phát triển tư duy lập trình từ nhỏ qua các trò chơi và dự án.",
        image: "bb.jpg",
        price: 399000
    },
    {
        title: "Thiết kế đồ họa 2D cơ bản",
        description: "Làm chủ Photoshop, Illustrator và tư duy mỹ thuật trong 2 tháng.",
        image: "cc.jpg",
        price: 299000
    },
    {
        title: "Tư duy lập trình cho học sinh cấp 3",
        description: "Trang bị kiến thức logic, thuật toán cơ bản, chuẩn bị thi đại học.",
        image: "dd.jpg",
        price: 450000
    },
    {
        title: "Thiết kế Web với HTML, CSS & JS",
        description: "Tạo giao diện website hiện đại, responsive và đẹp mắt.",
        image: "ee.png",
        price: 349000
    }
];

const url = 'https://682800766b7628c52911e483.mockapi.io/khanhtoan/api/v1/users';

const container = document.getElementById('product-list');

courses.forEach(course => {
    const item = document.createElement('div');
    item.className = 'product-item';
    item.innerHTML = `
        <img src="${course.image}" alt="${course.title}">
        <h3>${course.title}</h3>
        <p class="desc">${course.description}</p>
        <p>Giá: ${course.price.toLocaleString()} VNĐ</p>
        <div class="product-buttons">
            <button class="buy-btn" onclick='buyCourse(${JSON.stringify(course)})'>Mua ngay</button>
            <button class="cart-btn" onclick='addToCart(${JSON.stringify(course)})'>Thêm vào giỏ</button>
        </div>
    `;
    container.appendChild(item);
});

// ✅ Gửi khóa học lên mock API khi mua
function buyCourse(course) {
    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(course)
    })
    .then(response => response.json())
    .then(data => {
        alert(`✅ Đã mua khóa học: ${data.title}`);
        console.log('Đã gửi lên MockAPI:', data);
    })
    .catch(error => {
        alert('❌ Lỗi khi gửi lên MockAPI');
        console.error(error);
    });
}

// ✅ Thêm vào giỏ hàng (localStorage)
function addToCart(course) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const isExist = cart.some(item => item.title === course.title);

    if (isExist) {
        alert(`⚠️ Khóa học "${course.title}" đã có trong giỏ hàng.`);
        return;
    }

    cart.push(course);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`✅ Đã thêm vào giỏ: ${course.title}`);
}
