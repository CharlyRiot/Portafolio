import { initDialogs } from './dialogs.js';
import { initNavigation } from './navigation.js';
import { initTheme } from './theme.js';

document.querySelector('#year').textContent = new Date().getFullYear();
initTheme();
initDialogs();
initNavigation();
