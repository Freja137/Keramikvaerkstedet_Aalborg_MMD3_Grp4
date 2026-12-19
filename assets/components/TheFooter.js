export default {
    setup() {
        const workshops = [
            {
                name: "Værkstedet i Nørregade",
                address: "Nørregade 18 st. th",
                city: "9000 Aalborg, Danmark",
                openingHours: [
                    { day: "Torsdag", time: "10:00 - 15:00" },
                    { day: "Fredag", time: "13:00 - 17:00" },
                    { day: "Lørdag", time: "10:00 - 15:00" },
                    {
                        day: "Søndag, Mandag og Tirsdag",
                        time: "Åben for medlemmer",
                        highlight: true
                    }
                ]
            },
            {
                name: "Værkstedet på Hjulmagervej",
                address: "Hjulmagervej 58",
                city: "9000 Aalborg, Danmark",
                openingHours: [
                    {
                        day: "Mandag - Torsdag",
                        time: "09:00 - 21:00"
                    },
                    { day: "Fredag", time: "Lukket" },
                    { day: "Lørdag - Søndag", time: "Efter aftale" }
                ]
            }
        ];

        return { workshops };
    },

    template: `
        <footer class="site-footer">
            <div class="footer-content">
                <!-- Virksomhedsoplysninger -->
                <div class="footer-company">
                    <a href="./index.html">
                        <img
                            class="footer-logo"
                            src="./assets/img/BomærkeKomplekst_SimpeltType copy-kopi.svg"
                            alt="Keramikværkstedet Aalborg logo"
                        >
                    </a>
                    <p>CVR: 44885573</p>
                    <a
                        class="footer-email"
                        href="mailto:kontakt@keramikvaerkstedetaalborg.dk"
                    >
                        <i class="fa-regular fa-envelope"
                           aria-hidden="true"></i>
                        kontakt@keramikvaerkstedetaalborg.dk
                    </a>
                </div>

                <!-- Værksteder -->
                <div
                    v-for="workshop in workshops"
                    :key="workshop.name"
                    class="footer-workshop"
                >

                    <h2>{{ workshop.name }}</h2>
                    <div class="footer-address">
                        <i class="fa-solid fa-location-dot"
                           aria-hidden="true"></i>
                        <address>
                            {{ workshop.address }}<br>
                            {{ workshop.city }}
                        </address>
                    </div>

                    <div class="footer-opening-hours">
                        <i class="fa-regular fa-clock"
                           aria-hidden="true"></i>
                        <div class="footer-hours-list">
                            <div
                                v-for="hours in workshop.openingHours"
                                :key="hours.day"
                                class="footer-hours-row"
                            >
                                <p>{{ hours.day }}</p>
                                <p :class="{ 'footer-highlight': hours.highlight }">
                                    {{ hours.time }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Sociale medier -->
                <div class="footer-socials">
                    <h2>FØLG MED</h2>
                    <div class="footer-social-links">
                        <a
                            href="https://www.facebook.com/profile.php?id=61560469780217&locale=da_DK"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                        >
                            <i class="fa-brands fa-facebook"
                               aria-hidden="true"></i>
                        </a>
                        <a
                            href="https://www.instagram.com/keramikvaerkstedet.aalborg/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <i class="fa-brands fa-instagram"
                               aria-hidden="true"></i>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Dekorativ illustration -->
            <img
                class="footer-illustration"
                src="./assets/img/Artboard 82.svg"
                alt="illustration af en keramik ovn"
                aria-hidden="true"
            >

            <!-- Copyright -->
            <p class="footer-copyright">
                © 2026 Keramikværkstedet Aalborg
            </p>

        </footer>
    `
};