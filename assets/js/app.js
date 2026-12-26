import TheHeader from "../components/TheHeader.js";
import TheFooter from "../components/TheFooter.js";
import WorkshopCard from "../components/workshop-card.js";
import {
    initComparison,
    fetchLocations,
    ugedage,
    formatOpeningHours,
    groupOpeningHours
} from "./vaerksteder.js";

const { createApp } = Vue;

createApp({
    components: {
        TheHeader,
        TheFooter,
        WorkshopCard,
    },

    data() {
        return {
            accordionOpen: false,

            // Værksteder
            locations: [],
            selectedLocation: null,
            ugedage: ugedage,

            // Workshops
            workshops: [
                {
                    id: 81,
                    url: "./workshop.html?slug=glaser-dit-eget-keramik",
                    billedeUrl: "",
                    billedeAlt: "Keramikglasurer på et arbejdsbord",
                    pladsstatus: "Ledige pladser",
                    niveau: "Begynder",
                    titel: "Glaser dit eget keramik",
                    teaser: "Glaser dit færdiglavede keramik.",
                    dato: "Fra 7. januar 2027",
                    adresse: "Nørregade 18 st. th., 9000 Aalborg",
                    varighed: "1,5 timer",
                    pris: "Gratis",
                },
            ],
        };
    },

    methods: {
        formatOpeningHours,
        groupOpeningHours,
    },

    async mounted() {
        console.log("Ugedage:", this.ugedage);
        // Initialiser image comparison slider
        if (document.querySelector(".img-comp-container")) {
            initComparison();
        }

        // Hent værksteder fra WordPress
        if (document.querySelector(".location-section")) {
            console.log("Værkstedssektion fundet");

            try {
                this.locations = await fetchLocations();

                console.log("Hentede værksteder:", this.locations);

                // Placér Nørregade først
                this.locations.sort((a, b) =>
                    Number(b.slug === "noerregade") -
                    Number(a.slug === "noerregade")
                );

                // Vis Nørregade som default
                this.selectedLocation = this.locations[0] || null;

                console.log("Valgt værksted:", this.selectedLocation);
                console.log("ACF-felter:", this.selectedLocation?.acf);

                console.log("Valgt værksted:", this.selectedLocation);

            } catch (error) {
                console.error("Fejl ved hentning af værksteder:", error);
            }
        }
    },

}).mount("#app");