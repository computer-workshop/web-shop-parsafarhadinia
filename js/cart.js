
// گرفتن بخش های مختلف صفحه
let cartItems = document.getElementById("cart-items");
let cartCount = document.getElementById("cart-count");
let emptyCart = document.getElementById("empty-cart");

let summaryCount = document.getElementById("summary-count");
let subtotal = document.getElementById("subtotal");
let totalPrice = document.getElementById("total-price");

let checkoutButton = document.getElementById("checkout-button");


// نمایش محصولات سبد خرید
function showCart() {

    let cart = getCart();

    cartItems.innerHTML = "";

    let totalQuantity = 0;
    let totalPriceNumber = 0;

    // بررسی تک تک محصولات
    for (let i = 0; i < cart.length; i++) {

        let product = cart[i];

        let rowTotal = product.price * product.quantity;

        totalQuantity = totalQuantity + product.quantity;
        totalPriceNumber = totalPriceNumber + rowTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-item-info">
                    <h3>${product.name}</h3>

                    <p>
                        قیمت واحد:
                        ${product.price.toLocaleString("fa-IR")} تومان
                    </p>

                    <p>
                        جمع:
                        ${rowTotal.toLocaleString("fa-IR")} تومان
                    </p>
                </div>

                <div class="cart-item-actions">

                    <button class="increase" data-index="${i}">+</button>

                    <span>${product.quantity}</span>

                    <button class="decrease" data-index="${i}">-</button>

                    <button class="remove" data-index="${i}">
                        حذف
                    </button>

                </div>

            </div>
        `;
    }


    // به روز کردن تعداد و قیمت ها
    cartCount.textContent = totalQuantity.toLocaleString("fa-IR") + " محصول";

    summaryCount.textContent = totalQuantity.toLocaleString("fa-IR");

    subtotal.textContent = totalPriceNumber.toLocaleString("fa-IR") + " تومان";

    totalPrice.textContent = totalPriceNumber.toLocaleString("fa-IR") + " تومان";


    // بررسی خالی بودن سبد خرید
    if (cart.length === 0) {

        emptyCart.hidden = false;
        cartItems.hidden = true;
        document.querySelector(".cart-summary").hidden = true;

    } else {

        emptyCart.hidden = true;
        cartItems.hidden = false;
        document.querySelector(".cart-summary").hidden = false;

    }


    // دکمه افزایش تعداد
    let increaseButtons = document.querySelectorAll(".increase");

    for (let i = 0; i < increaseButtons.length; i++) {

        increaseButtons[i].addEventListener("click", function() {

            let index = Number(this.dataset.index);

            cart[index].quantity++;

            saveCart(cart);

            showCart();

        });

    }


    // دکمه کاهش تعداد
    let decreaseButtons = document.querySelectorAll(".decrease");

    for (let i = 0; i < decreaseButtons.length; i++) {

        decreaseButtons[i].addEventListener("click", function() {

            let index = Number(this.dataset.index);

            if (cart[index].quantity > 1) {

                cart[index].quantity--;

                saveCart(cart);

                showCart();

            }

        });

    }


    // دکمه حذف محصول
    let removeButtons = document.querySelectorAll(".remove");

    for (let i = 0; i < removeButtons.length; i++) {

        removeButtons[i].addEventListener("click", function() {

            let index = Number(this.dataset.index);

            cart.splice(index, 1);

            saveCart(cart);

            showCart();

        });

    }

}


// دکمه ادامه و ثبت سفارش
checkoutButton.addEventListener("click", function() {

    let cart = getCart();

    if (cart.length === 0) {

        alert("سبد خرید شما خالی است!");

    } else {

        window.location.href = "payment.html";

    }

});


// اجرای اولیه برنامه
showCart();
