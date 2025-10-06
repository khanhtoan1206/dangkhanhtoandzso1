
            const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
            const cartContainer = document.getElementById('cart-list');
            const summary = document.getElementById('cart-summary');

            let total = 0;

            if (cartItems.length === 0) {
                cartContainer.innerHTML = "<p>Giỏ hàng của bạn đang trống.</p>";
            } else {
                cartItems.forEach((item, index) => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'product-item';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.title}">
                        <h3>${item.title}</h3>
                        <p>Giá: ${item.price.toLocaleString()} VNĐ</p>
                        <button class="cart-btn" onclick="removeItem(${index})">Xóa</button>
                    `;
                    cartContainer.appendChild(cartItem);
                    total += item.price;
                });

                summary.innerHTML = `<h3>Tổng cộng: ${total.toLocaleString()} VNĐ</h3>`;
            }

            function removeItem(index) {
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                const removed = cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                alert(`Đã xóa: ${removed[0].title}`);
                location.reload();
            }

            function clearCart() {
                if (confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
                    localStorage.removeItem('cart');
                    alert("Đã xóa toàn bộ giỏ hàng!");
                    location.reload();
                }
            }

            function checkout() {
                if (cartItems.length === 0) {
                    alert("Giỏ hàng trống. Vui lòng thêm sản phẩm trước khi thanh toán.");
                    return;
                }
                alert("Chuyển đến trang thanh toán!");
            }