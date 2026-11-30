// GET HTML ELEMENTS

const neonText = document.getElementById("neonText");

const neonPreview = document.getElementById("neonPreview");

const previewScreen = document.getElementById("previewScreen");

const fontStyle = document.getElementById("fontStyle");

const lighting = document.getElementById("lighting");

const background = document.getElementById("background");

const brightness = document.getElementById("brightness");

const priceElement = document.getElementById("price");

const previewName = document.getElementById("previewName");

let selectedColor = "#ff00ff";

let selectedSize = "medium";

let cart = [];


// UPDATE TEXT

neonText.addEventListener("input", updatePreview);


// SELECT COLOR

document.querySelectorAll(".color").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".color").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedColor = this.dataset.color;

        updatePreview();

    });

});


// SELECT FONT

fontStyle.addEventListener("change", updatePreview);


// SELECT LIGHTING

lighting.addEventListener("change", updatePreview);


// SELECT BACKGROUND

background.addEventListener("change", updatePreview);


// SELECT BRIGHTNESS

brightness.addEventListener("input", updatePreview);


// SELECT SIZE

document.querySelectorAll(".size-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".size-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedSize = this.dataset.size;

        updatePreview();

    });

});


// MAIN PREVIEW FUNCTION

function updatePreview() {

    const text = neonText.value.trim() || "YOUR TEXT";

    const font = fontStyle.value;

    const effect = lighting.value;

    const bg = background.value;

    const light = brightness.value;

    // Update preview text

    neonPreview.textContent = text;

    previewName.textContent = text.toUpperCase();

    // Update font

    neonPreview.style.fontFamily = `"${font}", cursive`;

    // Update color

    neonPreview.style.color = selectedColor;

    // Update background

    previewScreen.style.background = bg;

    // Update brightness

    neonPreview.style.opacity = light / 100;

    // Reset lighting classes

    neonPreview.classList.remove(
        "flash",
        "soft",
        "off"
    );

    // Lighting effects

    if (effect === "glow") {

        neonPreview.style.textShadow = `
            0 0 5px white,
            0 0 10px ${selectedColor},
            0 0 25px ${selectedColor},
            0 0 50px ${selectedColor},
            0 0 90px ${selectedColor}
        `;

    }

    else if (effect === "soft") {

        neonPreview.classList.add("soft");

        neonPreview.style.textShadow = `
            0 0 3px white,
            0 0 8px ${selectedColor},
            0 0 15px ${selectedColor}
        `;

    }

    else if (effect === "flash") {

        neonPreview.classList.add("flash");

        neonPreview.style.textShadow = `
            0 0 10px ${selectedColor},
            0 0 30px ${selectedColor}
        `;

    }

    else {

        neonPreview.classList.add("off");

        neonPreview.style.textShadow = "none";

    }


    // Update size

    if (selectedSize === "small") {

        neonPreview.style.fontSize = "35px";

    }

    else if (selectedSize === "medium") {

        neonPreview.style.fontSize = "65px";

    }

    else if (selectedSize === "large") {

        neonPreview.style.fontSize = "85px";

    }


    // Dynamic price calculation

    calculatePrice();

}


// PRICE CALCULATION

function calculatePrice() {

    let price = 2499;

    if (selectedSize === "small") {

        price = 1499;

    }

    else if (selectedSize === "medium") {

        price = 2499;

    }

    else if (selectedSize === "large") {

        price = 3999;

    }

    // Additional charge for longer text

    const length = neonText.value.length;

    if (length > 10) {

        price += (length - 10) * 100;

    }

    priceElement.textContent =
        "₹" + price.toLocaleString("en-IN");

    return price;

}


// ADD TO CART

function addToCart() {

    const item = {

        text: neonText.value || "YOUR TEXT",

        color: selectedColor,

        font: fontStyle.value,

        size: selectedSize,

        lighting: lighting.value,

        price: calculatePrice()

    };

    cart.push(item);

    document.getElementById("cartCount").textContent =
        cart.length;

    alert(
        "Your neon sign has been added to cart!\n\n" +
        "Design: " + item.text +
        "\nPrice: ₹" + item.price.toLocaleString("en-IN")
    );

}


// SHOW CART

function showCart() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let message = "YOUR CART\n\n";

    let total = 0;

    cart.forEach((item, index) => {

        message +=
            (index + 1) + ". " +
            item.text +
            "\nColor: " + item.color +
            "\nSize: " + item.size +
            "\nPrice: ₹" + item.price.toLocaleString("en-IN") +
            "\n\n";

        total += item.price;

    });

    message +=
        "TOTAL: ₹" + total.toLocaleString("en-IN");

    alert(message);

}


// RESET DESIGN

function resetDesign() {

    neonText.value = "GOOD VIBES";

    fontStyle.value = "Pacifico";

    lighting.value = "glow";

    background.value = "#101018";

    brightness.value = 80;

    selectedColor = "#ff00ff";

    selectedSize = "medium";


    document.querySelectorAll(".color").forEach(button => {

        button.classList.remove("active");

        if (button.dataset.color === "#ff00ff") {

            button.classList.add("active");

        }

    });


    document.querySelectorAll(".size-btn").forEach(button => {

        button.classList.remove("active");

        if (button.dataset.size === "medium") {

            button.classList.add("active");

        }

    });


    updatePreview();

}


// INITIALIZE PREVIEW

updatePreview();
