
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


// برای هر دکمه یک رویداد کلیک تعریف می کنیم
for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function() {

        // پیدا کردن کارت محصول
        let card = this.closest(".product-card");

        // خواندن اطلاعات محصول از HTML
        let id = card.dataset.id;
        let name = card.dataset.name;
        let price = Number(card.dataset.price);
        let image = card.querySelector("img").src;

        // گرفتن سبد خرید فعلی
        let cart = getCart();

        // بررسی اینکه محصول قبلاً در سبد وجود دارد یا نه
        let productExists = false;

        for (let j = 0; j < cart.length; j++) {

            if (cart[j].id === id) {

                cart[j].quantity = cart[j].quantity + 1;

                productExists = true;

                break;
            }
        }

        // اگر محصول در سبد نبود، آن را اضافه می کنیم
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

        // به روزرسانی تعداد محصولات در هدر
        updateCartCount();

        alert("محصول به سبد خرید اضافه شد!");

    });

}


// نمایش تعداد محصولات هنگام باز شدن صفحه
updateCartCount();
