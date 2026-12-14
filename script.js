// Papa ka WhatsApp Number (91 ke saath)
const PAPA_WHATSAPP = "917999405223";

// 1. TAB SWITCHING LOGIC (Buyer vs Seller)
const tabBuyer = document.getElementById("tab-buyer");
const tabSeller = document.getElementById("tab-seller");
const panelBuyer = document.getElementById("panel-buyer");
const panelSeller = document.getElementById("panel-seller");

tabBuyer.addEventListener("click", function () {
    tabBuyer.classList.add("active");
    tabSeller.classList.remove("active");
    panelBuyer.classList.remove("hidden");
    panelSeller.classList.add("hidden");
});

tabSeller.addEventListener("click", function () {
    tabSeller.classList.add("active");
    tabBuyer.classList.remove("active");
    panelSeller.classList.remove("hidden");
    panelBuyer.classList.add("hidden");
});

// 2. DYNAMIC AREA UNITS (Khet -> Acre/Bigha/Hectare, Plot/Ghar -> Sq. Ft./Gaj)
function updateUnits(category, selectId, inputId) {
    const selectEl = document.getElementById(selectId);
    const inputEl = document.getElementById(inputId);

    if (category === "Khet") {
        selectEl.innerHTML =
            '<option value="Acre">Acre</option>' +
            '<option value="Bigha">Bigha</option>' +
            '<option value="Hectare">Hectare</option>';
        inputEl.placeholder = "e.g. 2.5";
    } else {
        selectEl.innerHTML =
            '<option value="Sq. Ft.">Sq. Ft.</option>' +
            '<option value="Gaj">Gaj</option>' +
            '<option value="Sq. Meter">Sq. Meter</option>';
        inputEl.placeholder = "e.g. 1200";
    }
}

document.querySelectorAll('input[name="buyer-type"]').forEach(function (radio) {
    radio.addEventListener("change", function (e) {
        updateUnits(e.target.value, "buyer-unit", "buyer-size");
    });
});

document.querySelectorAll('input[name="seller-type"]').forEach(function (radio) {
    radio.addEventListener("change", function (e) {
        updateUnits(e.target.value, "seller-unit", "seller-size");
    });
});

// 3. BUYER FORM SUBMIT -> WHATSAPP
document.getElementById("buyer-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const type = document.querySelector('input[name="buyer-type"]:checked').value;
    const name = document.getElementById("buyer-name").value.trim();
    const phone = document.getElementById("buyer-phone").value.trim();
    const location = document.getElementById("buyer-location").value.trim();
    const size = document.getElementById("buyer-size").value.trim();
    const unit = document.getElementById("buyer-unit").value;
    const budget = document.getElementById("buyer-budget").value.trim();
    const notes = document.getElementById("buyer-notes").value.trim();

    const areaText = size ? size + " " + unit : "Not specified";

    let message =
        "Namaste Arun Raut ji,\n" +
        "*MUJHE PROPERTY CHAHIYE*\n" +
        "• *Type:* " + type + "\n" +
        "• *Naam:* " + name + "\n" +
        "• *Mobile:* " + phone + "\n" +
        "• *Area:* " + location + "\n" +
        "• *Size:* " + areaText + "\n" +
        "• *Budget:* " + budget;

    if (notes) {
        message += "\n• *Khaas Requirement:* " + notes;
    }

    const url = "https://wa.me/" + PAPA_WHATSAPP + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
});

// 4. SELLER FORM SUBMIT -> WHATSAPP
document.getElementById("seller-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const type = document.querySelector('input[name="seller-type"]:checked').value;
    const name = document.getElementById("seller-name").value.trim();
    const phone = document.getElementById("seller-phone").value.trim();
    const location = document.getElementById("seller-location").value.trim();
    const size = document.getElementById("seller-size").value.trim();
    const unit = document.getElementById("seller-unit").value;
    const price = document.getElementById("seller-price").value.trim();
    const notes = document.getElementById("seller-notes").value.trim();

    let message =
        "Namaste Arun Raut ji,\n" +
        "*MUJHE PROPERTY BECHNI HAI*\n" +
        "• *Type:* " + type + "\n" +
        "• *Owner Naam:* " + name + "\n" +
        "• *Mobile:* " + phone + "\n" +
        "• *Location:* " + location + "\n" +
        "• *Kul Size:* " + size + " " + unit + "\n" +
        "• *Expected Price:* " + price;

    if (notes) {
        message += "\n• *Khaas Baat:* " + notes;
    }

    const url = "https://wa.me/" + PAPA_WHATSAPP + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
});

// 5. SHARE BUTTON LOGIC
document.getElementById("share-btn").addEventListener("click", function () {
    const shareText =
        "*Arun Raut — Property Dealer (Sausar)*\n" +
        "Khet, Plot ya Ghar kharidne aur bechne ke liye seedha sampark karein:\n" +
        "Mobile / WhatsApp: +91 79994 05223";

    const waUrl = "https://wa.me/?text=" + encodeURIComponent(shareText);
    window.open(waUrl, "_blank");
});