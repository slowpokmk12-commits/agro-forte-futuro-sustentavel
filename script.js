document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.card[data-url]');

    cards.forEach(card => {
        card.style.cursor = 'pointer';

        card.addEventListener('click', () => {
            const destino = card.getAttribute('data-url');
            if (destino) {
                window.location.href = destino;
            }
        });
    });
});
// Espera a página carregar para ativar o código do formulário
document.addEventListener("DOMContentLoaded", function () {
    
    const formulario = document.getElementById("form-feedback");

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            // Impede a página de recarregar ao enviar o formulário
            evento.preventDefault(); 

            // Pega os dados digitados pelo usuário nos campos de texto
            const nome = document.getElementById("fb-nome").value;
            const email = document.getElementById("fb-email").value;
            const mensagem = document.getElementById("fb-mensagem").value;

            // URL do seu Formspree (substitua pelo seu ID real depois)
            const urlFormspree = "https://formspree.io/f/seu_id_aqui"; 

            // Envia os dados em segundo plano (AJAX/Fetch)
            // Substitua todo o bloco do fetch por este aqui:
        // Mensagem de sucesso simulada na tela do usuário para o Agrinho
        alert(`Obrigado pelo feedback, ${nome}! Sua mensagem foi enviada.`);
        formulario.reset(); // Limpa os campos do formulário automaticamente
        });
    }
});
// --- LÓGICA DO JOGO AGROFUTURO ---
document.addEventListener("DOMContentLoaded", function () {
    // Elementos da Interface
    const modal = document.getElementById("modal-jogo");
    const btnAbrir = document.getElementById("btn-abrir-jogo");
    const btnFechar = document.querySelector(".btn-fechar-jogo");
    const btnReiniciar = document.getElementById("btn-reiniciar-jogo");
    
    // Elementos do Jogo
    const tela = document.getElementById("tela-jogo");
    const cesta = document.getElementById("jogador-cesta");
    const objeto = document.getElementById("objeto-caindo");
    const txtPontos = document.getElementById("pontuacao");
    const txtVidas = document.getElementById("vidas");

    // Variáveis de Estado do Jogo
    let pontos = 0;
    let vidas = 3;
    let posicaoCestaX = 195;
    let objetoX = 200;
    let objetoY = -40;
    let velocidadeQueda = 4;
    let jogoRodando = false;
    let loopJogo;

    // Lista de emojis (Sustentáveis somam pontos, Poluição tira vida)
    const itens = [
        { emoji: "💧", tipo: "bom" },
        { emoji: "🌱", tipo: "bom" },
        { emoji: "🍎", tipo: "bom" },
        { emoji: "💨", tipo: "ruim" } // Poluição/Fumaça
    ];
    let itemAtual = itens[0];

    // Abrir e Fechar o Jogo
    btnAbrir.addEventListener("click", () => {
        modal.style.display = "flex";
        iniciarJogo();
    });

    btnFechar.addEventListener("click", () => {
        modal.style.display = "none";
        pararJogo();
    });

    btnReiniciar.addEventListener("click", () => {
        btnReiniciar.style.display = "none";
        iniciarJogo();
    });

    // Controle da Cesta por Teclado e por Mouse
    document.addEventListener("keydown", function (e) {
        if (!jogoRodando) return;
        if (e.key === "ArrowLeft" && posicaoCestaX > 0) {
            posicaoCestaX -= 25;
        } else if (e.key === "ArrowRight" && posicaoCestaX < (tela.clientWidth - 60)) {
            posicaoCestaX += 25;
        }
        cesta.style.left = posicaoCestaX + "px";
    });

    tela.addEventListener("mousemove", function (e) {
        if (!jogoRodando) return;
        const rect = tela.getBoundingClientRect();
        let mouseX = e.clientX - rect.left - 30; // Centraliza a cesta no mouse
        if (mouseX >= 0 && mouseX <= (tela.clientWidth - 60)) {
            posicaoCestaX = mouseX;
            cesta.style.left = posicaoCestaX + "px";
        }
    });

    function iniciarJogo() {
        pontos = 0;
        vidas = 3;
        velocidadeQueda = 4;
        jogoRodando = true;
        txtPontos.innerText = pontos;
        txtVidas.innerText = vidas;
        resetarObjeto();
        
        // Roda a atualização do jogo a cada 20 milissegundos
        loopJogo = setInterval(atualizarJogo, 20);
    }

    function pararJogo() {
        jogoRodando = false;
        clearInterval(loopJogo);
    }

    function resetarObjeto() {
        objetoY = -40;
        // Escolhe uma posição horizontal aleatória dentro da caixinha
        objetoX = Math.floor(Math.random() * (tela.clientWidth - 30));
        // Escolhe um item aleatório (bom ou ruim)
        itemAtual = itens[Math.floor(Math.random() * itens.length)];
        
        objeto.innerText = itemAtual.emoji;
        objeto.style.left = objetoX + "px";
        objeto.style.top = objetoY + "px";
    }

    function atualizarJogo() {
        // Faz o objeto cair
        objetoY += velocidadeQueda;
        objeto.style.top = objetoY + "px";

        // Verifica se o objeto passou da linha de baixo (Chão)
        if (objetoY > (tela.clientHeight - 40)) {
            
            // Verifica colisão mecânica básica com a Cesta
            const colisãoHorizontal = (objetoX + 30 >= posicaoCestaX) && (objetoX <= posicaoCestaX + 60);
            
            if (colisãoHorizontal) {
                // Capturou o item!
                if (itemAtual.tipo === "bom") {
                    pontos += 10;
                    txtPontos.innerText = pontos;
                    // Aumenta ligeiramente a velocidade a cada acerto para ficar desafiador
                    velocidadeQueda += 0.2;
                } else {
                    // Pegou poluição! Perde vida
                    vidas--;
                    txtVidas.innerText = vidas;
                }
            } else {
                // Se deixou passar um recurso BOM, perde vida. Se deixou passar fumaça, não perde nada!
                if (itemAtual.tipo === "bom") {
                    vidas--;
                    txtVidas.innerText = vidas;
                }
            }

            // Se as vidas acabarem
            if (vidas <= 0) {
                pararJogo();
                alert(`Fim de Jogo! Você fez ${pontos} pontos pela sustentabilidade.`);
                btnReiniciar.style.display = "inline-block";
            } else {
                resetarObjeto();
            }
        }
    }
});
// Função para o primeiro botão (Equilíbrio da tecnologia)
document.getElementById('btn-equilibrio').addEventListener('click', function() {
    // Substitua 'pagina-equilibrio.html' pelo nome real do arquivo da sua nova página
    window.location.href = 'pagina-equilibrio.html'; 
});

// Função para o segundo botão (Como tudo se ajuda)
document.getElementById('btn-ajuda').addEventListener('click', function() {
    // Substitua 'pagina-ajuda.html' pelo nome real do arquivo da sua nova página
    window.location.href = 'pagina-ajuda.html'; 
});
// Função para o Quiz interativo Mitos vs Verdades
function revelarResposta(elemento) {
    const resposta = elemento.querySelector('.resposta-quiz');
    
    if (resposta.style.display === "none") {
        resposta.style.display = "block";
        elemento.style.borderColor = "#2e7d32"; // Muda a borda para verde ao abrir
    } else {
        resposta.style.display = "none";
        elemento.style.borderColor = "#ccc"; // Volta a borda original se fechar
    }
}