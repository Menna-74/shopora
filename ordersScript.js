const ordersList = JSON.parse(localStorage.getItem("ordersList")) || [];
const cartQuantity = JSON.parse(localStorage.getItem("cartQuantity")) || 0;

const cartValueElement = document.querySelector(".cart-value");
cartValueElement.textContent = cartQuantity;

const ordersValueElement = (document.querySelector(
  ".orders-value"
).textContent = ordersList.length);

if (ordersList.length == 0) {
  const ordersHeader = document.querySelector(".orders-header");
  ordersHeader.textContent = "No Orders Found";
}
ordersList.forEach((order) => {
  const orderCont = document.createElement("div");
  orderCont.classList.add("order-cont");
  const header = document.createElement("div");
  header.classList.add("header");

  const orderDateCont = document.createElement("div");
  orderDateCont.textContent = "Order Placed:";
  const orderDate = document.createElement("div");
  orderDate.classList.add("order-date");
  orderDate.textContent = order.date;
  orderDateCont.append(orderDate);

  const totalCont = document.createElement("div");
  totalCont.textContent = "Total:";
  const orderPrice = document.createElement("div");
  orderPrice.textContent = order.price;
  totalCont.append(orderPrice);

  header.append(orderDateCont, totalCont);

  const itemsCont = document.createElement("div");
  itemsCont.classList.add("items");

  order.items.forEach((item) => {
    const itemCont = document.createElement("div");
    itemCont.classList.add("item");

    const itemImg = document.createElement("img");
    itemImg.src = item.image;

    const itemInfo = document.createElement("div");
    itemInfo.classList.add("item-info");

    const itemName = document.createElement("h3");
    itemName.textContent = item.name;

    const itemPrice = document.createElement("p");
    itemPrice.textContent = `Price: $${item.price}`;

    const itemQuantity = document.createElement("p");
    itemQuantity.textContent = `Quantity: ${item.quantity}`;

    itemInfo.append(itemName, itemPrice, itemQuantity);

    const trakingBtn = document.createElement("button");
    trakingBtn.classList.add("tracking-btn");
    trakingBtn.textContent = "Track Package";

    itemCont.append(itemImg, itemInfo, trakingBtn);
    itemsCont.append(itemCont);
  });

  orderCont.append(header, itemsCont);
  const allOrdersCont = document.querySelector(".all-orders-cont");
  allOrdersCont.append(orderCont);
});
