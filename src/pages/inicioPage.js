export const tasasDeCambio = {
    USD: { EUR: 0.9, COP: 4000 },
    EUR: { USD: 1.1, COP: 4500 },
    COP: { USD: 0.00025, EUR: 0.00022 }
};

export const abrirConfiguracion = (contentPage, resultado) => {
    if (document.querySelector('.modal-config')) return;

    const modal = document.createElement("div");
    modal.classList.add("modal-config");

    const formConfig = document.createElement("form");
    formConfig.classList.add("form-config");

    const tituloConfig = document.createElement("h3");
    tituloConfig.textContent = "Configuración de Tasas";
    formConfig.appendChild(tituloConfig);

    for (const origen in tasasDeCambio) {
        for (const destino in tasasDeCambio[origen]) {
            const label = document.createElement("label");
            label.textContent = `${origen} → ${destino}: `;
            label.classList.add("label-config");

            const input = document.createElement("input");
            input.type = "number";
            input.step = "any";
            input.min = "0";
            input.value = tasasDeCambio[origen][destino];
            input.name = `${origen}_${destino}`;
            input.classList.add("input-config");

            label.appendChild(input);
            formConfig.appendChild(label);
        }
    }

    const btnGuardar = document.createElement("button");
    btnGuardar.type = "submit";
    btnGuardar.textContent = "Guardar";
    btnGuardar.classList.add("btn-guardar");
    formConfig.appendChild(btnGuardar);

    const btnCancelar = document.createElement("button");
    btnCancelar.type = "button";
    btnCancelar.textContent = "Cancelar";
    btnCancelar.classList.add("btn-cancelar");
    formConfig.appendChild(btnCancelar);

    modal.appendChild(formConfig);
    contentPage.appendChild(modal);

    btnCancelar.addEventListener("click", () => {
        contentPage.removeChild(modal);
    });

    formConfig.addEventListener("submit", (e) => {
        e.preventDefault();

        const formData = new FormData(formConfig);
        for (const [key, value] of formData.entries()) {
            const [origen, destino] = key.split("_");
            const tasaNueva = parseFloat(value);
            if (!isNaN(tasaNueva) && tasaNueva > 0) {
                tasasDeCambio[origen][destino] = tasaNueva;
            }
        }

        contentPage.removeChild(modal);
        resultado.textContent = "Tasas actualizadas correctamente.";
    });
};

const inicioPage = () => {
    const contentPage = document.createElement('section');

    const contenedor = document.createElement("div");
    contenedor.classList.add("formulario-container");
    contentPage.appendChild(contenedor);

    const formulario = document.createElement("div");
    formulario.classList.add("formulario");

    // Monto
    const labelMonto = document.createElement("label");
    labelMonto.setAttribute("for", "monto");
    labelMonto.textContent = "Monto:";
    formulario.appendChild(labelMonto);

    const inputMonto = document.createElement("input");
    inputMonto.setAttribute("type", "number");
    inputMonto.setAttribute("id", "monto");
    inputMonto.setAttribute("placeholder", "Ingrese monto");
    formulario.appendChild(inputMonto);

    // Divisa Origen
    const labelDivisaOrigen = document.createElement("label");
    labelDivisaOrigen.setAttribute("for", "divisa-origen");
    labelDivisaOrigen.textContent = "Divisa Origen:";
    formulario.appendChild(labelDivisaOrigen);

    const selectDivisaOrigen = document.createElement("select");
    selectDivisaOrigen.setAttribute("id", "divisa-origen");
    formulario.appendChild(selectDivisaOrigen);

    ["USD", "EUR", "COP"].forEach(divisa => {
        const optionOrigen = document.createElement("option");
        optionOrigen.value = divisa;
        optionOrigen.textContent = divisa;
        selectDivisaOrigen.appendChild(optionOrigen);
    });

    // Divisa Destino
    const labelDivisaDestino = document.createElement("label");
    labelDivisaDestino.setAttribute("for", "divisa-destino");
    labelDivisaDestino.textContent = "Divisa Destino:";
    formulario.appendChild(labelDivisaDestino);

    const selectDivisaDestino = document.createElement("select");
    selectDivisaDestino.setAttribute("id", "divisa-destino");
    formulario.appendChild(selectDivisaDestino);

    ["USD", "EUR", "COP"].forEach(divisa => {
        const optionDestino = document.createElement("option");
        optionDestino.value = divisa;
        optionDestino.textContent = divisa;
        selectDivisaDestino.appendChild(optionDestino);
    });

    // Botón Convertir
    const botonConvertir = document.createElement("button");
    botonConvertir.setAttribute("id", "convertir");
    botonConvertir.textContent = "Convertir";
    formulario.appendChild(botonConvertir);

    // Resultado
    const resultado = document.createElement("p");
    resultado.setAttribute("id", "resultado");
    resultado.textContent = "Resultado: -";
    formulario.appendChild(resultado);

    contenedor.appendChild(formulario);

    // Función para convertir divisa usando tasas anidadas
    const convertirDivisa = () => {
        const monto = parseFloat(inputMonto.value);
        const origen = selectDivisaOrigen.value;
        const destino = selectDivisaDestino.value;

        if (isNaN(monto) || monto <= 0) {
            resultado.textContent = "Por favor, ingresa un monto válido.";
            return;
        }

        if (origen === destino) {
            resultado.textContent = "La moneda de origen y destino no pueden ser iguales.";
            return;
        }

        if (!tasasDeCambio[origen] || !tasasDeCambio[origen][destino]) {
            resultado.textContent = `No hay tasa definida para convertir de ${origen} a ${destino}.`;
            return;
        }

        const tasa = tasasDeCambio[origen][destino];
        const resultadoConvertido = monto * tasa;

        resultado.textContent = `${monto} ${origen} = ${resultadoConvertido.toFixed(2)} ${destino}`;
    };

    botonConvertir.addEventListener("click", convertirDivisa);

    return { contentPage, resultado };
};

export default inicioPage;
