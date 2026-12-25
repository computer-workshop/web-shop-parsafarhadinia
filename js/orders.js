
// گرفتن بخش های مورد نیاز از HTML
let ordersList = document.getElementById("orders-list");
let ordersEmpty = document.getElementById("orders-empty");
let ordersContent = document.querySelector(".orders-content");
let ordersCount = document.getElementById("orders-count");

// خواندن سفارش ها از localStorage
let orders = getOrders();

// بررسی اینکه سفارش داریم یا نه
if (orders.length === 0) {

    // مخفی کردن جدول
    ordersContent.hidden = true;

    // نمایش پیام خالی بودن سفارش ها
    ordersEmpty.hidden = false;

    // نمایش تعداد سفارش ها
    ordersCount.textContent = "۰ سفارش ثبت‌شده";

} else {

    // نمایش جدول
    ordersContent.hidden = false;

    // مخفی کردن پیام خالی بودن
    ordersEmpty.hidden = true;

    // نمایش تعداد سفارش ها
    ordersCount.textContent =
        orders.length.toLocaleString("fa-IR") + " سفارش ثبت‌شده";

    // پاک کردن ردیف های قبلی جدول
    ordersList.innerHTML = "";

    // نمایش سفارش ها از جدیدترین به قدیمی ترین
    for (let i = orders.length - 1; i >= 0; i--) {

        let order = orders[i];

        // ساخت ردیف جدید جدول
        ordersList.innerHTML += `
            <tr>
                <td>#ESP-${order.id}</td>

                <td>${order.date}</td>

                <td>
                    ${order.total.toLocaleString("fa-IR")} تومان
                </td>

                <td>
                    <span class="order-status processing">
                        در حال پردازش
                    </span>
                </td>

                <td>
                    ${order.items.length.toLocaleString("fa-IR")} محصول
                </td>
            </tr>
        `;
    }
}
