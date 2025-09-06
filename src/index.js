import './sass/app.scss';

import header from './components/header.js';

import inicioPage from './pages/inicioPage.js';
import ajustePage from './pages/ajustePage.js';

/*
const routesPages = (namePage) => {
    const content = document.getElementById('content-page');
    content.innerHTML = '';
    switch (namePage) {
        case 'ajustePage':
            content.appendChild(ajustePage());
            break;
        default: //'Responsive' | 'defaul'
            content.appendChild(inicioPage());
            break;
    }
}
*/

page.appendChild(header());
page.appendChild(inicioPage());
routesPages('default');