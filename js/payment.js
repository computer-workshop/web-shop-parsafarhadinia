
let paymentForm = document.getElementById("payment-form");

let paymentProducts = document.getElementById("payment-products");

let paymentSubtotal = document.getElementById("payment-subtotal");

let paymentTotal = document.getElementById("payment-total");


// نمایش خلاصه سفارش
function showPaymentSummary() {

    let cart = getCart();

    let totalPrice = 0;

    paymentProducts.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        let product = cart[i];

        let productTotal = product.price * product.quantity;

        totalPrice = totalPrice + productTotal;

        paymentProducts.innerHTML += `
            <div class="summary-product">

                <img src="${product.image}" alt="${product.name}">

                <div class="summary-product-info">

                    <h3>${product.name}</h3>

                    <span>تعداد: ${product.quantity}</span>

                    <strong>
                        ${productTotal.toLocaleString("fa-IR")} تومان
                    </strong>

                </div>

            </div>
        `;

    }

    paymentSubtotal.textContent =
        totalPrice.toLocaleString("fa-IR") + " تومان";

    paymentTotal.textContent =
        totalPrice.toLocaleString("fa-IR") + " تومان";

}


// بررسی خالی نبودن سبد خرید
let cart = getCart();

if (cart.length === 0) {

    alert("سبد خرید شما خالی است!");

    window.location.href = "cart.html";

} else {

    showPaymentSummary();

}


// ثبت سفارش پس از ارسال فرم
paymentForm.addEventListener("submit", function(event) {

    // جلوگیری از بارگذاری مجدد صفحه
    event.preventDefault();

    // خواندن سبد خرید
    let cart = getCart();

    if (cart.length === 0) {

        alert("سبد خرید شما خالی است!");

        window.location.href = "cart.html";

        return;
    }


    // محاسبه مبلغ کل
    let totalPrice = 0;

    for (let i = 0; i < cart.length; i++) {

        totalPrice = totalPrice + cart[i].price * cart[i].quantity;

    }


    // دریافت اطلاعات مشتری
    let customer = {

        firstname: document.getElementById("firstname").value,

        lastname: document.getElementById("lastname").value,

        phone: document.getElementById("phone").value,

        province: document.getElementById("province").value,

        city: document.getElementById("city").value,

        address: document.getElementById("address").value,

        postalCode: document.getElementById("postal-code").value,

        description: document.getElementById("description").value

    };


    // ساخت سفارش جدید
    let order = {

        id: Date.now(),

        date: new Date().toLocaleDateString("fa-IR"),

        customer: customer,

        items: cart,

        total: totalPrice

    };


    // خواندن سفارش های قبلی
    let orders = getOrders();

    // اضافه کردن سفارش جدید
    orders.push(order);

    // ذخیره سفارش ها
    saveOrders(orders);


    // خالی کردن سبد خرید
    saveCart([]);


    // انتقال به صفحه موفقیت
    window.location.href = "success.html";

});
