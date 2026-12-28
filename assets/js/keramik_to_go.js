
// Henter galleriet og navigationsknapperne
const gallery = document.querySelector(".togo-gallery");
const prevButton = document.querySelector(".togo-prev");
const nextButton = document.querySelector(".togo-next");

// Skifter billede ud fra den valgte retning
function changeSlide(direction) {

    // Henter alle billeder i galleriet som et array
    const images = [...gallery.querySelectorAll("img")];

    // Finder det billede, som er tættest på galleriets aktuelle scrollposition
    const currentSlide = images.reduce((closest, image, index) => {
        return Math.abs(image.offsetLeft - gallery.scrollLeft) <
            Math.abs(images[closest].offsetLeft - gallery.scrollLeft)
            ? index : closest;
    }, 0);

    // Beregner næste billede, så slideshowet fortsætter i en løkke
    const nextSlide =
        (currentSlide + direction + images.length) % images.length;

    // Scroller til det valgte billede med en glidende overgang
    gallery.scrollTo({
        left: images[nextSlide].offsetLeft,
        behavior: "smooth"
    });
}

// Viser forrige billede ved klik på venstre pil
prevButton.addEventListener("click", () => {
    changeSlide(-1);
});

// Viser næste billede ved klik på højre pil
nextButton.addEventListener("click", () => {
    changeSlide(1);
});