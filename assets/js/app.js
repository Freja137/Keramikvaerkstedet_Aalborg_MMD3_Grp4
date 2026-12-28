import TheHeader from "../components/TheHeader.js";
import TheFooter from "../components/TheFooter.js";
import WorkshopCard from "../components/workshop-card.js";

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

}).mount("#app");