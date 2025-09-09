const header = (onConfigClick) => {
    const cabecera = document.createElement('header');
    cabecera.classList.add('header');

    const menuBtn = document.createElement('button');
    const iconoMenu = document.createElement('span');
    iconoMenu.classList.add('material-symbols-outlined');
    iconoMenu.textContent = 'settings';
    menuBtn.appendChild(iconoMenu);

    menuBtn.addEventListener('click', onConfigClick);

    const titulo = document.createElement('h1');
    titulo.textContent = 'Convertidor de divisa';

    cabecera.appendChild(titulo);
    cabecera.appendChild(menuBtn);

    return cabecera;
};

export default header;