// Продукты
const products = [
    {
        id: 1,
        name: "Эспрессо",
        price: 150,
        image: "https://placehold.co/300x300/d2691e/ffffff?text=Эспрессо",
        description: "Крепкий и насыщенный кофе"
    },
    {
        id: 2,
        name: "Капучино",
        price: 180,
        image: "https://placehold.co/300x300/8b4513/ffffff?text=Капучино",
        description: "Кофе с молочной пеной"
    },
    {
        id: 3,
        name: "Латте",
        price: 200,
        image: "https://placehold.co/300x300/a0522d/ffffff?text=Латте",
        description: "Мягкий кофе с молоком"
    },
    {
        id: 4,
        name: "Американо",
        price: 160,
        image: "https://placehold.co/300x300/cd853f/ffffff?text=Американо",
        description: "Разбавленный эспрессо"
    },
    {
        id: 5,
        name: "Айс Латте",
        price: 220,
        image: "https://placehold.co/300x300/deb887/ffffff?text=Айс+Латте",
        description: "Латте со льдом"
    },
    {
        id: 6,
        name: "Фраппе",
        price: 190,
        image: "https://placehold.co/300x300/d2b48c/ffffff?text=Фраппе",
        description: "Холодный кофе со льдом"
    }
];

// Добавление в корзину
function addToCart(productId) {
    // Получаем корзину из localStorage или создаем новую
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Находим продукт
    const product = products.find(p => p.id === productId);
    
    if (product) {
        // Проверяем, есть ли уже такой продукт в корзине
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        // Сохраняем корзину
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Обновляем счетчик корзины
        updateCartCount();
        
        // Показываем уведомление
        showNotification(`${product.name} добавлен в корзину!`);
    }
}

// Показ уведомления
function showNotification(message) {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Удаление через 3 секунды
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Обновление счетчика корзины
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    
    cartCountElements.forEach(element => {
        element.textContent = totalCount;
        // Скрываем счетчик, если корзина пуста
        element.style.display = totalCount > 0 ? 'flex' : 'none';
    });
}

// Загрузка корзины
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsElement = document.getElementById('cartItems');
    const itemsCountElement = document.getElementById('itemsCount');
    const totalAmountElement = document.getElementById('totalAmount');
    
    if (!cartItemsElement) return;
    
    if (cart.length === 0) {
        cartItemsElement.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart cart-icon"></i>
                <h3>Ваша корзина пуста</h3>
                <p>Добавьте что-нибудь вкусное из нашего меню!</p>
                <a href="products.html" class="cta-button">Перейти в каталог</a>
            </div>
        `;
        if (itemsCountElement) itemsCountElement.textContent = '0';
        if (totalAmountElement) totalAmountElement.textContent = '0 ₽';
        return;
    }
    
    // Рендерим товары в корзине
    let cartHTML = '';
    let totalItems = 0;
    let totalAmount = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalItems += item.quantity;
        totalAmount += itemTotal;
        
        cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <div class="cart-item-price">${item.price} ₽</div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartItemsElement.innerHTML = cartHTML;
    if (itemsCountElement) itemsCountElement.textContent = totalItems;
    if (totalAmountElement) totalAmountElement.textContent = `${totalAmount} ₽`;
}

// Обновление количества товара
function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Удаление из корзины
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

// Оформление заказа
function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Ваша корзина пуста!');
        return;
    }
    
    alert('Спасибо за заказ! Мы свяжемся с вами в ближайшее время.');
    localStorage.removeItem('cart');
    loadCart();
    updateCartCount();
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Если мы на странице корзины, загружаем содержимое
    if (window.location.pathname.includes('cart.html') || 
        window.location.pathname.endsWith('/cart.html')) {
        loadCart();
        
        // Добавляем обработчик для кнопки оформления заказа
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', checkout);
        }
    }
    
    // Добавляем обработчики для кнопок "В корзину"
    const addToCartButtons = document.querySelectorAll('[onclick*="addToCart"]');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('onclick').match(/\d+/)[0]);
            addToCart(productId);
        });
    });
});
