const cartProducts = JSON.parse(localStorage.getItem("savedProducts")) || [];
let cartQuantity = Number(localStorage.getItem("cartQuantity")) || 0;
document.querySelector(".cart-value").textContent = cartQuantity;
const ordersList = JSON.parse(localStorage.getItem("ordersList")) || [];
const ordersValueElement = (document.querySelector(
  ".orders-value"
).textContent = ordersList.length);

// ------ URL PARAMS ------
const search = new URLSearchParams(window.location.search);
const productId = search.get("id");
const product = products.find((item) => {
  return item.id === productId;
});

const productPageCont = document.createElement("div");
productPageCont.classList.add("product-page-cont");
const productPageImg = document.createElement("img");
productPageImg.classList.add("product-page-img");
productPageImg.src = product.image;
productPageImg.alt = product.name;
const productPageInfo = document.createElement("div");
productPageInfo.classList.add("product-page-info");
productPageInfo.innerHTML = `
  <div class= "title">${product.name}</div>
  <div class="rating">
  <div class="rating-stars-cont">
    <img src="${handleStarsImgs(
      product.rating.stars
    )}" alt="rating" class="rating-img">
  </div>
  <span class="rating-count">${product.rating.count} ratings</span>
  </div>
  <section class="price-section">
    <div class="price"><sup>USD</sup> ${(product.priceCents / 100).toFixed(
      2
    )}</div>
    <div class="free">FREE Returns</div>
  </section>
  <div class="icons">
    <ul>
      <li>
        <img src="images/icons/cash-on-delivery.png" />
      </li>
      <li>Cash on delivery</li>
    </ul>
    <ul>
      <li>
        <img src="images/icons/returnable.png" />
      </li>
      <li>15 days Returnable</li>
    </ul>
    <ul>
      <li>
        <img src="images/icons/free-delivery.png" />
      </li>
      <li>Free delivery</li>
    </ul>
    <ul>
      <li>
        <img src="images/icons/fullfilled-by-shopora.png" />
      </li>
      <li>Fulfilled by Shopora</li>
    </ul>
    <ul>
      <li>
        <img src="images/icons/secure-transaction.png" />
      </li>
      <li>Secure transaction</li>
    </ul>
  </div>  
  <h3>About This item</h3>
  <p>${product.description}</p>
`;

const selectDivCont = document.createElement("div");
selectDivCont.classList.add("quantity-select-cont");
const select = document.createElement("select");
select.classList.add("select");
select.id = "quantity";
for (let i = 1; i <= 5; i++) {
  const option = document.createElement("option");
  option.textContent = i;
  option.value = i;
  select.append(option);
}
const quantityLable = document.createElement("label");
quantityLable.textContent = "Quantity: ";
quantityLable.for = "quantity";

selectDivCont.append(quantityLable, select);
const productPageCartBtn = document.createElement("button");
productPageCartBtn.classList.add("add-to-cart-btn");
productPageCartBtn.textContent = "Add To Cart";
productPageCartBtn.addEventListener("click", () => {
  const newProduct = {
    id: product.id,
    image: product.image,
    name: product.name,
    price: product.priceCents / 100,
    quantity: Number(select.value),
  };
  const productExist = cartProducts.find(
    (product) => product.id === newProduct.id
  );
  if (productExist) {
    // Exist in the Array
    productExist.quantity += Number(select.value);
  } else {
    // not Exist in the array
    cartProducts.push(newProduct);
  }
  localStorage.setItem("savedProducts", JSON.stringify(cartProducts));

  cartQuantity += Number(select.value);
  localStorage.setItem("cartQuantity", cartQuantity);
  document.querySelector(".cart-value").textContent = cartQuantity;
});
const purchase = document.createElement("div");
purchase.classList.add("purchase");
purchase.innerHTML = `
  <div class="price"><sup>USD</sup> ${(product.priceCents / 100).toFixed(
    2
  )}</div>
  <p>
    <span class="free">FREE Returns</span><br /><span class="free"
      >FREE delivery
    </span>
    <br />
    Friday, 27 July
  </p>
  <div class="delivery-cont">
      <img src="images/icons/location-icon.png" alt="location-icon">
      <p>deliver to Egypt</p>
  </div>
  <p class="stock">In Stock</p>
`;

purchase.append(selectDivCont, productPageCartBtn);
productPageCont.append(productPageImg, productPageInfo, purchase);
document.body.append(productPageCont);

function handleStarsImgs(stars) {
  if (stars === 5) return "images/ratings/rating-50.png";
  else if (stars === 4.5) return "images/ratings/rating-45.png";
  else if (stars === 4) return "images/ratings/rating-40.png";
  else if (stars === 3.5) return "images/ratings/rating-35.png";
  else if (stars === 3) return "images/ratings/rating-30.png";
  return "images/ratings/rating-0.png";
}
