document.getElementById('confirmar').addEventListener('click', function() {
    const selectValue = document.getElementById('filme-select').value;
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = '';
    if (!selectValue) {
        resultadoDiv.innerHTML = '<p class="error">Por favor, selecione um estilo de filme.</p>';
        return;
    }
    let estilo;
    switch (selectValue) {
        case '1':
            estilo = 'Ação';
            break;
        case '2':
            estilo = 'Comédia';
            break;
        case '3':
            estilo = 'Drama';
            break;
        case '4':
            estilo = 'Terror';
            break;
        case '5':
            estilo = 'Ficção Científica';
            break;
        case '6':
            estilo = 'Romance';
            break;
        default:
            resultadoDiv.innerHTML = '<p class="error">Opção inválida selecionada.</p>';
            return;
    }
    resultadoDiv.innerHTML = `<p class="success">Seu estilo de filme favorito é: ${estilo}</p>`;
});