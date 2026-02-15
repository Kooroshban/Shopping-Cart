import "./style.css";

const number_of_itemsEl = document.getElementById("number_of_items");
const number_of_items_watchEl = document.getElementById(
  "number_of_items_watch",
);
const totale_priceEl = document.getElementById("totale_price");
const totale_price_watchEl = document.getElementById("totale_price_watch");

const increase_btnEl = document.getElementById("increase_btn");
const increase_btn_watchEl = document.getElementById("increase_btn_watch");
const decrease_btnEl = document.getElementById("decrease_btn");
const decrease_btn_watchEl = document.getElementById("decrease_btn_watch");
const remove_btnEl = document.getElementById("remove_btn");
const remove_btn_watchEl = document.getElementById("remove_btn_watch");
const price_of_hedsetEl = document.getElementById("price_of_hedset");
const headphonesDivEl = document.getElementById("headphones");
const watchDivEl = document.getElementById("watch");
const price_of_watchEl = document.getElementById("price_of_watch");
//STUB - shose
const shoesEl = document.getElementById("Shoes");
const price_of_ShoesEl = document.getElementById("price_of_Shoes");
const decrease_btn_ShoesEl = document.getElementById("decrease_btn_Shoes");
const number_of_items_ShoesEl = document.getElementById(
  "number_of_items_Shoes",
);
const increase_btn_ShoesEl = document.getElementById("increase_btn_Shoes");
const totale_price_ShoesEl = document.getElementById("totale_price_Shoes");
const remove_btn_ShoesEl = document.getElementById("remove_btn_Shoes");
const totalEl = document.getElementById("total");
const subtotalEl = document.getElementById("Subtotal");


//FIXME - Declaration variable
let price;
let itemsNumber = 1;
let t_price;
let final_price;

function totalPriceOfIncrese(price, itemsNumber) {
  let tprice = 0;
  for (let i = 0; i < itemsNumber; i++) {
    tprice = tprice + price;
  }

  return (final_price = `$${tprice.toFixed(2)}`);
}
function totalPriceOfDecrese(t_price, price) {
  t_price = t_price - price;
  return (final_price = `$${t_price.toFixed(2)}`);
}

increase_btnEl.addEventListener("click", () => {
  price = Number(price_of_hedsetEl.innerText.replace("$", ""));
  itemsNumber += 1;
  number_of_itemsEl.innerText = itemsNumber;
  totalPriceOfIncrese(price, itemsNumber);
  totale_priceEl.innerText = final_price;
  updateCart();
});

decrease_btnEl.addEventListener("click", () => {
  price = Number(price_of_hedsetEl.innerText.replace("$", ""));
  t_price = Number(totale_priceEl.innerText.replace("$", ""));
  itemsNumber = Number(number_of_itemsEl.innerText);
  if (Number(number_of_itemsEl.innerText) > 1) {
    itemsNumber -= 1;
    number_of_itemsEl.innerText = itemsNumber;
    totalPriceOfDecrese(t_price, price);
    totale_priceEl.innerText = final_price;
    updateCart();
  } else {
    return;
  }
});

remove_btnEl.addEventListener("click", () => {
  // headphonesDivEl.innerHTML="";
  headphonesDivEl.remove();
});

//NOTE - for watch
increase_btn_watchEl.addEventListener("click", () => {
  price = Number(price_of_watchEl.innerText.replace("$", ""));
  itemsNumber += 1;
  number_of_items_watchEl.innerText = itemsNumber;
  totalPriceOfIncrese(price, itemsNumber);
  totale_price_watchEl.innerText = final_price;
  updateCart();
});

decrease_btn_watchEl.addEventListener("click", () => {
  price = Number(price_of_watchEl.innerText.replace("$", ""));
  t_price = Number(totale_price_watchEl.innerText.replace("$", ""));
  itemsNumber = Number(number_of_items_watchEl.innerText);
  if (Number(number_of_items_watchEl.innerText) > 1) {
    itemsNumber -= 1;
    number_of_items_watchEl.innerText = itemsNumber;
    totalPriceOfDecrese(t_price, price);
    totale_price_watchEl.innerText = final_price;
    updateCart();
  } else {
    return;
  }
});

remove_btn_watchEl.addEventListener("click", () => {
  // headphonesDivEl.innerHTML="";
  watchDivEl.remove();
});

//NOTE - for Shose
increase_btn_ShoesEl.addEventListener("click", () => {
  price = Number(price_of_ShoesEl.innerText.replace("$", ""));
  itemsNumber += 1;
  number_of_items_ShoesEl.innerText = itemsNumber;
  totalPriceOfIncrese(price, itemsNumber);
  totale_price_ShoesEl.innerText = final_price;
  updateCart();
});

decrease_btn_ShoesEl.addEventListener("click", () => {
  price = Number(price_of_ShoesEl.innerText.replace("$", ""));
  t_price = Number(totale_price_ShoesEl.innerText.replace("$", ""));
  itemsNumber = Number(number_of_items_ShoesEl.innerText);
  if (Number(number_of_items_ShoesEl.innerText) > 1) {
    itemsNumber -= 1;
    number_of_items_ShoesEl.innerText = itemsNumber;
    totalPriceOfDecrese(t_price, price);
    totale_price_ShoesEl.innerText = final_price;
    updateCart();
  } else {
    return;
  }
});

remove_btn_ShoesEl.addEventListener("click", () => {
  // headphonesDivEl.innerHTML="";
  shoesEl.remove();
});

function updateCart(){
  let sum =
    Number(totale_priceEl.innerText.replace("$", "")) +
    Number(totale_price_ShoesEl.innerText.replace("$", "")) +
    Number(totale_price_watchEl.innerText.replace("$", ""));
    subtotalEl.innerText = `$${sum.toFixed(2)}`;
    totalEl.innerText = `$${Number(sum.toFixed(2)) + Number(10)}`;
}
updateCart();