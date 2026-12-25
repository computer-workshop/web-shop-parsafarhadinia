
// تابع نمایش تعداد کالاهای داخل سبد خرید
function updateCartCount() {

    let cart = getCart();

    let totalQuantity = 0;

    for (let i = 0; i < cart.length; i++) {
        totalQuantity = totalQuantity + cart[i].quantity;
    }

    let cartCount = document.getElementById("cart-count");

    if (cartCount !== null) {
        cartCount.textContent = totalQuantity;
    }
}


// پیدا کردن تمام دکمه های افزودن به سبد خرید
let buttons = document.querySelectorAll(".add-to-cart");


// بررسی تک تک دکمه ها
for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function() {

        // پیدا کردن کارت محصولی که دکمه داخل آن قرار دارد
        let card = this.closest(".product-card");

        // خواندن اطلاعات محصول از HTML
        let id = card.dataset.id;
        let name = card.dataset.name;
        let price = Number(card.dataset.price);
        let image = card.querySelector("img").src;

        // دریافت سبد خرید فعلی
        let cart = getCart();

        // فرض می کنیم محصول هنوز در سبد نیست
        let productExists = false;

        // جست وجوی محصول در سبد خرید
        for (let j = 0; j < cart.length; j++) {

            if (cart[j].id === id) {

                // اگر محصول وجود داشت، تعدادش را یکی زیاد می کنیم
                cart[j].quantity = cart[j].quantity + 1;

                productExists = true;

                break;
            }
        }

        // اگر محصول وجود نداشت، آن را به سبد اضافه می کنیم
        if (productExists === false) {

            let product = {
                id: id,
                name: name,
                price: price,
                image: image,
                quantity: 1
            };

            cart.push(product);
        }

        // ذخیره سبد خرید
        saveCart(cart);

        // به روزرسانی عدد کنار آیکون سبد خرید
        updateCartCount();

        alert("محصول به سبد خرید اضافه شد!");

    });

}


// نمایش تعداد کالاها هنگام باز شدن صفحه
updateCartCount();
