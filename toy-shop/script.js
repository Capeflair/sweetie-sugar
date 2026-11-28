// script.js makes the page DO things, like a remote control.

// ---------- The toys ----------
// Each toy has a name, a price in pennies (p) and a picture.
// 100p is the same as £1, and 200p is £2.
// Want a new toy? Copy one line, change the words, and save!
const toys = [
  { name: "Bunny",          price: 100, picture: "images/bunny.jpg" },
  { name: "Snowman",        price: 200, picture: "images/snowman.jpg" },
  { name: "Otter",          price: 9,   picture: "images/otter.jpg" },
  { name: "Care Bear",      price: 100, picture: "images/care-bear.jpg" },
  { name: "Dinosaur",       price: 100, picture: "images/dinosaur.jpg" },
  { name: "Monkey",         price: 100, picture: "images/monkey.jpg" },
  { name: "Stripy Bear",    price: 1,   picture: "images/stripy-bear.jpg" },
  { name: "Seal",           price: 1,   picture: "images/seal.jpg" },
  { name: "Unicorn Girl",   price: 100, picture: "images/unicorn-girl.jpg" },
  { name: "Fairy",          price: 100, picture: "images/fairy.jpg" },
  { name: "Princess",       price: 100, picture: "images/princess.jpg" },
  { name: "Flying Puppy",   price: 2,   picture: "images/flying-puppy.jpg" },
  { name: "Rainbow Unicorn",price: 100, picture: "images/unicorn.jpg" },
  { name: "Blue Hair Doll", price: 100, picture: "images/blue-hair-girl.jpg" },
  { name: "Small Unicorn",  price: 100, picture: "images/small-unicorn.jpg" },
  { name: "Little Dog",     price: 2,   picture: "images/little-dog.jpg" },
  { name: "Big Unicorn",    price: 100, picture: "images/big-unicorn.jpg" },
  { name: "Floppy Dog",     price: 2,   picture: "images/dog-face.jpg" },
  { name: "Pegasus",        price: 10,  picture: "images/pegasus.jpg" },
  { name: "Mermaid",        price: 100, picture: "images/mermaid.jpg" },
  { name: "Soda",           price: 1,   picture: "images/soda.jpg" },
  { name: "Jar",            price: 11,  picture: "images/jar.jpg" },
  { name: "Cake",           price: 1,   picture: "images/cake.jpg" },
  { name: "Ice Cream",      price: 1,   picture: "images/ice-cream.jpg" },
  { name: "Fizzy Drink",    price: 1,   picture: "images/fizzy-drink.jpg" },
  { name: "Cooldrink",      price: 1,   picture: "images/cooldrink.jpg" },
  { name: "Muffin Tray",    price: 1,   picture: "images/muffin-tray.jpg" },
  { name: "Popcorn",        price: 1,   picture: "images/popcorn.jpg" },
];

// Turns pennies into words: 12 becomes "12p", 100 becomes "£1"
function money(pennies) {
  if (pennies >= 100) {
    return "£" + (pennies / 100).toFixed(2).replace(".00", "");
  }
  return pennies + "p";
}

// ---------- Put the toys on the shelf ----------
// Each toy can only be sold ONCE. Every toy remembers if it is:
//   "for sale"  - on the shelf, ready to buy
//   "in basket" - waiting in your basket
//   "sold"      - paid for, gone forever (until you refresh the page!)
const shelf = document.getElementById("shelf");

toys.forEach(function (toy) {
  toy.status = "for sale";

  const card = document.createElement("div");
  card.className = "toy";
  card.innerHTML =
    '<div class="price">' + money(toy.price) + "</div>" +
    '<div class="picture-box">' +
      '<img class="picture" src="' + toy.picture + '" alt="' + toy.name + '">' +
      '<div class="sold-stamp">SOLD</div>' +
    "</div>" +
    '<div class="toy-name">' + toy.name + "</div>" +
    '<button class="buy-button">Buy</button>';

  toy.card = card;
  card.querySelector(".buy-button").addEventListener("click", function () {
    if (toy.status === "for sale") {
      addToBasket(toy);
    } else if (toy.status === "in basket") {
      takeOutOfBasket(toy);
    }
  });

  shelf.appendChild(card);
});

