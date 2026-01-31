function iniciar() {
    let numeros = [];
    
    // Usar forEach para solicitar los 3 números
    [1, 2, 3].forEach(i => {
        const input = prompt(`Ingresa el número ${i}:`);
        const numero = parseFloat(input);
        
        if (isNaN(numero)) {
            alert("Por favor, ingresa un número válido");
            return;
        }
        
        numeros.push(numero);
    });
    
    if (numeros.length === 3) {
        ordenarNumeros(numeros);
    }
}

function ordenarNumeros(numeros) {
    console.log("Números ingresados:", numeros.join(", "));
    
    // Verificar si son iguales
    const sonIguales = numeros[0] === numeros[1] && numeros[1] === numeros[2];
    
    if (sonIguales) {
        console.log("Los tres números son iguales");
        mostrarResultados(numeros[0], numeros[0], numeros[0], true);
        return;
    }
    
    // Ordenar usando sort()
    const ascendente = [...numeros].sort((a, b) => a - b);
    const descendente = [...numeros].sort((a, b) => b - a);
    
    mostrarResultados(descendente, ascendente, false);
}

function mostrarResultados(desc, asc, sonIguales) {
    const resultadosDiv = document.getElementById("resultados");
    
    if (sonIguales) {
        resultadosDiv.innerHTML = `
            <h3>¡Los tres números son iguales!</h3>
            <p>${desc}, ${desc}, ${desc}</p>
            <p>${desc}, ${desc}, ${desc}</p>
        `;
        console.log(`Ordenados: ${desc}, ${desc}, ${desc}`);
    } else {
        resultadosDiv.innerHTML = `
            <h3>Resultados:</h3>
            <p><strong>De mayor a menor:</strong> ${desc.join(", ")}</p>
            <p><strong>De menor a mayor:</strong> ${asc.join(", ")}</p>
        `;
        console.log(`Mayor a menor: ${desc.join(", ")}`);
        console.log(`Menor a mayor: ${asc.join(", ")}`);
    }
}

// Función para pruebas rápidas
function test() {
    const pruebas = [
        [4, 4, 2],
        [4, 2, 4],
        [2, 4, 4],
        [5, 5, 5],
        [1, 2, 3],
        [7, 3, 9]
    ];
    
    console.log("=== PRUEBAS AUTOMÁTICAS ===");
    pruebas.forEach((testCase, i) => {
        console.log(`\nPrueba ${i + 1}: ${testCase}`);
        ordenarNumeros(testCase);
    });
}