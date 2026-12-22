export default {
    props: {
        workshop: {
            type: Object,
            required: true,
        },
    },

    methods: {
        // dato formatering
        formaterDato(dato) {
            if (!dato) return "";

            const datoTekst = String(dato);

            const year = Number(datoTekst.slice(0, 4));
            const month = Number(datoTekst.slice(4, 6));
            const day = Number(datoTekst.slice(6, 8));

            const dataObjekt = new Date(year, month, day);

            const formateretData = new Intl.DateTimeFormat("da-DK", {
                day: "numeric",
                month: "short",
                year: "numeric"
            }).format(dataObjekt);
            return `Fra ${formateretData}`
        },
        // varighed formatering 
        formaterVarighed(varighed) {
            if (varighed === null || varighed === undefined || varighed === "") {
                return "";
            }

            const antal = Number(varighed);
            return `${antal} ${antal === 1 ? "time" : "timer"}`;
            },
            // Pris formatering
            formaterPris(pris) {
                if (pris === null || pris === undefined || pris === "") {
                    return "";
                }

                return `${pris} kr.`
            }
    },
    
    template: `
        <article class="workshop-card">
            <a class="workshop-card__link" :href="workshop.url">
                <div class="workshop-card__media">
                    <img
                        v-if="workshop.billedeUrl"
                        :src="workshop.billedeUrl"
                        :alt="workshop.billedeAlt || ''"
                        loading="lazy"
                    >
                    
                    <span
                        v-if="workshop.adgang || workshop.niveau"
                        class="workshop-card__badge"
                    >
                        {{ workshop.adgang || workshop.niveau }}
                    </span>
                    <span v-if="workshop.pladsstatus" class="workshop-card__status">
                        {{ workshop.pladsstatus }}
                    </span>
                </div>

                <div class="workshop-card__content">

                    <span 
                    v-if="workshop.deltagelse" 
                    class="workshop-card_deltagelse">
                        <i class="fa-solid fa-user" aria-hidden="true"></i>{{ workshop.deltagelse }}
                    </span>

                    <h3 class="workshop-card__title">{{ workshop.titel }}</h3>
                    <p v-if="workshop.teaser">{{ workshop.teaser }}</p>

                    <ul class="workshop-card__details">
                        <li v-if="workshop.dato">
                            <i class="fa-regular fa-calendar" aria-hidden="true"></i> {{ formaterDato(workshop.dato) }}
                        </li>
                        <li v-if="workshop.adresse">
                            <i class="fa-solid fa-location-dot" aria-hidden="true"></i> {{ workshop.adresse }}
                        </li>
                        <li v-if="workshop.varighed">
                            <i class="fa-regular fa-clock" aria-hidden="true"></i> {{ formaterVarighed(workshop.varighed) }}
                        </li>
                    </ul>

                    <div class="workshop-card__footer">
                        <span>
                            <i class="fa-solid fa-coins" aria-hidden="true"></i>{{ formaterPris(workshop.pris) }}
                        </span>
                        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </div>
                </div>
            </a>
        </article>
    `,
};