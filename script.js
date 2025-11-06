let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price) {
  const item = cart.find(p => p.name === name);
  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`Đã thêm ${name} vào giỏ hàng!`);
}

function loadCart() {
  const tbody = document.querySelector('#cart-table tbody');
  tbody.innerHTML = '';
  let total = 0;

  cart.forEach((p, i) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${p.name}</td>
      <td>${p.price.toLocaleString()}₫</td>
      <td>
        <button onclick="changeQty(${i}, -1)">-</button>
        ${p.qty}
        <button onclick="changeQty(${i}, 1)">+</button>
      </td>
      <td>${(p.price * p.qty).toLocaleString()}₫</td>
      <td><button onclick="removeItem(${i})">X</button></td>
    `;
    tbody.appendChild(row);
    total += p.price * p.qty;
  });

  document.getElementById('total').textContent = `Tổng cộng: ${total.toLocaleString()}₫`;
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
}

function displayAllProducts() {
  const list = document.getElementById('product-list');
  const sampleProducts = [
    { name: 'Tã Merries L48', price: 360000, img: 'https://cdn.tgdd.vn/Products/Images/3385/250064/ta-merries-quan-l48-2.jpg' },
    { name: 'Sữa Pediasure 850g', price: 870000, img: 'https://cdn.tgdd.vn/Products/Images/7078/242142/bhx-sua-pediasure-850g.jpg' },
    { name: 'Khăn ướt Mamamy 100 tờ', price: 45000, img: 'https://cdn.tgdd.vn/Products/Images/2386/250066/khau-uot-mamamy-2.jpg' },
  ];
  sampleProducts.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>Giá: ${p.price.toLocaleString()}₫</p>
      <button onclick="addToCart('${p.name}', ${p.price})">Thêm vào giỏ</button>
    `;
    list.appendChild(div);
  });
}
