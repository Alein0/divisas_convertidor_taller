const inicioPage = ()=>{
    const contentPage = document.createElement('section');

    const titulo = document.createElement('h2');
    titulo.textContent = 'Convertir divisa';

    contentPage.appendChild(titulo);

document.addEventListener("DOMContentLoaded", () => {
    const tasasDeCambio = {
        USD: 1,
        EUR: 0.85,
        COP: 4000 
    };

    const contenedor = document.createElement("div");
    contenedor.classList.add("formulario-container");
    document.body.appendChild(contenedor);

    const formulario = document.createElement("div");
    formulario.classList.add("formulario");
    
    const labelMonto = document.createElement("label");
    labelMonto.setAttribute("for", "monto");
    labelMonto.textContent = "Monto:";
    formulario.appendChild(labelMonto);

    const inputMonto = document.createElement("input");
    inputMonto.setAttribute("type", "number");
    inputMonto.setAttribute("id", "monto");
    inputMonto.setAttribute("placeholder", "Ingrese monto");
    formulario.appendChild(inputMonto);

    const labelDivisaOrigen = document.createElement("label");
    labelDivisaOrigen.setAttribute("for", "divisa-origen");
    labelDivisaOrigen.textContent = "Divisa Origen:";
    formulario.appendChild(labelDivisaOrigen);

    const selectDivisaOrigen = document.createElement("select");
    selectDivisaOrigen.setAttribute("id", "divisa-origen");
    formulario.appendChild(selectDivisaOrigen);

    // Agregar opciones de divisas
    ["USD", "EUR", "COP"].forEach(divisa => {
        const optionOrigen = document.createElement("option");
        optionOrigen.value = divisa;
        optionOrigen.textContent = divisa;
        selectDivisaOrigen.appendChild(optionOrigen);
    });

    // Campo para seleccionar la divisa de destino
    const labelDivisaDestino = document.createElement("label");
    labelDivisaDestino.setAttribute("for", "divisa-destino");
    labelDivisaDestino.textContent = "Divisa Destino:";
    formulario.appendChild(labelDivisaDestino);

    const selectDivisaDestino = document.createElement("select");
    selectDivisaDestino.setAttribute("id", "divisa-destino");
    formulario.appendChild(selectDivisaDestino);

    // Agregar opciones de divisas
    ["USD", "EUR", "COP"].forEach(divisa => {
        const optionFinal = document.createElement("option");
        optionFinal.value = divisa;
        optionFinal.textContent = divisa;
        selectDivisaDestino.appendChild(optionFinal);
    });

    // Botón para realizar la conversión
    const botonConvertir = document.createElement("button");
    botonConvertir.setAttribute("id", "convertir");
    botonConvertir.textContent = "Convertir";
    formulario.appendChild(botonConvertir);

    // Elemento para mostrar el resultado
    const resultado = document.createElement("p");
    resultado.setAttribute("id", "resultado");
    resultado.textContent = "Resultado: -";
    formulario.appendChild(resultado);

    // Agregar el formulario al contenedor
    contenedor.appendChild(formulario);

    // Lógica para convertir el monto ingresado
    const convertirDivisa = () => {
        const monto = parseFloat(inputMonto.value);
        if (isNaN(monto) || monto <= 0 ) {
            resultado.textContent = "Por favor, ingresa un monto válido.";
            return;
        }

        const tasaOrigen = tasasDeCambio[selectDivisaOrigen.value];
        const tasaDestino = tasasDeCambio[selectDivisaDestino.value];
        const resultadoConvertido = (monto * tasaDestino) / tasaOrigen;

        resultado.textContent = ` = ${resultadoConvertido.toFixed(2)} ${selectDivisaDestino.value}`;
    };

    // Añadir el evento de clic al botón de convertir
    botonConvertir.addEventListener("click", convertirDivisa);
});
    return contentPage;
}

export default inicioPage;