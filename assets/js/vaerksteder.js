/* Image comparison slider – tekniske referencer:
https://www.w3schools.com/howto/howto_js_image_comparison.asp
https://markodenic.tech/a-before-after-image-slider-in-2-lines-of-javascript/
*/
export function initComparison() {
    const container = document.querySelector(".img-comp-container");
    const slider = document.querySelector(".img-comp-slider");

    if (!container || !slider) return;

    function updateComparison() {
        container.style.setProperty("--position", `${slider.value}%`);
    }

    slider.addEventListener("input", updateComparison);

    updateComparison();
}

// Henter værksteder og tilhørende billeder via WordPress REST API
export async function fetchLocations() {
    const response = await fetch(
        "https://keramikvaerkstedet-aalborg.fischerdesign.dk/wp-json/wp/v2/posts?categories=3&_embed"
    );
    if (!response.ok) {
        throw new Error("Kunne ikke hente værksteder");
    }
    const locations = await response.json();

    // Hent billeder fra WordPress' mediebibliotek
    for (const location of locations) {
        if (location.acf.billede) {
            const imageResponse = await fetch(
                `https://keramikvaerkstedet-aalborg.fischerdesign.dk/wp-json/wp/v2/media/${location.acf.billede}`
            );

            if (imageResponse.ok) {
                const image = await imageResponse.json();

                location.billedeUrl = image.source_url;
                location.billedeAlt = image.alt_text;
            }
        }
    }

    return locations;
}