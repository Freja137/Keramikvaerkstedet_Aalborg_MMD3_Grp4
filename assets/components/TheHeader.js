export default {
    setup() {
        const { ref } = Vue;
        const menuOpen = ref(false);
        const menuItems = [
            { name: 'Værksteder', link: 'vaerksteder.html' },
            { name: 'Medlemskab', link: 'medlemskab.html' },
            { name: 'Workshops', link: 'workshops.html' },
            { name: 'Arrangementer & events', link: 'arrangementer_og_events.html' },
            { name: 'Om os', link: 'om_os.html' },
            { name: 'Keramik to-go', link: 'keramik_to_go.html' },
            { name: 'Kontakt', link: 'kontakt.html' }
        ];
        const currentPage = window.location.pathname.split('/').pop();
        function toggleMenu() {
            menuOpen.value = !menuOpen.value;
            document.body.classList.toggle(
                'menu-open',
                menuOpen.value
            );
        }
        return {
            menuOpen,
            menuItems,
            currentPage,
            toggleMenu
        };
    },
    template: `
        <header class="header">
            <!-- Logo -->
            <a href="index.html" class="header-logo">
                <img src="./assets/img/BomærkeKomplekst_SimpeltType copy-kopi.svg"
                     alt="Keramikværkstedet Aalborg logo">
            </a>
            <!-- Tablet- og desktopnavigation -->
            <nav class="desktop-nav" aria-label="Hovednavigation">
                <ul>
                    <li v-for="item in menuItems" :key="item.link">
                        <a :href="item.link"
                           :class="{ active: currentPage === item.link }"
                           :aria-current="currentPage === item.link ? 'page' : null">
                            {{ item.name }}
                        </a>
                    </li>
                </ul>
            </nav>
            <!-- Burgermenuikon -->
            <button class="burger-menu"
                    @click="toggleMenu"
                    :aria-expanded="menuOpen"
                    aria-controls="mobile-nav"
                    aria-label="Åbn menu">
                <i class="fa-solid fa-bars" aria-hidden="true"></i>
            </button>
            <!-- Overlay -->
            <div class="menu-overlay"
                 :class="{ 'is-open': menuOpen }"
                 @click="toggleMenu">
            </div>
            <!-- Mobilnavigation -->
            <nav id="mobile-nav"
                 class="mobile-nav"
                 :class="{ 'is-open': menuOpen }"
                 :inert="!menuOpen"
                 aria-label="Hovednavigation"
                 @keydown.esc="toggleMenu">
                <!-- Lukkeikon -->
                <button class="close-menu"
                        @click="toggleMenu"
                        aria-label="Luk menu">
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
                <!-- Menupunkter -->
                <ul>
                    <li v-for="item in menuItems" :key="item.link">
                        <a :href="item.link"
                           :class="{ active: currentPage === item.link }"
                           :aria-current="currentPage === item.link ? 'page' : null">
                            {{ item.name }}
                        </a>
                    </li>
                </ul>
                <!-- Illustration -->
                <img class="menu-illustration"
                     src="./assets/img/Artboard_76.svg"
                     alt="illustration er en keramikvase">
            </nav>
        </header>
    `
};