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
            visMere: false,
            indlaeg: [],
            workshops: [],
        };
    },
    // Åbningstider status
    methods: {
        hentDagensStatus(post) {
            const dage = [
                "soendag",
                "mandag",
                "tirsdag",
                "onsdag",
                "torsdag",
                "fredag",
                "loerdag"
            ];
            const dag = dage[new Date().getDay()];
            return post.acf?.abningstider?.[dag]?.status ?? "ukendt";
        },
        // Dagens åbningstatus 
        hentDagensAabningstider(post) {
            const dage = [
                "soendag",
                "mandag",
                "tirsdag",
                "onsdag",
                "torsdag",
                "fredag",
                "loerdag"
            ];
            const dag = dage[new Date().getDay()];
            return post.acf?.abningstider?.[dag] ?? null;
        }
    },
    // Værksteds status 
    computed: {
        vaerksteder() {
            return this.indlaeg.filter(post => {
            return post.acf?.navn === "Nørregade" || 
                post.acf?.navn === "Hjulmagervej";
            });
        },
        
        dynamiskeWorkshops() {
            return this.indlaeg 
            .filter(post => post.acf?.title)
            .slice(0, 3)
            .map(post => ({
                id: post.id,
                url: `./workshop.html?slug=${post.slug}`,
                billedeUrl: post.acf.billedeUrl,
                billedeAlt: post.acf.billedeAlt,
                pladsstatus: post.acf.pladser,
                niveau: post.acf.niveau,
                deltagelse: post.acf.deltagelse,
                titel: post.acf.titel,
                teaser: post.acf.teaser_tekst,
                dato: post.acf.dato,
                adresse: post.acf.lokation,
                varighed: post.acf.varighed,
                pris: post.acf.pris,
            }));
        }
    },

    // Nedhenting af data fra REST API
    async mounted() {
        try {
            const response = await fetch(
                "https://keramikvaerkstedet-aalborg.fischerdesign.dk/wp-json/wp/v2/posts?per_page=100"
            );
            if (!response.ok) {
                throw new Error("kunne ikke hente data");
            }
            const data = await response.json();

            this.indlaeg = data;
            data.forEach(post => {
                console.log("ACF:", post.acf);
            });
            
        } catch (error) {
            console.log("fejl ved nedhenting af data", error);
        }
    }
}).mount("#app");