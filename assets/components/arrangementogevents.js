export default {
    props: {
        arrangementevents: {
            type: Object,
            required: true,
        },
    },

    template: `
        <article class="arrangementogevents">
            <p><span> {{ arrangementevents.underoverskrift }} </span></p>
            <h3> {{ arrangementevents.titel }} </h3>
            <p> {{ arrangementevents.beskrivelse }} </p>
            <img 
            :src="arrangementevents.billede" 
            :alt="arrangementevents.alt"
            loading="lazy"
            >
            </article>
            `,
};