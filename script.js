const cartProducts = JSON.parse(localStorage.getItem("savedProducts")) || [];

const cartElement = document.querySelector(".cart-element");
const cartValue = document.querySelector(".cart-value");

let cartQuantity = Number(localStorage.getItem("cartQuantity")) || 0;
cartValue.innerHTML = cartQuantity;

const ordersList = JSON.parse(localStorage.getItem("ordersList")) || [];
const ordersValueElement = (document.querySelector(
  ".orders-value"
).textContent = ordersList.length);

function renderproducts() {
  products.forEach((value) => {
    const productCont = document.createElement("div");
    productCont.classList.add("product");

    const productHeader = document.createElement("div");
    productHeader.classList.add("product-header");

    const productName = document.createElement("div");
    productName.classList.add("product-name");
    productName.textContent = value.name;

    const ratingCont = document.createElement("div");
    ratingCont.classList.add("rating-cont");

    const ratingImg = document.createElement("img");
    ratingImg.classList.add("rating-img");
    ratingImg.src = handleStarsImgs(value.rating.stars);
    ratingImg.alt = "rating";

    const ratingCoutns = document.createElement("div");
    ratingCoutns.classList.add("rating-counts");
    ratingCoutns.textContent = value.rating.count;

    ratingCont.append(ratingImg, ratingCoutns);
    productHeader.append(ratingCont, productName);

    productImgcont = document.createElement("a");
    productImgcont.href = `product.html?id=${value.id}`;
    const productImg = document.createElement("img");
    productImg.classList.add("product-img");
    productImg.src = value.image;
    productImg.alt = "Image";
    productImgcont.append(productImg);

    const productFooter = document.createElement("div");
    productFooter.classList.add("product-footer");

    const priceQuantity = document.createElement("div");
    priceQuantity.classList.add("price-quantity");

    const price = document.createElement("div");
    price.classList.add("price");
    price.textContent = `$${value.priceCents / 100}`;

    // select container
    const selectDivCont = document.createElement("div");
    const select = document.createElement("select");
    select.classList.add("select");
    for (let i = 1; i <= 5; i++) {
      const option = document.createElement("option");
      option.textContent = i;
      option.value = i;
      select.append(option);
    }
    selectDivCont.append(select);
    priceQuantity.append(price, selectDivCont);

    const addToCartBtn = document.createElement("button");
    addToCartBtn.classList.add("add-to-cart-btn");
    addToCartBtn.textContent = "Add To Cart";

    productFooter.append(priceQuantity, addToCartBtn);
    productCont.append(productImgcont, productHeader, productFooter);

    const productsCont =
      document.querySelector(".products-cont") || document.createElement("div");
    productsCont.append(productCont);

    // -------- Add To Cart Handle Click --------
    addToCartBtn.addEventListener("click", () => {
      cartQuantity += Number(select.value);
      localStorage.setItem("cartQuantity", JSON.stringify(cartQuantity));
      cartValue.innerHTML = cartQuantity;
      const newProduct = {
        id: value.id,
        image: value.image,
        name: value.name,
        price: value.priceCents / 100,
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
    });
  });
}
function handleStarsImgs(stars) {
  if (stars === 5) return "images/ratings/rating-50.png";
  else if (stars === 4.5) return "images/ratings/rating-45.png";
  else if (stars === 4) return "images/ratings/rating-40.png";
  else if (stars === 3.5) return "images/ratings/rating-35.png";
  else if (stars === 3) return "images/ratings/rating-30.png";
  return "images/ratings/rating-0.png";
}
renderproducts();
