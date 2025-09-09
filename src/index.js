import './sass/app.scss';

import header from './components/header.js';

import inicioPage, { abrirConfiguracion } from './pages/inicioPage.js';

const { contentPage, resultado } = inicioPage();

const cabecera = header(() => abrirConfiguracion(contentPage, resultado));

page.appendChild(cabecera);
page.appendChild(contentPage);
//routesPages('default');