function toggleCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.toggle('hidden');
  }
  
  function updateCartDrawer(cart) {
    const drawerContent = document.querySelector('.cart-drawer-content');
    if (!drawerContent) return;
  
    let html = `
      <div class="drawer-header">
        <h2>Your Cart</h2>
        <button class="close-drawer" onclick="toggleCartDrawer()">×</button>
      </div>
    `;
  
    if (cart.item_count === 0) {
      html += `<p class="empty-text">Your cart is empty.</p>`;
    } else {
      html += `<ul class="cart-items">`;
      cart.items.forEach(item => {
        html += `
          <li class="cart-item" data-key="${item.key}">
            <div class="item-image">
              <img src="${item.image}" alt="${item.title}" />
            </div>
            <div class="item-details">
              <p class="item-title">${item.product_title}</p>
              <div class="item-quantity-controls">
                <button class="qty-btn minus">−</button>
                <span class="item-qty">${item.quantity}</span>
                <button class="qty-btn plus">+</button>
              </div>
              <p class="item-price">${(item.line_price / 100).toFixed(2)} ${cart.currency}</p>
              <button class="remove-item">Remove</button>
            </div>
          </li>
        `;
      });
      html += `</ul>
        <div class="cart-summary">
          <p class="cart-total"><strong>Total:</strong> ${(cart.total_price / 100).toFixed(2)} ${cart.currency}</p>
          <a href="/checkout" class="btn checkout" style = "margin-left: 156px;
            background: black;
            color: white;
            text-underline-position: inherit;
            padding: 10px;
            border-radius: 11px;
            text-decoration: none;">Checkout</a>
          </div>
      `;
    }
  
    drawerContent.innerHTML = html;
  
    drawerContent.removeEventListener('click', handleDrawerActions);
    drawerContent.addEventListener('click', handleDrawerActions);
  }
  
  function handleDrawerActions(e) {
    const plus = e.target.closest('.qty-btn.plus');
    const minus = e.target.closest('.qty-btn.minus');
    const removeBtn = e.target.closest('.remove-item');
  
    if (plus || minus) {
      const itemEl = e.target.closest('.cart-item');
      const key = itemEl.dataset.key;
      const qtySpan = itemEl.querySelector('.item-qty');
      let newQty = parseInt(qtySpan.textContent);
      newQty = plus ? newQty + 1 : newQty - 1;
      if (newQty < 1) return;
      updateCartItemQty(key, newQty);
    } else if (removeBtn) {
      const key = removeBtn.closest('.cart-item').dataset.key;
      updateCartItemQty(key, 0);
    }
  }
  
  function updateCartItemQty(key, qty) {
    fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ id: key, quantity: qty })
    })
      .then(res => res.json())
      .then(updateCartDrawer)
      .catch(err => console.error("Cart update failed", err));
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("add-to-cart-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        fetch('/cart/add.js', {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        })
          .then(res => res.ok ? fetch('/cart.js') : Promise.reject('Add failed'))
          .then(res => res.json())
          .then(cart => {
            updateCartDrawer(cart);
            toggleCartDrawer();
          })
          .catch(err => {
            console.error(err);
            alert('Something went wrong.');
          });
      });
    }
  
   
    fetch('/cart.js')
      .then(res => res.json())
      .then(updateCartDrawer);
  });
 