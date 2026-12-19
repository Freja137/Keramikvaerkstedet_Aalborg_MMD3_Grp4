export default {
    setup() {
        const { ref, nextTick } = Vue;

        const menuOpen = ref(false);
        const burgerButton = ref(null);
        const closeButton = ref(null);

        const menuItems = [
            { name: 'Værksteder', link: 'vaerksteder.html' },
            { name: 'Medlemskab', link: 'medlemskab.html' },
            { name: 'Workshops', link: 'workshops.html' },
            { name: 'Arrangementer & events', link: 'arrangementer_og_events.html' },
            { name: 'Om os', link: 'om_os.html' },
            { name: 'Keramik to-go', link: 'keramik_to_go.html' },
            { name: 'Kontakt', link: 'kontakt.html' },
        ];

        const currentPage = window.location.pathname.split('/').pop();

        async function openMenu() {
            menuOpen.value = true;
            document.body.classList.add('menu-open');

            await nextTick();
            closeButton.value?.focus();
        }

        function closeMenu() {
            menuOpen.value = false;
            document.body.classList.remove('menu-open');
            burgerButton.value?.focus();
        }

        return {
            menuOpen,
            burgerButton,
            closeButton,
            menuItems,
            currentPage,
            openMenu,
            closeMenu,
        };
    },

    template: `
        <header class="header">
            <a href="index.html" class="header-logo">
                <img
                    src="./assets/img/BomærkeKomplekst_SimpeltType copy-kopi.svg"
                    alt="Keramikværkstedet Aalborg logo"
                >
            </a>

            <nav class="desktop-nav" aria-label="Hovednavigation">
                <ul>
                    <li v-for="item in menuItems" :key="item.link">
                        <a
                            :href="item.link"
                            :class="{ active: currentPage === item.link }"
                            :aria-current="currentPage === item.link ? 'page' : null"
                        >
                            {{ item.name }}
                        </a>
                    </li>
                </ul>
            </nav>

            <button
                ref="burgerButton"
                class="burger-menu"
                type="button"
                aria-label="Åbn menu"
                aria-controls="mobile-nav"
                :aria-expanded="menuOpen"
                @click="openMenu"
            >
                <i class="fa-solid fa-bars" aria-hidden="true"></i>
            </button>

            <div
                class="menu-overlay"
                :class="{ 'is-open': menuOpen }"
                aria-hidden="true"
                @click="closeMenu"
            ></div>

            <nav
                id="mobile-nav"
                class="mobile-nav"
                aria-label="Mobilnavigation"
                :class="{ 'is-open': menuOpen }"
                :inert="!menuOpen"
                @keydown.esc="closeMenu"
            >
                <button
                    ref="closeButton"
                    class="close-menu"
                    type="button"
                    aria-label="Luk menu"
                    @click="closeMenu"
                >
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>

                <ul>
                    <li v-for="item in menuItems" :key="item.link">
                        <a
                            :href="item.link"
                            :class="{ active: currentPage === item.link }"
                            :aria-current="currentPage === item.link ? 'page' : null"
                        >
                            {{ item.name }}
                        </a>
                    </li>
                </ul>

                <img
                    class="menu-illustration"
                    src="./assets/img/Artboard_76.svg"
                    alt=""
                >
            </nav>
        </header>
    `,
};