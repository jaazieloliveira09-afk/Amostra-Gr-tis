

// ==========================================
// CONFIGURAÇÕES DA LOJA
// ==========================================

const STORE = {
  name: "Minha Loja",
  whatsapp: "5594988171056"
};

const CART_STORAGE_KEY = "catalogCart_v1";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});


// ==========================================
// PRODUTOS
// Edite esta lista para cadastrar seus produtos
// ==========================================

const products = [
  {
    id: 1,
    name: "Camiseta Básica",
    category: "Roupas",
    price: 49.90,
    image: "fotos/aa.jpg",
    description: ""
  },
  {
    id: 2,
    name: "Tênis Casual",
    category: "Calçados",
    price: 129.90,
    image: "fotos/bb.webp",
    description: ""
  },
  {
    id: 3,
    name: "Relógio Masculino",
    category: "Acessórios",
    price: 89.90,
    image: "fotos/cc.webp",
    description: ""
  },
  {
    id: 4,
    name: "Bolsa Feminina",
    category: "Acessórios",
    price: 99.90,
    image: "fotos/dd.webp",
    description: ""
  },
  {
    id: 5,
    name: "Calça Jeans",
    category: "Roupas",
    price: 119.90,
    image: "fotos/ee.webp",
    description: ""
  },
  {
    id: 6,
    name: "Sandália",
    category: "Calçados",
    price: 69.90,
    image: "fotos/ff.webp",
    description: ""
  },
  
  {
    id: 7,
    name: "Camisa verde",
    category: "Roupas",
    price: 30.00,
    image: "fotos/gg.webp",
    description: ""
  
  },
    
  {
    id: 8,
    name: "Tênis",
    category: "Calçados",
    price: 54.00,
    image: "fotos/hh.webp",
    description: ""
  
  
  },
  {
    id: 9,
    name: "Bolsa azul",
    category: "Acessórios",
    price: 66.60,
    image: "fotos/ii.webp",
    description: ""
  
  
    },
  {
    id: 10,
    name: "Camisa social",
    category: "Roupas",
    price: 115.00,
    image: "fotos/jj.webp",
    description: ""
  
  
    },
  {
    id: 11,
    name: "Chinelo",
    category: "Calçados",
    price: 40.90,
    image: "fotos/kk.webp",
    description: ""
  
  
  },
  {
    id: 12,
    name: "Relógio infantil",
    category: "Acessórios",
    price: 37.00,
    image: "fotos/ll.webp",
    description: ""
  
  
  },
  {
    id: 13,
    name: "Sandália",
    category: "Calçados",
    price: 69.90,
    image: "https://placehold.co/600x600?text=Sandalia",
    description: ""
    
  },
  {
    id: 14,
    name: "Sandália",
    category: "Calçados",
    price: 69.90,
    image: "https://placehold.co/600x600?text=Sandalia",
    description: ""
    
},
{
  id: 15,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 16,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 17,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 18,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 19,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 20,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 21,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 22,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 23,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 24,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 25,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  
},
{
  id: 26,
  name: "Sandália",
  category: "Calçados",
  price: 69.90,
  image: "https://placehold.co/600x600?text=Sandalia",
  description: ""
  }
  
  
];


// ==========================================
// ELEMENTOS DA PÁGINA
// ==========================================

const storeName = document.getElementById("storeName");
const footerStoreName = document.getElementById("footerStoreName");
const currentYear = document.getElementById("currentYear");

const headerWhatsapp = document.getElementById("headerWhatsapp");
const bottomWhatsapp = document.getElementById("bottomWhatsapp");

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const categoriesContainer = document.getElementById("categories");
const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const emptyState = document.getElementById("emptyState");

const openCartButton = document.getElementById("openCart");
const closeCartButton = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartFooter = document.getElementById("cartFooter");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const continueShoppingButton = document.getElementById("continueShopping");


// ==========================================
// PAGINAÇÃO
// ==========================================

const PRODUCTS_PER_PAGE = 6;
let currentPage = 1;

const paginationContainer = document.createElement("nav");

paginationContainer.className = "pagination";
paginationContainer.setAttribute("aria-label", "Páginas de produtos");

productGrid.insertAdjacentElement("afterend", paginationContainer);


