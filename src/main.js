import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import '@fontsource/urbanist/latin-400.css';
import '@fontsource/urbanist/latin-600.css';
import '@fontsource/urbanist/latin-800.css';
import '@fontsource/bodoni-moda/latin-400.css';
import '@fontsource/bodoni-moda/latin-400-italic.css';

import './styles/index.css';
import './styles/portfolio.css';

import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import {
  faArrowDown,
  faArrowUp,
  faArrowUpRightFromSquare,
  faArrowLeft,
  faArrowRight,
  faPlus,
  faXmark
} from '@fortawesome/free-solid-svg-icons';

library.add(faArrowDown, faArrowUp, faArrowUpRightFromSquare, faArrowLeft, faArrowRight, faPlus, faXmark);

const app = createApp(App);
app.component('font-awesome-icon', FontAwesomeIcon);
app.use(router);
app.mount('#app');
