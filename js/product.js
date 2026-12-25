
let productLinks = document.querySelectorAll(".product-image");


// بخش اول: ذخیره محصولی که کاربر انتخاب کرده
for (let i = 0; i < productLinks.length; i++) {

    productLinks[i].addEventListener("click", function() {

        // پیدا کردن کارت محصول
        let card = this.closest(".product-card");

        // خواندن اطلاعات محصول از HTML
        let product = {
            id: card.dataset.id,
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: card.querySelector("img").src,
            category: card.querySelector(".product-category").textContent,
            description: "این محصول با طراحی ساده و کاربردی، انتخابی مناسب برای استفاده روزمره است."
        };

        // ذخیره محصول انتخاب شده
        localStorage.setItem("selectedProduct", JSON.stringify(product));

    });

}


// بخش دوم: نمایش اطلاعات محصول در صفحه جزئیات

let detailImage = document.getElementById("detail-image");

if (detailImage !== null) {

    // خواندن محصول ذخیره شده
    let selectedProduct = localStorage.getItem("selectedProduct");

    if (selectedProduct !== null) {

        let product = JSON.parse(selectedProduct);

        // قرار دادن اطلاعات محصول در صفحه
        detailImage.src = product.image;
        detailImage.alt = product.name;

        document.getElementById("detail-name").textContent = product.name;

        document.getElementById("detail-code").textContent =
            "کد محصول: ESP-" + product.id;

        document.getElementById("detail-price").textContent =
            product.price.toLocaleString("fa-IR") + " تومان";

        document.getElementById("detail-category").textContent =
            product.category;

        document.getElementById("detail-description").textContent =
            product.description;

    } else {

        document.getElementById("detail-name").textContent =
            "محصولی انتخاب نشده است";

        document.getElementById("detail-description").textContent =
            "لطفاً ابتدا از صفحه محصولات، یک محصول را انتخاب کنید.";

    }

}

// پیدا کردن دکمه افزودن به سبد خرید
let addButton = document.getElementById("product-add-to-cart");

if (addButton !== null) {

    addButton.addEventListener("click", function() {

        // خواندن محصول انتخاب شده
        let savedProduct = localStorage.getItem("selectedProduct");

        if (savedProduct === null) {
            alert("ابتدا یک محصول انتخاب کنید!");
            return;
        }

        let product = JSON.parse(savedProduct);

        // خواندن سبد خرید
        let cart = getCart();

        // بررسی وجود محصول در سبد
        let productExists = false;

        for (let i = 0; i < cart.length; i++) {

            if (cart[i].id === product.id) {

                cart[i].quantity++;
                productExists = true;

                break;
            }
        }

        // اگر محصول قبلاً وجود نداشت
        if (productExists === false) {

            product.quantity = 1;

            cart.push(product);

        }

        // ذخیره سبد خرید
        saveCart(cart);

        alert("محصول به سبد خرید اضافه شد!");

    });

}
