let currentSlide = 0;
const totalSlides = 4;

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

function updateSlide() {
    document.querySelector(".slider-container")
        .style.transform = `translateX(-${currentSlide * 100}vw)`;
}

/* BRAND NAME GENERATOR */
function generateBrand() {
    let keyword = document.getElementById("keyword").value;
    let results = document.getElementById("brandResults");

    if (!keyword) {
        results.innerHTML = "Please enter a keyword!";
        return;
    }

    let names = [
        keyword + " Creations",
        "The " + keyword + " Studio",
        keyword + " Boutique",
        keyword + " Crafts Co.",
        "Handmade " + keyword,
        keyword + " Bliss"
    ];

    results.innerHTML = "";
    names.forEach(name => {
        results.innerHTML += "<p>" + name + "</p>";
    });
}
/* Save Seller Details */
function saveSeller() {
    let seller = {
        name: document.getElementById("name").value,
        contact: document.getElementById("contact").value,
        address: document.getElementById("address").value,
        email: document.getElementById("email").value,
        product: document.getElementById("product").value
    };

    localStorage.setItem("sellerData", JSON.stringify(seller));
    document.getElementById("formMessage").innerText = "Details Saved Successfully!";
}

/* Image Preview */
function previewImages() {
    let preview = document.getElementById("imagePreview");
    preview.innerHTML = "";

    let files = document.getElementById("productImage").files;

    for (let i = 0; i < files.length; i++) {
        let reader = new FileReader();

        reader.onload = function(e) {
            let img = document.createElement("img");
            img.src = e.target.result;
            preview.appendChild(img);
        }

        reader.readAsDataURL(files[i]);
    }
}
/* DOWNLOAD FUNCTION */
function downloadFile(path) {
    window.location.href = path;
}