// ==========================================
// ESTADO DA LOJA
// ==========================================

let selectedCategory = "Todos";
let searchTerm = "";
let sortOrder = "featured";


// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function formatPrice(value) {
  return currency.format(value);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function getWhatsappLink() {
  const phone = STORE.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${phone}`;
}


// ==========================================
// CONFIGURAÇÃO VISUAL DA LOJA
// ==========================================

function setupStore() {
  if (storeName) {
    storeName.textContent = STORE.name;
  }

  if (footerStoreName) {
    footerStoreName.textContent = STORE.name;
  }

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  const whatsappLink = getWhatsappLink();

  [headerWhatsapp, bottomWhatsapp].forEach(link => {
    if (link) {
      link.href = whatsappLink;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
}


// ==========================================
// CARRINHO E ARMAZENAMENTO
// ==========================================

function loadCart() {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY)
    );

    if (!Array.isArray(savedCart)) {
      return [];
    }

    return savedCart
      .map(item => ({
        productId: Number(item.productId),
        quantity: Math.floor(Number(item.quantity))
      }))
      .filter(item =>
        getProduct(item.productId) &&
        Number.isFinite(item.quantity) &&
        item.quantity >= 1
      );

  } catch (error) {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart)
    );
  } catch (error) {
    console.warn("Não foi possível salvar o carrinho.");
  }
}

function addToCart(id) {
  const product = getProduct(id);

  if (!product) return;

  const existingItem = cart.find(
    item => item.productId === product.id
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      productId: product.id,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  openCart();
}

function updateQuantity(id, change) {
  const item = cart.find(
    item => item.productId === Number(id)
  );

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(
      cartItem => cartItem.productId !== Number(id)
    );
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(
    item => item.productId !== Number(id)
  );

  saveCart();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.productId);

    return total + (product.price * item.quantity);
  }, 0);
}

function getCartQuantity() {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}


// ==========================================
// COMPRAR PRODUTO PELO WHATSAPP
// ==========================================

function buyProductWhatsApp(id) {
  const product = getProduct(id);

  if (!product) return;

  const phone = STORE.whatsapp.replace(/\D/g, "");

  if (!phone || phone === "5594999999999") {
    alert(
      "Configure o número de WhatsApp da loja no arquivo main.js antes de receber pedidos."
    );

    return;
  }

  const message =
    `Olá! Tenho interesse neste produto da ${STORE.name}.\n\n` +
    `*Produto:* ${product.name}\n` +
    `*Preço:* ${formatPrice(product.price)}\n` +
    `*Quantidade:* 1 unidade\n\n` +
    `Gostaria de saber mais sobre a disponibilidade.`;

  const whatsappURL =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
}


// ==========================================
// PAGINAÇÃO DOS PRODUTOS
// ==========================================


function renderPagination(totalPages) {
  paginationContainer.innerHTML = "";

  if (totalPages <= 1) return;

  function createButton(label, page, disabled = false, active = false) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = label;
    button.disabled = disabled;

    if (active) {
      button.classList.add("active");
      button.setAttribute("aria-current", "page");
    }

    button.addEventListener("click", () => {
      currentPage = page;
      renderProducts();

      const catalog = document.getElementById("catalogo");

      if (catalog) {
        catalog.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });

    paginationContainer.appendChild(button);
  }

  createButton(
    "Anterior",
    currentPage - 1,
    currentPage === 1
  );

  // Mostrar somente 3 páginas por vez
  let startPage = Math.max(1, currentPage - 1);
  let endPage = Math.min(totalPages, startPage + 2);

  // Ajustar quando estiver próximo do final
  startPage = Math.max(1, endPage - 2);

  for (let page = startPage; page <= endPage; page++) {
    createButton(
      page,
      page,
      false,
      page === currentPage
    );
  }

  createButton(
    "Próxima",
    currentPage + 1,
    currentPage === totalPages
  );
}


// ==========================================
// EXIBIÇÃO DOS PRODUTOS
// ==========================================

function renderProducts() {
  let filteredProducts = [...products];

  // FILTRAR POR CATEGORIA

  if (selectedCategory !== "Todos") {
    filteredProducts = filteredProducts.filter(
      product => product.category === selectedCategory
    );
  }

  // BUSCAR PRODUTOS

  if (searchTerm) {
    filteredProducts = filteredProducts.filter(product => {
      const text = (
        product.name + " " +
        product.category + " " +
        product.description
      ).toLowerCase();

      return text.includes(searchTerm);
    });
  }

  // ORDENAR PRODUTOS

  if (sortOrder === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sortOrder === "name") {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name, "pt-BR")
    );
  }

  productGrid.innerHTML = "";

  if (productCount) {
    productCount.textContent =
      `${filteredProducts.length} produto(s)`;
  }

  // NENHUM PRODUTO ENCONTRADO

  if (filteredProducts.length === 0) {
    emptyState.hidden = false;
    paginationContainer.innerHTML = "";
    return;
  }

  emptyState.hidden = true;

  // CALCULAR PAGINAÇÃO

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  currentPage = Math.min(currentPage, totalPages);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const productsToShow = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  renderPagination(totalPages);

  // MOSTRAR SOMENTE OS PRODUTOS DA PÁGINA ATUAL

  productsToShow.forEach(product => {
    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
     
<div class="product-image">
  <img
    src="${escapeHTML(product.image)}"
    alt="${escapeHTML(product.name)}"
    loading="lazy"
    class="product-photo"
  >
</div>


      <div class="product-info">

        <span class="product-category">
          ${escapeHTML(product.category)}
        </span>

        <h3>${escapeHTML(product.name)}</h3>

        <p>${escapeHTML(product.description)}</p>

        <div class="product-bottom">
          <strong>${formatPrice(product.price)}</strong>
        </div>

        <div class="product-actions">

          <button
            class="buy-now-button"
            type="button"
          >
            Comprar
          </button>

          <button
            class="add-cart-button"
            type="button"
          >
            Carrinho
          </button>

        </div>

      </div>
    `;

    // BOTÃO COMPRAR

    card.querySelector(".buy-now-button")
      .addEventListener("click", () => {
        buyProductWhatsApp(product.id);
      });

    // BOTÃO CARRINHO

    card.querySelector(".add-cart-button")
      .addEventListener("click", () => {
        addToCart(product.id);
      });

    productGrid.appendChild(card);
  });
}


