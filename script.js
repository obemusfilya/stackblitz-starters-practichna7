let products = [
  { id: 1, name: "Ноутбук", price: 25000, category: "Електроніка", quantity: 5 },
  { id: 2, name: "Смартфон", price: 15000, category: "Електроніка", quantity: 8 },
  { id: 3, name: "Навушники", price: 1200, category: "Аксесуари", quantity: 0 },
  { id: 4, name: "Клавіатура", price: 1800, category: "Аксесуари", quantity: 12 },
  { id: 5, name: "Миша", price: 800, category: "Аксесуари", quantity: 0 },
  { id: 6, name: "Монітор", price: 7000, category: "Електроніка", quantity: 4 },
  { id: 7, name: "Принтер", price: 5500, category: "Техніка", quantity: 3 },
  { id: 8, name: "Флешка", price: 350, category: "Аксесуари", quantity: 20 }
];

const productsList = document.getElementById("products-list");
const cartList = document.getElementById("cart-list");
const totalValue = document.getElementById("total-value");
const cartCount = document.getElementById("cart-count");
const productForm = document.getElementById("product-form");

let cart = [];
let currentCategory = "Усі";
let nextId = 9;

function renderProducts() {
  productsList.innerHTML = "";

  let filteredProducts = products.filter(product => {
      return currentCategory === "Усі" ||
          product.category === currentCategory;
  });

  filteredProducts.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("product-card");

      if (product.quantity === 0) {
          card.classList.add("out-of-stock");
      }

      const name = document.createElement("h3");
      name.textContent = product.name;

      const price = document.createElement("p");
      price.textContent = "Ціна: " + product.price + " грн";

      const category = document.createElement("p");
      category.textContent = "Категорія: " + product.category;

      const quantity = document.createElement("p");
      quantity.textContent = "Кількість: " + product.quantity;

      const button = document.createElement("button");
      button.textContent = "Додати в кошик";
      button.dataset.id = product.id;
      button.classList.add("add-to-cart");

      if (product.quantity === 0) {
          button.disabled = true;
          button.textContent = "Немає в наявності";
      }

      card.append(name, price, category, quantity, button);
      productsList.appendChild(card);
  });

  updateTotal();
}

function updateTotal() {
  let total = 0;

  products.forEach(product => {
      total += product.price * product.quantity;
  });

  totalValue.textContent = total.toLocaleString("uk-UA") + " грн";
}

productsList.addEventListener("click", function(event) {
  if (event.target.classList.contains("add-to-cart")) {
      const id = Number(event.target.dataset.id);

      const product = products.find(item => item.id === id);

      if (!product || product.quantity <= 0) {
          return;
      }

      const cartItem = cart.find(item => item.id === id);

      if (cartItem) {
          if (cartItem.quantity < product.quantity) {
              cartItem.quantity++;
          } else {
              alert("Більше товарів немає на складі!");
              return;
          }
      } else {
          cart.push({
              id: product.id,
              name: product.name,
              price: product.price,
              quantity: 1
          });
      }

      renderCart();
  }
});

function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
      cartList.textContent = "Кошик порожній.";
  }

  let count = 0;

  cart.forEach(item => {
      count += item.quantity;

      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");

      const info = document.createElement("span");
      info.textContent = item.name + " — " +
          item.price + " грн × " + item.quantity;

      const removeButton = document.createElement("button");
      removeButton.textContent = "Видалити";
      removeButton.dataset.id = item.id;
      removeButton.classList.add("remove-from-cart");

      cartItem.append(info, removeButton);
      cartList.appendChild(cartItem);
  });

  cartCount.textContent = count;
}

cartList.addEventListener("click", function(event) {
  if (event.target.classList.contains("remove-from-cart")) {
      const id = Number(event.target.dataset.id);

      cart = cart.filter(item => item.id !== id);

      renderCart();
  }
});

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
  button.addEventListener("click", function() {
      currentCategory = button.dataset.category;

      filterButtons.forEach(btn => {
          btn.classList.remove("active");
      });

      button.classList.add("active");

      renderProducts();
  });
});

productForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("product-name").value.trim();
  const price = Number(document.getElementById("product-price").value);
  const category = document.getElementById("product-category").value;
  const quantity = Number(document.getElementById("product-quantity").value);

  if (!name || price <= 0 || quantity < 0) {
      alert("Перевірте правильність введених даних!");
      return;
  }

  const newProduct = {
      id: nextId++,
      name: name,
      price: price,
      category: category,
      quantity: quantity
  };

  products.push(newProduct);

  productForm.reset();

  currentCategory = "Усі";

  filterButtons.forEach(button => {
      button.classList.remove("active");

      if (button.dataset.category === "Усі") {
          button.classList.add("active");
      }
  });

  renderProducts();

  alert("Новий товар успішно додано!");
});

renderProducts();
renderCart();