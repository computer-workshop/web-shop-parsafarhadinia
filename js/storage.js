
// خواندن سبد خرید از حافظه مرورگر
function getCart() {

    let cart = localStorage.getItem("cart");

    if (cart === null) {
        return [];
    }

    return JSON.parse(cart);
}


// ذخیره سبد خرید در حافظه مرورگر
function saveCart(cart) {

    localStorage.setItem("cart", JSON.stringify(cart));

}


// خواندن سفارش‌ها از حافظه مرورگر
function getOrders() {

    let orders = localStorage.getItem("orders");

    if (orders === null) {
        return [];
    }

    return JSON.parse(orders);
}


// ذخیره سفارش‌ها در حافظه مرورگر
function saveOrders(orders) {

    localStorage.setItem("orders", JSON.stringify(orders));

}