// ==========================================
// CATEGORIAS
// ==========================================

function renderCategories() {
  const categories = [
    "Todos",
    ...new Set(products.map(product => product.category))
  ];

  categoriesContainer.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");

    button.type = "button";

    button.className =
      category === selectedCategory
        ? "category active"
        : "category";

    button.textContent = category;

    button.addEventListener("click", () => {
      selectedCategory = category;
      currentPage = 1;

      renderCategories();
      renderProducts();
    });

    categoriesContainer.appendChild(button);
  });
}


// ==========================================
// EXIBIÇÃO DO CARRINHO
// ==========================================

function renderCart() {
  const totalQuantity = getCartQuantity();
  const total = getCartTotal();

  cartCount.textContent = totalQuantity;
  cartCount.hidden = totalQuantity === 0;

  cartTotal.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p>Seu carrinho está vazio.</p>
        <span>Adicione produtos para continuar.</span>
      </div>
    `;

    cartFooter.hidden = true;
    checkoutButton.disabled = true;

    return;
  }

  cartFooter.hidden = false;
  checkoutButton.disabled = false;

  cartItemsContainer.innerHTML = cart.map(item => {
    const product = getProduct(item.productId);

    if (!product) return "";

    const subtotal = product.price * item.quantity;

    return `
      <div class="cart-item">

        <div class="cart-item-image">
          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
          >
        </div>

        <div class="cart-item-info">

          <h3>${escapeHTML(product.name)}</h3>

          <p class="cart-item-price">
            ${formatPrice(product.price)}
          </p>

          <strong>
            Subtotal: ${formatPrice(subtotal)}
          </strong>

          <div class="cart-item-controls">

            <div class="quantity-control">

              <button
                type="button"
                data-action="decrease"
                data-id="${product.id}"
                aria-label="Diminuir quantidade"
              >−</button>

              <span>${item.quantity}</span>

              <button
                type="button"
                data-action="increase"
                data-id="${product.id}"
                aria-label="Aumentar quantidade"
              >+</button>

            </div>

            <button
              type="button"
              class="remove-item"
              data-action="remove"
              data-id="${product.id}"
            >
              Remover
            </button>

          </div>

        </div>
      </div>
    `;
  }).join("");
}


// ==========================================
// EVENTOS DOS CONTROLES DO CARRINHO
// ==========================================

cartItemsContainer.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "increase") {
    updateQuantity(id, 1);
  }

  if (action === "decrease") {
    updateQuantity(id, -1);
  }

  if (action === "remove") {
    removeFromCart(id);
  }
});


// ==========================================
// ABRIR E FECHAR CARRINHO
// ==========================================

function openCart() {
  cartOverlay.classList.add("active");
  cartDrawer.classList.add("active");

  cartDrawer.removeAttribute("inert");
  cartDrawer.setAttribute("aria-hidden", "false");

  document.body.classList.add("cart-open");

  closeCartButton.focus();
}

function closeCart() {
  cartOverlay.classList.remove("active");
  cartDrawer.classList.remove("active");

  cartDrawer.setAttribute("inert", "");
  cartDrawer.setAttribute("aria-hidden", "true");

  document.body.classList.remove("cart-open");

  openCartButton.focus();
}

openCartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
continueShoppingButton.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    cartDrawer.classList.contains("active")
  ) {
    closeCart();
  }
});


// ==========================================
// FINALIZAR PEDIDO PELO WHATSAPP
// ==========================================

function checkoutWhatsApp() {
  if (cart.length === 0) return;

  const phone = STORE.whatsapp.replace(/\D/g, "");

  if (!phone || phone === "5594999999999") {
    alert(
      "Configure o número de WhatsApp da loja no arquivo main.js antes de receber pedidos."
    );

    return;
  }

  let message =
    `Olá! Gostaria de fazer um pedido na ${STORE.name}.\n\n`;

  cart.forEach(item => {
    const product = getProduct(item.productId);

    if (!product) return;

    const subtotal = product.price * item.quantity;

    message +=
      `*${product.name}*\n` +
      `Quantidade: ${item.quantity}\n` +
      `Preço unitário: ${formatPrice(product.price)}\n` +
      `Subtotal: ${formatPrice(subtotal)}\n\n`;
  });

  message +=
    `*Total dos produtos: ${formatPrice(getCartTotal())}*\n\n` +
    `Gostaria de confirmar a disponibilidade e combinar a entrega ou retirada.`;

  const whatsappURL =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

checkoutButton.addEventListener("click", checkoutWhatsApp);


// ==========================================
// BUSCA E ORDENAÇÃO
// ==========================================

searchInput.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();

  currentPage = 1;

  renderProducts();
});

sortSelect.addEventListener("change", event => {
  sortOrder = event.target.value;

  currentPage = 1;

  renderProducts();
});


// ==========================================
// INICIALIZAÇÃO
// ==========================================

function initializeStore() {
  setupStore();
  renderCategories();
  renderProducts();
  renderCart();
}

initializeStore();


/* ==========================================
   VISUALIZADOR DE IMAGENS
========================================== */

const imageLightbox = document.createElement("div");

imageLightbox.className = "image-lightbox";

imageLightbox.innerHTML = `
  <button class="image-lightbox-close" type="button" aria-label="Fechar">
    &times;
  </button>
  <img src="" alt="Imagem ampliada do produto">
`;

document.body.appendChild(imageLightbox);

const lightboxImage = imageLightbox.querySelector("img");
const closeLightbox = imageLightbox.querySelector(".image-lightbox-close");

// Abrir imagem ao clicar
document.addEventListener("click", (event) => {
  const photo = event.target.closest(".product-photo");

  if (!photo) return;

  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;

  imageLightbox.classList.add("active");
  document.body.style.overflow = "hidden";
});

// Fechar ao clicar no fundo ou no X
imageLightbox.addEventListener("click", (event) => {
  if (
    event.target === imageLightbox ||
    event.target === closeLightbox
  ) {
    imageLightbox.classList.remove("active");
    document.body.style.overflow = "";
    lightboxImage.src = "";
  }
});

// Fechar com a tecla ESC
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    imageLightbox.classList.remove("active");
    lightboxImage.src = "";
  }
});
