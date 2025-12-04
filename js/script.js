(function(){
  const CART_KEY = 'lp_cart';
  function loadCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
  function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); }
  function addItem(item){
    const cart = loadCart();
    cart.push(item);
    saveCart(cart);
    updateCartUI();
  }
  function updateCartUI(){
    const cart = loadCart();
    const list = document.getElementById('carrito');
    const totalEl = document.getElementById('total');
    if(!list || !totalEl) return;
    list.innerHTML = '';
    let total = 0;
    cart.forEach((it, idx) => {
      const li = document.createElement('li');
      li.textContent = `${it.plato} — S/${it.precio.toFixed(2)}`;
      const rem = document.createElement('button');
      rem.textContent = 'Quitar';
      rem.className = 'small-btn';
      rem.addEventListener('click', () => { removeItem(idx); });
      li.appendChild(rem);
      list.appendChild(li);
      total += it.precio;
    });
    totalEl.textContent = total.toFixed(2);
  
  }
  function removeItem(i){
    const cart = loadCart();
    cart.splice(i,1);
    saveCart(cart);
    updateCartUI();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.agregar').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const plato = btn.dataset.plato;
        const precio = parseFloat(btn.dataset.precio);
        addItem({plato, precio});

        alert(`${plato} agregado al carrito`);
      });
    });
    updateCartUI();
  });

  window.lpCart = { loadCart, saveCart, addItem, removeItem };
})();
