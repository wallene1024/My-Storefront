// Product Data
const products = [
  {
    name: "SOARFIY 4800W",
    price: "₱2,299",
    img: "images/product1.jpg",
    link: "https://shopee.ph/SOARFIY-4800W-Water-Jet-High-Pressure-Washer-Portable-Car-Cleaner-Spray-Gun-220V-i.1058886993.28773345684?extraParams=%7B%22display_model_id%22%3A257456258426%7D"
  },
  {
    name: "Product 2",
    price: "₱350",
    img: "images/product2.jpg",
    link: "https://shopee.ph/product2?linkId=19902295"
  },
  {
    name: "Product 3",
    price: "₱1200",
    img: "images/product3.jpg",
    link: "https://shopee.ph/product3?linkId=19902295"
  },
  {
    name: "Product 4",
    price: "₱750",
    img: "images/product4.jpg",
    link: "https://shopee.ph/product4?linkId=19902295"
  }
];

// Render Products
const productGrid = document.getElementById('productGrid');

products.forEach((product, index) => {
  const card = document.createElement('div');
  card.classList.add('product-card');
  // Add a delay for scroll animation
  card.style.animationDelay = `${index * 0.1}s`;
  card.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <div class="product-overlay">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <a href="${product.link}" target="_blank">Buy Now</a>
    </div>
  `;
  productGrid.appendChild(card);
});

