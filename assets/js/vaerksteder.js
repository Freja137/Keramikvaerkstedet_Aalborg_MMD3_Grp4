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
// Ugedage i kronologisk rækkefølge
export const ugedage = [
    { value: "mandag", label: "Mandag" },
    { value: "tirsdag", label: "Tirsdag" },
    { value: "onsdag", label: "Onsdag" },
    { value: "torsdag", label: "Torsdag" },
    { value: "fredag", label: "Fredag" },
    { value: "loerdag", label: "Lørdag" },
    { value: "soendag", label: "Søndag" },
];

// Formatér værkstedets åbningstider
export function formatOpeningHours(dag) {
    if (!dag) return "Ikke angivet";

    if (dag.status === "aaben" && dag.aabner && dag.lukker) {
        return `${dag.aabner.slice(0, 5)} - ${dag.lukker.slice(0, 5)}`;
    }

    if (dag.status === "kun_medlemmer") {
        return "Åben for medlemmer";
    }

    if (dag.status === "lukket") {
        return "Lukket";
    }

    if (dag.status === "efter_aftale") {
        return "Efter aftale";
    }

    return "Ikke angivet";
}

// Gruppér værkstedets åbningstider
// Gruppér værkstedets åbningstider
export function groupOpeningHours(aabningstider) {
    const groups = [];
    const members = [];

    for (const dag of ugedage) {
        const info = aabningstider?.[dag.value];

        if (!info || !info.status) continue;

        // Saml dage med adgang for medlemmer
        if (info.status === "kun_medlemmer") {
            members.push(dag.label);
            continue;
        }

        const hours = formatOpeningHours(info);
        const lastGroup = groups[groups.length - 1];

        // Gruppér sammenhængende dage med samme åbningstider
        if (
            lastGroup &&
            lastGroup.hours === hours &&
            lastGroup.lastIndex === ugedage.indexOf(dag) - 1
        ) {
            lastGroup.days.push(dag.label);
            lastGroup.lastIndex = ugedage.indexOf(dag);
        } else {
            groups.push({
                days: [dag.label],
                hours: hours,
                lastIndex: ugedage.indexOf(dag)
            });
        }
    }

    // Formatér gruppernes ugedage
    const rows = groups.map(group => ({
        label: group.days.length > 1
            ? `${group.days[0]} - ${group.days.at(-1).toLowerCase()}`
            : group.days[0],
        hours: group.hours
    }));

    // Tilføj dage med adgang for medlemmer
    if (members.length > 0) {
        // Placér søndag først
        if (members.includes("Søndag")) {
            members.splice(members.indexOf("Søndag"), 1);
            members.unshift("Søndag");
        }

        const label = members.length > 1
            ? members[0] +
            (members.length > 2
                ? ", " + members.slice(1, -1).join(", ").toLowerCase()
                : "") +
            " og " + members.at(-1).toLowerCase()
            : members[0];

        rows.push({
            label: label,
            hours: "Åben for medlemmer"
        });
    }

    return rows;
}