// Makes the toy's card and button match its status
function showToy(toy) {
  const button = toy.card.querySelector(".buy-button");
  toy.card.classList.remove("in-basket", "sold");

  if (toy.status === "for sale") {
    button.textContent = "Buy";
    button.disabled = false;
  } else if (toy.status === "in basket") {
    toy.card.classList.add("in-basket");
    button.textContent = "✓ Added";
    button.disabled = false;
  } else if (toy.status === "sold") {
    toy.card.classList.add("sold");
    button.textContent = "Sold";
    button.disabled = true;
  }
}

// ---------- The basket ----------
function addToBasket(toy) {
  toy.status = "in basket";
  showToy(toy);
  showBasket();
  bounce(toy.card.querySelector(".picture"));
  bounce(document.getElementById("basket-button"));
  say("🧺 " + toy.name + " is in your basket!");
}

function takeOutOfBasket(toy) {
  toy.status = "for sale";
  showToy(toy);
  showBasket();
}

// All the toys that are in the basket right now
function basketToys() {
  return toys.filter(function (toy) {
    return toy.status === "in basket";
  });
}

// Writes the list of toys in the basket, and adds up the total
function showBasket() {
  const list = document.getElementById("basket-list");
  const inBasket = basketToys();
  let total = 0;
  list.innerHTML = "";

  inBasket.forEach(function (toy) {
    total += toy.price;
    const row = document.createElement("li");
    row.innerHTML =
      "<span>" + toy.name + "</span>" +
      "<span>" + money(toy.price) + ' <button class="remove-button" aria-label="Take out">✖</button></span>';
    row.querySelector("button").addEventListener("click", function () {
      takeOutOfBasket(toy);
    });
    list.appendChild(row);
  });

  if (inBasket.length === 0) {
    list.innerHTML = "<li>Your basket is empty. Pick some toys! 🧸</li>";
  }

  document.getElementById("basket-count").textContent = inBasket.length;
  document.getElementById("basket-total").textContent = money(total);
  document.getElementById("pay-button").disabled = inBasket.length === 0;
}

// ---------- Pretend paying ----------
function pay() {
  const inBasket = basketToys();
  if (inBasket.length === 0) {
    return;
  }

  // Every toy in the basket is now SOLD
  inBasket.forEach(function (toy) {
    toy.status = "sold";
    showToy(toy);
  });
  showBasket();

  document.getElementById("basket").classList.add("hidden");
  document.getElementById("thanks-count").textContent =
    inBasket.length === 1 ? "1 toy" : inBasket.length + " toys";
  document.getElementById("thanks").classList.remove("hidden");
}

// ---------- Buttons to open and close things ----------
document.getElementById("basket-button").addEventListener("click", function () {
  document.getElementById("basket").classList.remove("hidden");
});
document.getElementById("close-basket").addEventListener("click", function () {
  document.getElementById("basket").classList.add("hidden");
});
document.getElementById("pay-button").addEventListener("click", pay);
document.getElementById("close-thanks").addEventListener("click", function () {
  document.getElementById("thanks").classList.add("hidden");
});

// ---------- Little helpers ----------
// Shows a happy message at the bottom for 2 seconds
let hideTimer = null;
function say(words) {
  const message = document.getElementById("message");
  message.textContent = words;
  message.classList.remove("hidden");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(function () {
    message.classList.add("hidden");
  }, 2000);
}

// Makes something do a little jump
function bounce(thing) {
  thing.classList.remove("bounce");
  void thing.offsetWidth; // a little trick so the jump can play again
  thing.classList.add("bounce");
}

// Show the empty basket when the page first loads
showBasket();
