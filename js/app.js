const books = [
  { id: 1, title: "Engineering Circuit Analysis", 
    price: 199, 
    img: "images/BEE.png",
    pdf: "pdf/CircuitAnalysis.pdf" },
  { id: 2, title: "Fundamentals of Electric Circuit", 
    price: 299, 
    img: "images/BEE1.png",
    pdf: "pdf/ElectricCircuit.pdf" },
  { id: 3, title: "The Three Musketeers", price: 249, img: "https://covers.openlibrary.org/b/id/8770696-L.jpg" },
  { id: 4, title: "Ecstasy", price: 149, img: "https://covers.openlibrary.org/b/id/10949258-L.jpg" },
  { id: 5, title: "The Girl Who Wasn't There", price: 199, img: "https://covers.openlibrary.org/b/id/10965352-L.jpg" }
];

const bookList = document.getElementById("book-list");
const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const closeCart = document.getElementById("closeCart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderBooks() {
  bookList.innerHTML = "";
  books.forEach(book => {
    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `
      <img src="${book.img}" alt="${book.title}">
      <h4>${book.title}</h4>
      <p>₹${book.price}</p>

      ${book.pdf ? 
        `<button onclick="window.open('${book.pdf}', '_blank')">Read Book</button>` 
        : ''
      }

      <button onclick="addToCart(${book.id})">Add to Cart</button>
    `;
    bookList.appendChild(div);
  });
}


function addToCart(id) {
  const book = books.find(b => b.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...book, qty: 1 });
  saveCart();
  alert(`${book.title} added to cart!`);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

checkoutBtn.onclick = () => {
  alert("Checkout successful!");
  cart = [];
  saveCart();
  renderCart();
};

closeCart.onclick = () => cartSidebar.classList.add("hidden");

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.textContent = `${item.title} x${item.qty}`;
    cartItems.appendChild(li);
  });
  cartTotal.textContent = total;
}

renderBooks();
renderCart();

document.getElementById("searchInput").addEventListener("keyup", function() {
  let query = this.value.toLowerCase();
  let books = document.querySelectorAll(".book");

  books.forEach(book => {
    let title = book.querySelector(".title").textContent.toLowerCase();
    let author = book.querySelector(".author").textContent.toLowerCase();

    if (title.includes(query) || author.includes(query)) {
      book.style.display = "block";
    } else {
      book.style.display = "none";
    }
  });
});
