import TheHeader from "../components/TheHeader.js";
import TheFooter from "../components/TheFooter.js";
import WorkshopCard from "../components/workshop-card.js";
import entryCard from "../components/entry-card.js";

const { createApp } = Vue;

createApp({
    components: {
        TheHeader,
        TheFooter,
        WorkshopCard,
        entryCard,
    },

    data() {
        return {
            accordionOpen: false,
            visMere: false,
            indlaeg: [],
            workshops: [],
            valgtNiveau: "alle",
            entryPoints: [
                // Focused entry points indhold
                {
                    id: 1,
                    titel: "Oplev vores værksteder",
                    beskrivelse: "Gå på opdagelse i vores to kreative værksteder og deres mange muligheder.",
                    billede: "./assets/img/facade-butik.webp",
                    alt: "Indgangen til værkstedet i Nørregade",
                    link: "./vaerksteder.html",
                    knaptekst: "Udforsk keramikværksteder"
                },
    
                {
                    id: 2,
                    titel: "Find dit medlemskab",
                    beskrivelse: "Gør keramik til en del af din hverdag. Vælg det medlemskab, der passer til dig.",
                    billede: "./assets/img/fællesskabet.webp",
                    alt: "kreativitet på højest niveau",
                    link: "./medlemskab.html",
                    knaptekst: "Se vores medlemskaber"
                },
    
                {
                    id: 3,
                    titel: "Udforsk vores workshops",
                    beskrivelse: "Udforsk keramikkens mange teknikker og muligheder - uanset dit erfaringsniveau",
                    billede: "./assets/img/6b13f97805e2bc828b5a2b81.webp",
                    alt: "keramisk håndværk",
                    link: "./workshops.html",
                    knaptekst: "Se vores keramikworkshops"
                },
                {
                    id: 4,
                    titel: "Oplev vores arrangementer & events",
                    beskrivelse: "Oplev kreative stunder og hyggelige arrangementer, hvor keramikken er i centrum.",
                    billede: "./assets/img/6b13fa2d05e2bc828b5a2b8d.webp",
                    alt: "glasur begyndelse",
                    link: "./arrangementer_og_events.html",
                    knaptekst: "Kommende arrangementer & events"
                }
            ]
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
        },
        // Billede nedhentning
        async hentBillede(id) {
            if (!id) return null;

            try {
                const response = await fetch(
                    `https://keramikvaerkstedet-aalborg.fischerdesign.dk/wp-json/wp/v2/media/${id}`
                );

                if (!response.ok) {
                    throw new Error ("kunne ikke hente billede");
                }

                const data = await response.json();

                return {
                    url: data.source_url,
                    alt: data.alt_text
                };
            } catch (error) {
                console.error("Fejl ved hentning af billeder", error);
                return null;
            }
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
        // Workshopscard
        dynamiskeWorkshops() {
            return this.indlaeg 
            .filter(post => 
                // Vælger specifikt kategorien workshopscards, med includes og id
                post.categories?.includes(6) &&
                post.acf?.titel)
            .map(post => ({
                id: post.id,
                url: `./workshop.html?slug=${post.slug}`,
                billedeUrl: post.billedeUrl,
                billedeAlt: post.billedeAlt,
                pladsstatus: post.acf.pladser,
                niveau: post.acf.niveau,
                deltagelse: post.acf.deltagelse,
                titel: post.acf.titel,
                teaser: post.acf.teaser,
                dato: post.acf.dato,
                adresse: post.acf.lokation,
                varighed: post.acf.varighed,
                pris: post.acf.pris,
            }));
        },

        // Nedhenter kun 3 workshops
        forsideWorkshops() {
            return this.dynamiskeWorkshops.slice(0, 3);
        },

        // filtrering af workshops
        filtreredeWorkshops() {
            return this.dynamiskeWorkshops.filter(workshop => {
                if (this.valgtNiveau === "alle") {
                    return true;
                }

                return workshop.niveau === this.valgtNiveau
            });
        }
    },

    // Nedhenting af data fra REST API
    async mounted() {
        try {
            const response = await fetch(
                "https://keramikvaerkstedet-aalborg.fischerdesign.dk/wp-json/wp/v2/posts/?per_page=100"
            );
            if (!response.ok) {
                throw new Error("kunne ikke hente data");
            }
            // Fade in på sektioner
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15
            });

            document.querySelectorAll(".fade-in").forEach(section => {
                observer.observe(section);
            });

            const data = await response.json();
            // nedhentning af billeder 
            this.indlaeg = await Promise.all(
                data.map(async post => {
                    if (post.acf?.billede) {
                        const billede = await this.hentBillede(post.acf.billede);

                        post.billedeUrl = billede?.url || "";
                        post.billedeAlt = billede?.alt || "";
                    }

                    return post;
                })
            );
            data.forEach(post => {
                console.log("ACF:", post.acf);
            });
            
        } catch (error) {
            console.log("fejl ved nedhenting af data", error);
        }
    }
}).mount("#app");