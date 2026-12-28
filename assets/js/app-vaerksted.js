import TheHeader from "../components/TheHeader.js";
import TheFooter from "../components/TheFooter.js";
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
    },

    data() {
        return {
            accordionOpen: false,

            // Værksteder
            locations: [],
            selectedLocation: null,
            ugedage: ugedage,
        };
    },

    methods: {
        formatOpeningHours,
        groupOpeningHours,
    },

    async mounted() {
        // Initialiser image comparison slider
        if (document.querySelector(".img-comp-container")) {
            initComparison();
        }

        // Hent værksteder fra WordPress
        try {
            this.locations = await fetchLocations();

            // Placér Nørregade først
            this.locations.sort((a, b) =>
                Number(b.slug === "noerregade") -
                Number(a.slug === "noerregade")
            );

            // Vis Nørregade som default
            this.selectedLocation = this.locations[0] || null;

        } catch (error) {
            console.error("Fejl ved hentning af værksteder:", error);
        }
    },

}).mount("#app");