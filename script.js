class Pedido {
    constructor(sanduiche, precoSanduiche, acompanhamentos) {
        this.sanduiche = sanduiche;
        this.precoSanduiche = precoSanduiche;
        this.acompanhamentos = acompanhamentos; // Array com os acompanhamentos selecionados
        this.precoAcompanhamento = 2.00;
    }

    calcularTotal() {
        const totalAcompanhamentos = this.acompanhamentos.length * this.precoAcompanhamento;
        return this.precoSanduiche + totalAcompanhamentos;
    }
}

// Elementos da Interface
const formTotem = document.getElementById('form-totem');
const selectSanduiche = document.getElementById('sanduiche');
const btnMostrarAcomp = document.getElementById('btn-mostrar-acompanhamentos');
const secaoAcomp = document.getElementById('secao-acompanhamentos');
const checkboxesAcomp = document.querySelectorAll('.chk-acompanhamento');

const painelResumo = document.getElementById('painel-resumo');
const resSanduiche = document.getElementById('res-sanduiche');
const resAcompanhamentos = document.getElementById('res-acompanhamentos');
const resTotal = document.getElementById('res-total');
const btnNovoPedido = document.getElementById('btn-novo-pedido');

// Exibir a seção de acompanhamentos ao clicar no botão
btnMostrarAcomp.addEventListener('click', () => {
    secaoAcomp.classList.toggle('oculto');
});

// Garantir limite máximo de 5 acompanhamentos
checkboxesAcomp.forEach(chk => {
    chk.addEventListener('change', () => {
        const selecionados = document.querySelectorAll('.chk-acompanhamento:checked');
        if (selecionados.length > 5) {
            chk.checked = false;
            alert('Você pode selecionar no máximo 5 acompanhamentos.');
        }
    });
});

// Finalizar Pedido
formTotem.addEventListener('submit', (event) => {
    event.preventDefault();

    const opcaoSelecionada = selectSanduiche.options[selectSanduiche.selectedIndex];
    const nomeSanduiche = opcaoSelecionada.value;
    const precoSanduiche = parseFloat(opcaoSelecionada.getAttribute('data-preco'));

    // Obter acompanhamentos marcados
    const acompSelecionados = [];
    document.querySelectorAll('.chk-acompanhamento:checked').forEach(chk => {
        acompSelecionados.push(chk.value);
    });

    const pedido = new Pedido(nomeSanduiche, precoSanduiche, acompSelecionados);

    // Atualizar tela de resumo
    resSanduiche.textContent = `${pedido.sanduiche} (${pedido.precoSanduiche.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })})`;
    resAcompanhamentos.textContent = pedido.acompanhamentos.length > 0 
        ? pedido.acompanhamentos.join(', ') 
        : 'Nenhum';
    resTotal.textContent = pedido.calcularTotal().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // Alternar telas
    formTotem.classList.add('oculto');
    painelResumo.classList.remove('oculto');
});

// Iniciar um novo pedido
btnNovoPedido.addEventListener('click', () => {
    formTotem.reset();
    secaoAcomp.classList.add('oculto');
    painelResumo.classList.add('oculto');
    formTotem.classList.remove('oculto');
});