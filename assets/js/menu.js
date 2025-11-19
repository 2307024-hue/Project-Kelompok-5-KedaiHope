feather.replace();

let cart = [];
const cartIcon = document.getElementById('shopping-cart');
const cartCount = document.createElement('span');
cartCount.classList.add('cart-count');
cartIcon.style.position = 'relative';
cartIcon.appendChild(cartCount);

const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const closeCart = document.getElementById('close-cart');
const paymentModal = document.getElementById('payment-modal');
const donePayment = document.getElementById('done-payment');
const thanksModal = document.getElementById('thanks-modal');

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const li = document.createElement('li');
    li.classList.add('cart-item');
    li.innerHTML = `
      <span>${item.name}</span>
      <div class="cart-controls">
        <button class="qty-btn minus" data-index="${index}">-</button>
        <span class="qty">${item.quantity}</span>
        <button class="qty-btn plus" data-index="${index}">+</button>
        <span class="item-price">Rp ${(item.price * item.quantity).toLocaleString()}</span>
        <button class="remove-btn" data-index="${index}">Hapus</button>
      </div>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = 'Rp ' + total.toLocaleString();
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.style.display = cart.length > 0 ? 'flex' : 'none';

  document.querySelectorAll('.plus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.dataset.index;
      cart[index].quantity++;
      updateCart();
    });
  });

  document.querySelectorAll('.minus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.dataset.index;
      if (cart[index].quantity > 1) cart[index].quantity--;
      else cart.splice(index, 1);
      updateCart();
    });
  });

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.dataset.index;
      cart.splice(index, 1);
      updateCart();
    });
  });
}

document.querySelectorAll('.buy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.menu-card');
    const name = card.querySelector('h4').textContent;
    const priceText = card.querySelector('.price').textContent.replace('Rp ', '').replace('.', '');
    const price = parseInt(priceText);

    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity++;
    else cart.push({ name, price, quantity: 1 });
    updateCart();
  });
});

cartIcon.addEventListener('click', (e) => {
  e.preventDefault();
  cartModal.style.display = 'flex';
});

closeCart.addEventListener('click', () => {
  cartModal.style.display = 'none';
});

checkoutBtn.addEventListener('click', () => {
  cartModal.style.display = 'none';
  paymentModal.style.display = 'flex';
});

donePayment.addEventListener('click', () => {
  paymentModal.style.display = 'none';
  thanksModal.style.display = 'flex';
  setTimeout(() => {
    thanksModal.style.display = 'none';
    cart = [];
    updateCart();
  }, 3000);
});

// Tombol Kategori
const btnMinuman = document.getElementById('btn-minuman');
const btnMakanan = document.getElementById('btn-makanan');

const minuman = document.getElementById('minuman');
const makanan = document.getElementById('makanan');

// Event tombol
btnMinuman.addEventListener('click', () => {
  btnMinuman.classList.add('active');
  btnMakanan.classList.remove('active');

  minuman.classList.remove('hidden');
  makanan.classList.add('hidden');
});

btnMakanan.addEventListener('click', () => {
  btnMakanan.classList.add('active');
  btnMinuman.classList.remove('active');

  makanan.classList.remove('hidden');
  minuman.classList.add('hidden');
});
