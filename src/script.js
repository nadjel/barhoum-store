
let cart = JSON.parse(localStorage.getItem('barhoumCart')) || [];

document.addEventListener('DOMContentLoaded', updateCartCount);

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    
    localStorage.setItem('barhoumCart', JSON.stringify(cart));
    
    updateCartCount();
    
    alert(`✅ تم إضافة ${name} إلى سلة برهوم ستور بنجاح!`);
}

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        countElement.innerText = cart.length;
    }
}


function animateTransition(url) {
 
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "0";
    
  
    setTimeout(() => {
        window.location.href = url;
    }, 500);
}



function handleContact(event) {
    event.preventDefault(); 
    
    const btn = event.target.querySelector('button');
    const name = document.getElementById('userName').value;
    const originalText = btn.innerText;

    btn.innerText = "جاري الإرسال... 🚀";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    setTimeout(() => {
        alert(`شكراً لرسالتك يا ${name}! فريق برهوم ستور سيتواصل معك قريباً.`);
        btn.innerText = originalText;
        btn.style.opacity = "1";
        btn.disabled = false;
        event.target.reset(); 
    }, 2000);
}

const messageArea = document.getElementById('userMessage');
if (messageArea) {
    messageArea.addEventListener('input', function() {
        const charCount = document.getElementById('char-count');
        if (charCount) {
            const length = this.value.length;
            charCount.innerText = `${length} / 200 حرف`;
            charCount.style.color = length > 180 ? "red" : "#888";
        }
    });
}


function displayCartItems() {
    const container = document.getElementById('cart-items');
    const totalElement = document.getElementById('total-price');
    
    if (!container) return; 

    let total = 0;
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center;">السلة فارغة حالياً.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            container.innerHTML += `
                <div class="cart-item" style="display:flex; justify-content:space-between; background:#1f1f1f; padding:15px; margin-bottom:10px; border-radius:8px; border:1px solid #333;">
                    <span>${item.name}</span>
                    <strong style="color:#ff4757;">${item.price}$</strong>
                </div>
            `;
        });
    }
    if (totalElement) totalElement.innerText = total;
}

function clearCart() {
    if (confirm("هل أنت متأكد من رغبتك في تفريغ السلة؟")) {
        localStorage.removeItem('barhoumCart');
        cart = [];
        updateCartCount();
        if (document.getElementById('cart-items')) displayCartItems();
    }
}

if (document.getElementById('cart-items')) {
    displayCartItems();
}
function processFinalOrder(event) {
    event.preventDefault();

    const orderData = {
        name: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        phone: document.getElementById('phone').value,
        province: document.getElementById('province').value,
        address: document.getElementById('address').value,
        items: JSON.parse(localStorage.getItem('barhoumCart'))
    };

    console.log("تم استلام الطلب:", orderData);

    localStorage.removeItem('barhoumCart');
    window.location.href = 'success.html';
}
