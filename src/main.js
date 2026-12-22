import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { applyDocumentLocale, getLocaleFromPath } from "./i18n/index.js";

import "@fontsource/urbanist/latin-400.css";
import "@fontsource/urbanist/latin-500.css";
import "@fontsource/urbanist/latin-600.css";
import "@fontsource/urbanist/latin-700.css";
import "@fontsource/urbanist/latin-800.css";
import "@fontsource/urbanist/latin-900.css";

import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";

import "./styles/index.css";
import "./styles/portfolio.css";
import "./styles/motion.css";

import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import {
  faArrowDown,
  faArrowUpRightFromSquare,
  faArrowLeft,
  faArrowRight,
  faPlus,
  faXmark,
  faEnvelope,
  faPhone,
  faCircle,
  faCircleInfo,
  faCheck
} from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";

// Set html lang/dir immediately before mounting Vue
if (typeof window !== "undefined") {
  applyDocumentLocale(getLocaleFromPath(window.location.pathname));
}

library.add(
  faArrowDown,
  faArrowUpRightFromSquare,
  faArrowLeft,
  faArrowRight,
  faPlus,
  faXmark,
  faEnvelope,
  faPhone,
  faCircle,
  faCircleInfo,
  faCheck,
  faLinkedin,
  faGithub
);

const app = createApp(App);
app.component("font-awesome-icon", FontAwesomeIcon);
app.use(router);
app.mount("#app");
