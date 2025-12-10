let deliveryDate = localStorage.getItem("deliveryDate") || "Friday August 22";
let shippingCost = Number(localStorage.getItem("shippingCost")) || 0;

function renderCartProducts() {
  // -------- Render Cart Products --------
  const cartPageCont = document.querySelector(".cart-page-cont");
  cartPageCont.innerHTML = "";

  const checkout = document.createElement("div");
  checkout.classList.add("checkout");
  checkout.textContent = `Shopping Cart (${cartQuantity} items)`;

  const deliveryDateCont = document.createElement("div");
  deliveryDateCont.classList.add("delivery-date");
  deliveryDateCont.textContent = `Delivery date: ${deliveryDate}`;

  const allCartsCont = document.createElement("div");
  allCartsCont.classList.add("all-carts-cont");

  cartProducts.forEach((product) => {
    const cartCont = document.createElement("div");
    cartCont.classList.add("cart-cont");

    const cartDetails = document.createElement("div");
    cartDetails.classList.add("cart-details");

    const cartImg = document.createElement("img");
    cartImg.classList.add("cart-img");
    cartImg.alt = "cart Img";
    cartImg.src = product.image;

    const productInfo = document.createElement("div");
    productInfo.classList.add("product-info");

    const cName = document.createElement("div");
    cName.textContent = product.name;
    cName.style.fontWeight = "bold";

    const cPrice = document.createElement("div");
    cPrice.textContent = `$${product.price}`;
    cPrice.style.fontWeight = "bold";

    const cQuantity = document.createElement("div");
    cQuantity.textContent = "Quantity: ";

    const cQuantityValueCont = document.createElement("span");
    cQuantityValueCont.classList.add("quantity-cont");

    let cQuantityValue = document.createElement("div");
    cQuantityValue.classList.add("quantity-value");
    cQuantityValue.textContent = product.quantity;

    const cQuantityDec = document.createElement("div");
    cQuantityDec.classList.add("quantity-dec-inc");
    cQuantityDec.textContent = "-";
    cQuantityDec.addEventListener("click", () => {
      product.quantity--;
      cartQuantity--;

      // ---- Update Value In Local Storage -------
      localStorage.setItem("savedProducts", JSON.stringify(cartProducts));
      localStorage.setItem("cartQuantity", JSON.stringify(cartQuantity));

      // ----- render in checkout / cart / cart quantity / items
      checkout.textContent = `Shopping Cart (${cartQuantity} items)`;
      cQuantityValue.textContent = product.quantity;
      cartValue.innerHTML = cartQuantity;
      items.textContent = `Items(${cartQuantity}):`;

      // ------ render in Order Summary Update Price ------
      let itemsPriceUpdate = calcItemsPrice();
      itemsValue.textContent = `$${itemsPriceUpdate.toFixed(2)}`;
      totalBeforeTaxValue.textContent = `$${itemsPriceUpdate.toFixed(2)}`;
      let taxPriceUpdate = itemsPriceUpdate * 0.1;
      taxValue.textContent = `$${taxPriceUpdate.toFixed(2)}`;
      orderTotalValue.textContent = `$${(
        taxPriceUpdate + itemsPriceUpdate
      ).toFixed(2)}`;

      if (product.quantity == 0) {
        cartProducts.splice(product, 1);
        localStorage.setItem("savedProducts", JSON.stringify(cartProducts));
        cartCont.remove();
      }
      if (cartQuantity == 0) {
        renderCartProducts();
      }
    });

    const cQuantityInc = document.createElement("div");
    cQuantityInc.classList.add("quantity-dec-inc");
    cQuantityInc.textContent = "+";
    cQuantityInc.addEventListener("click", () => {
      product.quantity++;
      cartQuantity++;

      // ---- Update Value In Local Storage -------
      localStorage.setItem("savedProducts", JSON.stringify(cartProducts));
      localStorage.setItem("cartQuantity", JSON.stringify(cartQuantity));

      // ----- render in checkout / cart / cart quantity
      checkout.textContent = `Shopping Cart (${cartQuantity} items)`;
      cQuantityValue.textContent = product.quantity;
      cartValue.innerHTML = cartQuantity;

      // ------ render in Order Summary Update Price ------
      let itemsPriceUpdate = calcItemsPrice();
      itemsValue.textContent = `$${itemsPriceUpdate.toFixed(2)}`;
      totalBeforeTaxValue.textContent = `$${itemsPriceUpdate.toFixed(2)}`;
      let taxPriceUpdate = itemsPriceUpdate * 0.1;
      taxValue.textContent = `$${taxPriceUpdate.toFixed(2)}`;
      orderTotalValue.textContent = `$${(
        taxPriceUpdate + itemsPriceUpdate
      ).toFixed(2)}`;
    });

    cQuantityValueCont.append(cQuantityDec, cQuantityValue, cQuantityInc);
    cQuantity.append(cQuantityValueCont);

    productInfo.append(cName, cPrice, cQuantity);
    localStorage.setItem("savedProducts", JSON.stringify(cartProducts));

    cartDetails.append(cartImg, productInfo);
    cartCont.append(cartDetails);
    allCartsCont.append(cartCont);
  });

  // #region Delivery Options
  // ----------------- Delivery Options Section -----------------------
  const deliveryOptionsCont = document.createElement("div");
  deliveryOptionsCont.classList.add("delivery-options-cont");

  const deliveryTitle = document.createElement("p");
  deliveryTitle.classList.add("delivery-title");
  deliveryTitle.textContent = "Choose a delivery option:";

  // ------- Radio Inputs -------
  const radio1 = document.createElement("input");
  radio1.type = "radio";
  radio1.name = "delivery";
  radio1.value = "Friday August 22";
  radio1.id = "22Aug";

  const label1 = document.createElement("label");
  label1.setAttribute("for", radio1.id);
  label1.textContent = "Friday August 22\n";
  const label1Info = document.createElement("span");
  label1Info.classList.add("label-info");
  label1Info.textContent = "FREE Shipping";
  label1.append(label1Info);

  const radioCont1 = document.createElement("div");
  radioCont1.classList.add("radio-cont");
  radioCont1.append(radio1, label1);

  const radio2 = document.createElement("input");
  radio2.type = "radio";
  radio2.name = "delivery";
  radio2.value = "Tuesday August 19";
  radio2.id = "19Aug";

  const label2 = document.createElement("label");
  label2.setAttribute("for", radio2.id);
  label2.textContent = "Tuesday August 19\n";
  const label2Info = document.createElement("span");
  label2Info.classList.add("label-info");
  label2Info.textContent = "$4.99 - Shipping";
  label2.append(label2Info);

  const radioCont2 = document.createElement("div");
  radioCont2.classList.add("radio-cont");
  radioCont2.append(radio2, label2);

  const radio3 = document.createElement("input");
  radio3.type = "radio";
  radio3.name = "delivery";
  radio3.value = "Sunday August 17";
  radio3.id = "17Aug";

  const label3 = document.createElement("label");
  label3.setAttribute("for", radio3.id);
  label3.textContent = "Sunday August 17\n";
  const label3Info = document.createElement("span");
  label3Info.classList.add("label-info");
  label3Info.textContent = "$9.99 - Shipping";
  label3.append(label3Info);

  const radioCont3 = document.createElement("div");
  radioCont3.classList.add("radio-cont");
  radioCont3.append(radio3, label3);

  const optionsCont = document.createElement("div");
  optionsCont.classList.add("options-cont");
  optionsCont.append(radioCont1, radioCont2, radioCont3);

  deliveryOptionsCont.append(deliveryTitle, optionsCont);

  [radio1, radio2, radio3].forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        deliveryDate = radio.value;
        localStorage.setItem("deliveryDate", deliveryDate);
        deliveryDateCont.textContent = `Delivery date: ${deliveryDate}`;
      }

      if (radio.id === "22Aug") {
        shippingCost = 0;
      } else if (radio.id === "19Aug") {
        shippingCost = 4.99;
      } else if (radio.id === "17Aug") {
        shippingCost = 9.99;
      }
      localStorage.setItem("shippingCost", JSON.stringify(shippingCost));
      updateSummary();
    });
  });
  // #endregion

  // #region Order Summary
  // --------------- Order Summary Section --------------------
  const orderSummaryCont = document.createElement("div");
  orderSummaryCont.classList.add("order-summary-cont");

  if (cartQuantity === 0) {
    orderSummaryCont.style.gridRow = "2";
  }

  // -- title ---
  const orderSummary = document.createElement("div");
  orderSummary.classList.add("order-summary");
  orderSummary.textContent = "Order Summary";

  // --- info ---
  const orderInfoCont = document.createElement("div");
  orderInfoCont.classList.add("order-info-cont");

  const itemsCont = document.createElement("div");
  itemsCont.classList.add("item-price");

  const items = document.createElement("div");
  items.textContent = `Items(${cartQuantity}):`;

  const itemsValue = document.createElement("div");
  let itemsPrice = calcItemsPrice();
  itemsValue.textContent = `$${itemsPrice.toFixed(2)}`;
  itemsCont.append(items, itemsValue);

  const shippingCont = document.createElement("div");
  shippingCont.classList.add("item-price");

  const shipping = document.createElement("div");
  shipping.textContent = "Shippings & Handling:";

  const shippingValue = document.createElement("div");
  shippingValue.textContent = `$${shippingCost}`;
  shippingValue.style.borderBottom = "1px solid var(--secondary-color)";
  shippingValue.style.paddingBottom = "5px";
  shippingCont.append(shipping, shippingValue);

  const totalBeforeTaxCont = document.createElement("div");
  totalBeforeTaxCont.classList.add("item-price");

  const totalBeforeTax = document.createElement("div");
  totalBeforeTax.textContent = "Total Before Tax:";

  const totalBeforeTaxValue = document.createElement("div");
  let totalBeforeTaxPrice = itemsPrice + shippingCost;
  totalBeforeTaxValue.textContent = `$${totalBeforeTaxPrice.toFixed(2)}`;
  totalBeforeTaxCont.append(totalBeforeTax, totalBeforeTaxValue);

  const taxCont = document.createElement("div");
  taxCont.classList.add("item-price");

  const tax = document.createElement("div");
  tax.textContent = "Estimated Tax(10%): ";

  const taxValue = document.createElement("div");
  let taxPrice = totalBeforeTaxPrice * 0.1;
  taxValue.textContent = `$${taxPrice.toFixed(2)}`;
  taxCont.append(tax, taxValue);

  orderInfoCont.append(itemsCont, shippingCont, totalBeforeTaxCont, taxCont);

  // ---- order Total -----
  const orderTotalCont = document.createElement("div");
  orderTotalCont.classList.add("order-total-cont");

  const orderTotal = document.createElement("div");
  orderTotal.textContent = "Order Total:";

  const orderTotalValue = document.createElement("div");
  let totalPrice = taxPrice + totalBeforeTaxPrice;
  orderTotalValue.textContent = `$${totalPrice.toFixed(2)}`;
  orderTotalCont.append(orderTotal, orderTotalValue);

  // ----- paypall checkbox ------
  const paypall = document.createElement("label");
  paypall.setAttribute("for", "paypall");
  paypall.textContent = "Use PayPall";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "paypall";
  checkbox.value = "paypall";
  checkbox.id = "paypall";

  const paypallCont = document.createElement("div");
  paypallCont.style.alignSelf = "flex-start";
  paypallCont.append(paypall, checkbox);

  // ---- Place Order button ----
  const orderBtn = document.createElement("a");
  orderBtn.classList.add("order-btn");
  orderBtn.textContent = "Place Your Order";
  orderBtn.addEventListener("click", () => {
    if (cartQuantity === 0) {
      alert("Your cart is empty!");
    } else {
      const orderPrice = updateSummary();
      ordersList.push({
        items: cartProducts,
        price: orderPrice.toFixed(2),
        date: deliveryDate,
      });

      localStorage.setItem("ordersList", JSON.stringify(ordersList));
      cartProducts.splice(0, cartProducts.length);
      cartQuantity = 0;
      localStorage.setItem("savedProducts", JSON.stringify(cartProducts));
      localStorage.setItem("cartQuantity", JSON.stringify(cartQuantity));
      cartValue.innerHTML = cartQuantity;

      alert("Your order has been placed successfully!");
      orderBtn.href = "orders.html";
    }
  });

  orderSummaryCont.append(
    orderSummary,
    orderInfoCont,
    orderTotalCont,
    paypallCont,
    orderBtn
  );

  cartPageCont.append(allCartsCont, checkout, orderSummaryCont);

  if (cartQuantity !== 0) {
    cartPageCont.append(deliveryOptionsCont, deliveryDateCont);
  }

  if (cartQuantity === 0) {
    const emptyCartMessage = document.createElement("div");
    emptyCartMessage.classList.add("empty-cart");
    emptyCartMessage.textContent = "Your cart is empty.";
  }

  // Updating Summary
  function updateSummary() {
    let itemsPrice = calcItemsPrice(); // always fresh
    let totalBeforeTaxPrice = itemsPrice + shippingCost;
    let taxPrice = totalBeforeTaxPrice * 0.1;
    let totalPrice = taxPrice + totalBeforeTaxPrice;

    itemsValue.textContent = `$${itemsPrice.toFixed(2)}`;
    shippingValue.textContent = `$${shippingCost.toFixed(2)}`;
    totalBeforeTaxValue.textContent = `$${totalBeforeTaxPrice.toFixed(2)}`;
    taxValue.textContent = `$${taxPrice.toFixed(2)}`;
    orderTotalValue.textContent = `$${totalPrice.toFixed(2)}`;

    return totalPrice;
  }
  // #endregion
}

function calcItemsPrice() {
  let itemsPrice = 0;
  cartProducts.forEach((product) => {
    itemsPrice += product.price * product.quantity;
  });
  return itemsPrice;
}

renderCartProducts();
