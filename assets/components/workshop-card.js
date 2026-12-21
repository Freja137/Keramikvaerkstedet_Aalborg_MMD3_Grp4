export default {
    props: {
        workshop: {
            type: Object,
            required: true,
        },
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
                            <i class="fa-regular fa-calendar" aria-hidden="true"></i>{{ workshop.dato }}
                        </li>
                        <li v-if="workshop.adresse">
                            <i class="fa-solid fa-location-dot" aria-hidden="true"></i>{{ workshop.adresse }}
                        </li>
                        <li v-if="workshop.varighed">
                            <i class="fa-regular fa-clock" aria-hidden="true"></i>{{ workshop.varighed }}
                        </li>
                    </ul>

                    <div class="workshop-card__footer">
                        <span>
                            <i class="fa-solid fa-coins" aria-hidden="true"></i>{{ workshop.pris }}
                        </span>
                        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </div>
                </div>
            </a>
        </article>
    `,
};