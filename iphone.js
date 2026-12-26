const phoneThumbnails = document.querySelectorAll(".icons img");

const mainPhoneImage = document.querySelector(".content .image img");

const pageContainer = document.querySelector(".container");

const phoneBackgroundColors = ["#806b2f", "#456783", "#393939", "#806d54", "#a50000"];



phoneThumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => {
        mainPhoneImage.src = thumbnail.src;
        mainPhoneImage.alt = `iPhone 14 Pro color option ${index + 1}`;
        pageContainer.style.backgroundColor = phoneBackgroundColors[index];
        
    });


});