export default {
    props: {
        entry: {
            type: Object,
            required: true,
        },
    },

    template: `
        <article class="entry-card">
            <img 
            :src="entry.billede"
            :alt="entry.alt"
            loading="lazy"
        >

        <h3> {{ entry.titel }} </h3>
        <p> {{ entry.beskrivelse }} </p>
        <a :href="entry.link" 
            class="btn-primary"
            >
            {{ entry.knaptekst }}
        </a>
        </article>
    `,
};