// const palavras = ["JAVASCRIPT", "HTML", "CSS", "PROGRAMACAO", "DESENVOLVEDOR"];
let palavras = [
    'IATE', 'GIBI', 'URNA', 'LIXA', 'ANEL', //5
    'BOINA', 'GAITA', 'SUNGA', 'VIOLA', 'SHORT', //10
    'RÉGUA', 'TIARA', 'MODEM', 'HARPA', 'FOICE', //15
    'BALAIO', 'DOMINÓ', 'ESTOJO', 'PUNHAL', 'ESPETO', //20
    'TALHER', 'SUÉTER', 'FRASCO', 'DIÁRIO', 'ENXADA', //25
    'ANDAIME', 'AVENTAL', 'GRANADA', 'INCENSO', 'FLANELA', //30
    'CORNETA', 'CRISTAL', 'GALOCHA', 'MARRETA', 'NAVALHA', //35
    'REGADOR', 'PENEIRA', 'TAMANCO', 'SERINGA', 'VOLANTE', //40
    'CACHECOL', 'CAMISOLA', 'HIDRANTE', 'POLTRONA', 'SANDÁLIA', //45
    'CLARINETE', 'FILMADORA', 'GUIRLANDA', 'FIGURINHA','ESPANADOR', //50

    // 50 - 99
    'MULA', 'URSO', 'RENA', 'RATO', 'ALCE', //5
    'SAPO', 'PERU', 'ATUM', 'LULA', 'JACU', //10
    'CERVO', 'CUTIA', 'POLVO', 'PANDA', 'CORVO', //15
    'LINCE', 'CISNE', 'HIENA', 'BAGRE', 'IRARA', //20
    'LONTRA', 'GAZELA', 'ABUTRE', 'CAVALO', 'CHACAL', //25
    'BAIACU', 'ENGUIA', 'CONDOR', 'TAINHA', 'CASTOR', //30
    'GORILA', 'GIRINO', 'CADELA', 'PARDAL', 'COELHO', //35
    'CABRITO', 'MARRECO', 'JUMENTO', 'CODORNA', 'CANGURU', //40
    'LAGARTA', 'CEGONHA', 'BABUÍNO', 'CACATUA', 'CARACOL', //45
    'JOANINHA', 'CACHORRO', 'FLAMINGO', 'ANTÍLOPE', 'CAPIVARA', //50

    //100 - 149
    'KIWI', 'UMBU', 'SOPA', 'ALHO', 'FIGO', //5
    'AIPIM', 'CURAU', 'AVEIA', 'SUSHI', 'PUDIM', //10
    'ARROZ', 'QUIBE', 'MILHO', 'PINHA', 'MANGA', //15
    'FAROFA', 'MOUSSE', 'CEBOLA', 'AMEIXA', 'RISOTO', //20
    'PICLES', 'INHAME', 'PIPOCA', 'TACACÁ', 'CUSCUZ', //25
    'CHURROS', 'CHEDDAR', 'BROWNIE', 'CANJICA', 'BOLACHA', //30
    'CUPCAKE', 'ERVILHA', 'ESFIRRA', 'SUSPIRO', 'PAMONHA', //35
    'COXINHA', 'KETCHUP', 'REPOLHO', 'PICANHA', 'ABACATE', //40
    'AMENDOIM', 'BRÓCOLIS', 'GENGIBRE', 'BEIJINHO', 'RAPADURA', //45
    'REQUEIJÃO', 'CHANTILLY', 'CARAMBOLA', 'CHOCOLATE', 'QUEIJADINHA', //50

    //150 - 199
    'MIAR', 'ROER', 'ARAR', 'AMAR', 'ORAR', //5
    'ACHAR', 'UIVAR', 'ADIAR', 'SUBIR', 'MIRAR', //10
    'COMER', 'FREAR', 'JOGAR', 'LATIR', 'OUVIR', //15
    'CURTIR', 'CUIDAR', 'FATIAR', 'EDUCAR', 'GRITAR', //20
    'TECLAR', 'TATUAR', 'SALVAR', 'SEMEAR', 'POSTAR', //25
    'CHORAR', 'CHAMAR', 'LACRAR', 'JANTAR', 'FILMAR', //30
    'AQUECER', 'APROVAR', 'AGENDAR', 'EVOLUIR', 'ESFRIAR', //35
    'NAVEGAR', 'PLANTAR', 'LEVITAR', 'FOFOCAR', 'ESCALAR', //40
    'NAMORAR', 'PEDALAR', 'QUEBRAR', 'REBOCAR', 'LEILOAR', //45
    'BLOQUEAR', 'CARIMBAR', 'CONGELAR', 'DESENHAR', 'HIDRATAR', //50

    //200 - 249
    'ATOR', 'JUIZ', 'GARI', 'PADRE', 'VIGIA', //5
    'MODELO', 'BARMAN', 'CHOFER', 'FREIRA', 'PERITO', //10
    'PINTOR', 'MÉDICO', 'PILOTO', 'XERIFE', 'FISCAL', //15
    'BIÓLOGO', 'GINASTA', 'COPEIRO', 'TAXISTA', 'MORDOMO', //20
    'MOTOBOY', 'LOCUTOR', 'PADEIRO', 'TENENTE', 'DIRETOR', //25
    'SOLDADO', 'TEÓLOGO', 'COVEIRO', 'ZELADOR', 'MAESTRO', //30
    'DIARISTA', 'LENHADOR', 'PEDAGOGO', 'MANICURE', 'PEDIATRA', //35
    'PEDREIRO', 'PEIXEIRO', 'POLICIAL', 'PESCADOR', 'SUSHIMAN', //40
    'CIENTISTA', 'ENCANADOR', 'ALPINISTA', 'BAILARINA', 'FAXINEIRO', //45
    'COZINHEIRO', 'COMEDIANTE', 'PIPOQUEIRO', 'MAQUINISTA', 'PSIQUIATRA', //50

    //300 -349
    'ALTO', 'LEVE', 'SUJO', 'RICO', 'NOVO', //5
    'FELIZ', 'FORTE', 'LIMPO', 'LOUCO', 'VESGO', //10
    'VELHO', 'LENTO', 'POBRE', 'CHATO', 'MACIO', //15
    'GRANDE', 'QUENTE', 'RÁPIDO', 'BONITO', 'QUIETO', //20
    'ESCURO', 'CALADO', 'TÍMIDO', 'CARECA', 'OLEOSO', //25
    'GELADO', 'FEBRIL', 'DESTRO', 'MURCHO', 'CAFONA', //30
    'FAMINTO', 'CANIBAL', 'CURIOSO', 'GIGANTE', 'MEDROSO', //35
    'NERVOSO', 'REDONDO', 'DEITADO', 'ANIMADO', 'RISONHO', //40
    'CIUMENTO', 'CORCUNDA', 'GRUDENTO', 'GRISALHO', 'CACHEADO', //45
    'ARREPIADO', 'DIVERTIDO', 'CONECTADO', 'CARINHOSO', 'PERFUMADO', //50
];

let palavrasDisponiveis = [...palavras];
// let palavrasDisponiveis = [];

const copiaPalavras = palavras.slice();

//TEMAS
//objetos
//animais
//alimentos
//verbos
//profissão
//adjetivo 

let palavraSecreta = "";
let palavraOculta = [];
let erros = 0;
const maxErros = 6;

//===============
let pontuacaoTotal = 0;
let sequenciaAtual = 0;
let inicioPartida = Date.now();
// var pontosTotal = 0;

const palavraDiv = document.getElementById("palavra");
const tecladoDiv = document.getElementById("teclado");
const mensagem = document.getElementById("mensagem");
const canvas = document.getElementById("forca");
const ctx = canvas.getContext("2d");

function iniciarJogo() {

    if (sequenciaAtual === 0) {
        inicioPartida = Date.now();
    }

    if (palavrasDisponiveis.length === 0) {
        mensagem.textContent = "🏁 Todas as palavras já foram usadas! Reinicie o jogo para começar tudo de novo.";
        tecladoDiv.innerHTML = "";
        palavraDiv.textContent = "";
        return;
    }

    const indice = Math.floor(Math.random() * palavrasDisponiveis.length);
    palavraSecreta = palavrasDisponiveis[indice];

    // Remove a palavra sorteada da lista
    let palavraAtr = palavrasDisponiveis.splice(indice, 1)[0];
    document.getElementById("palavraAtribuida").value = palavraAtr;

    palavraOculta = palavraSecreta.split("").map(() => "_");
    erros = 0;
    
    //   mensagem.textContent = "";
    mensagem.textContent = `Palavras restantes: ${palavrasDisponiveis.length}` + "/300";
    //   mensagem.textContent = "🏁 Todas as palavras já foram usadas!";
    tecladoDiv.innerHTML = "";
    atualizarPalavra();
    desenharForca();
    criarTeclado();
    dicaTipoPalavra();
}

function dicaTipoPalavra(){
    let palavraDaVez = document.getElementById("palavraAtribuida").value;
    let indicePalavraDaVez = copiaPalavras.indexOf(palavraDaVez);
    // document.getElementById("indiceP").value = indicePalavraDaVez;
    if(indicePalavraDaVez <= 49){
        document.getElementById("tipoP").value = "OBJETO 💡";
    }else if(indicePalavraDaVez >= 50 && indicePalavraDaVez <= 99){
        document.getElementById("tipoP").value = "ANIMAL 💡";
    }else if(indicePalavraDaVez >= 100 && indicePalavraDaVez <= 149){
        document.getElementById("tipoP").value = "ALIMENTO 💡";
    }else if(indicePalavraDaVez >= 150 && indicePalavraDaVez <= 199){
        document.getElementById("tipoP").value = "VERBO 💡";
    }else if(indicePalavraDaVez >= 200 && indicePalavraDaVez <= 249){
        document.getElementById("tipoP").value = "PROFISSÃO 💡";
    }else if(indicePalavraDaVez >= 250 && indicePalavraDaVez <= 299){
        document.getElementById("tipoP").value = "ADJETIVO 💡";
    }
}

// function iniciarJogo() {

//   carregarProgresso();

//   if (palavrasDisponiveis.length === 0) {
//     mensagem.textContent = "🏁 Todas as palavras já foram usadas!";
//     tecladoDiv.innerHTML = "";
//     palavraDiv.textContent = "";
//     return;
//   }

//   const indice = Math.floor(Math.random() * palavrasDisponiveis.length);
//   palavraSecreta = palavrasDisponiveis[indice];

//   // Remove palavra sorteada
//   palavrasDisponiveis.splice(indice, 1);

//   salvarProgresso();

//   palavraOculta = palavraSecreta.split("").map(() => "_");
//   erros = 0;
//   mensagem.textContent = `Palavras restantes: ${palavrasDisponiveis.length}`;
//   tecladoDiv.innerHTML = "";
//   atualizarPalavra();
//   desenharForca();
//   criarTeclado();
// }

function atualizarPalavra() {
    palavraDiv.textContent = palavraOculta.join("");
}

function criarTeclado() {

    const linhas = [
        "QWERTYUIOP",
        "ASDFGHJKL",
        "ZXCVBNM"
    ];

    linhas.forEach(linha => {
        const divLinha = document.createElement("div");

        linha.split("").forEach(letra => {
            const btn = document.createElement("button");
            btn.textContent = letra;
            btn.onclick = () => verificarLetra(letra, btn);
            divLinha.appendChild(btn);
        });

        tecladoDiv.appendChild(divLinha);
    });
}

// function verificarLetra(letra, botao) {
//     botao.disabled = true;
//     if (palavraSecreta.includes(letra)) {

//         botao.style.backgroundColor = "#2ecc71";
//         botao.style.color = "white";

//         palavraSecreta.split("").forEach((l, i) => {
//             if (l === letra) palavraOculta[i] = letra;
//         });
//     } else {

//         botao.style.backgroundColor = "#e74c3c";
//         botao.style.color = "white";
//         erros++;
//         desenharBoneco();
//     }

//     atualizarPalavra();
//     verificarFim();
// }
function removerAcento(letra) {
    return letra.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function verificarLetra(letra, botao) {
    botao.disabled = true;

    // 🔥 verifica ignorando acento
    if (removerAcento(palavraSecreta).includes(letra)) {

        botao.style.backgroundColor = "#2ecc71";
        botao.style.color = "white";

        palavraSecreta.split("").forEach((l, i) => {
            // 🔥 compara versão sem acento
            if (removerAcento(l) === letra) {
                palavraOculta[i] = l; // mantém o acento original
            }
        });

    } else {

        botao.style.backgroundColor = "#e74c3c";
        botao.style.color = "white";
        erros++;
        desenharBoneco();
    }

    atualizarPalavra();
    verificarFim();
}


//===========================

function calcularPontuacaoRodada() {
    switch (erros) {
        case 0: return 100;
        case 1: return 50;
        case 2: return 40;
        case 3: return 30;
        case 4: return 20;
        case 5: return 10;
        default: return 0;
    }
}


function verificarSeEntraNoRanking(pontuacao, sequencia, tempo) {

    let ranking = JSON.parse(localStorage.getItem("rankingForca")) || [];

    // Se ainda não tem 10 jogadores, entra automaticamente
    if (ranking.length < 10) return true;

    // Ordena antes de comparar
    ranking.sort((a, b) => {
        if (b.pontuacao !== a.pontuacao) return b.pontuacao - a.pontuacao;
        if (b.sequencia !== a.sequencia) return b.sequencia - a.sequencia;
        return a.tempo - b.tempo;
    });

    const ultimo = ranking[9];

    // Verifica critérios
    if (pontuacao > ultimo.pontuacao) return true;
    if (pontuacao === ultimo.pontuacao && sequencia > ultimo.sequencia) return true;
    if (
        pontuacao === ultimo.pontuacao &&
        sequencia === ultimo.sequencia &&
        tempo < ultimo.tempo
    ) return true;

    return false;
}



let tempoFinalTemp = 0;
let posicaoTemp = 0;

function abrirModalNome() {

    tempoFinalTemp = Math.floor((Date.now() - inicioPartida) / 1000);

    posicaoTemp = calcularPosicaoRanking(
        pontuacaoTotal,
        sequenciaAtual,
        tempoFinalTemp
    );

    document.getElementById("modalNome").classList.add("active");

    document.getElementById("modalNome").querySelector("h2").innerHTML =
        `🏆 Você ficou em ${posicaoTemp}º lugar!`;

    document.getElementById("modalNome").querySelector("p").innerHTML =
        `Pontuação total: <strong>${pontuacaoTotal}</strong><br>
         Sequência: ${sequenciaAtual}<br>
         Tempo: ${tempoFinalTemp}s`;
}

document.getElementById("btnSalvarRanking").addEventListener("click", () => {

    const nome = document.getElementById("inputNome").value.trim() || "Jogador";

    salvarNoRanking(nome, pontuacaoTotal, sequenciaAtual, tempoFinalTemp);

    document.getElementById("modalNome").classList.remove("active");

    mostrarModalPerdeu();
    resetarPontuacao();
});


function resetarPontuacao() {
    pontuacaoTotal = 0;
    sequenciaAtual = 0;
    inicioPartida = Date.now();
}


function calcularPosicaoRanking(pontuacao, sequencia, tempo) {

    let ranking = JSON.parse(localStorage.getItem("rankingForca")) || [];

    ranking.push({
        nome: "TEMP",
        pontuacao,
        sequencia,
        tempo
    });

    ranking.sort((a, b) => {
        if (b.pontuacao !== a.pontuacao) return b.pontuacao - a.pontuacao;
        if (b.sequencia !== a.sequencia) return b.sequencia - a.sequencia;
        return a.tempo - b.tempo;
    });

    const posicao = ranking.findIndex(j => j.nome === "TEMP");

    return posicao + 1;
}

//===========================

var numeroScore = 0;
function verificarFim() {
    if (!palavraOculta.includes("_")) {
        // mensagem.textContent = "🎉 Você venceu!";
        // const pontos = calcularPontuacao();
        // pontosTotal = pontosTotal+pontos;
        // console.log("Pontuação:", pontos);
        // alert(pontos);
        // alert(pontosTotal);
        const pontosRodada = calcularPontuacaoRodada();
        pontuacaoTotal += pontosRodada;
        sequenciaAtual++;

        winOpen();
        repostaWin.textContent = "VOCÊ ACERTOU " + "( " + palavraSecreta + " )";
        numeroScore = numeroScore + 1; //numeroSequencia
        document.getElementById("sequencia").value = "Sequência: " + numeroScore;
        desativarTeclado();
        // iniciarJogo();
    } else if (erros === maxErros) {

        tempoTotal = Math.floor((Date.now() - inicioPartida) / 1000);

        console.log("Pontuação Final:", pontuacaoTotal);
        console.log("Sequência:", sequenciaAtual);
        console.log("Tempo:", tempoTotal, "segundos");


        

        gameOverOpen();


        tempoTotal = Math.floor((Date.now() - inicioPartida) / 1000);
        // salvarNoRanking("Jogador", pontuacaoTotal, sequenciaAtual, tempoTotal);

        if (verificarSeEntraNoRanking(pontuacaoTotal, sequenciaAtual, tempoTotal)) {
            abrirModalNome();
        } else {
            // mostrarModalPerdeu();
            gameOverOpen();
            resetarPontuacao();
        }

        // pontuacaoTotal = 0;
        // sequenciaAtual = 0;
        // inicioPartida = Date.now();



        // pontosTotal = 0;
        // alert(pontosTotal);
        reposta.textContent = "A palavra é: " + palavraSecreta;
        numeroScore = 0;
        document.getElementById("sequencia").value = "Sequência: " + numeroScore;
        desativarTeclado();
    }
}

function desativarTeclado() {
    document.querySelectorAll("#teclado button").forEach(btn => btn.disabled = true);
}

function desenharForca() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(10, 230);
    ctx.lineTo(190, 230);
    ctx.moveTo(50, 230);
    ctx.lineTo(50, 20);
    ctx.lineTo(130, 20);
    ctx.lineTo(130, 50);
    ctx.stroke();

}

function desenharBoneco() {
    ctx.beginPath();
    ctx.strokeStyle = "white";
    switch (erros) {
        case 1: ctx.arc(130, 70, 20, 0, Math.PI * 2); break;
        case 2: ctx.moveTo(130, 90); ctx.lineTo(130, 150); break;
        case 3: ctx.moveTo(130, 100); ctx.lineTo(100, 130); break;
        case 4: ctx.moveTo(130, 100); ctx.lineTo(160, 130); break;
        case 5: ctx.moveTo(130, 150); ctx.lineTo(100, 180); break;
        case 6: ctx.moveTo(130, 150); ctx.lineTo(160, 180); break;
    }
    ctx.stroke();
}

function reiniciar() {
    iniciarJogo();
}

iniciarJogo();

// function salvarProgresso() {
//   localStorage.setItem("palavrasRestantes", JSON.stringify(palavrasDisponiveis));
// }

// function carregarProgresso() {
//   const salvas = localStorage.getItem("palavrasRestantes");

//   if (salvas) {
//     palavrasDisponiveis = JSON.parse(salvas);
//   } else {
//     palavrasDisponiveis = [...palavras];
//   }
// }

// function reiniciarLista() {
//   localStorage.removeItem("palavrasRestantes");
//   palavrasDisponiveis = [...palavras];
//   iniciarJogo();
// }

function winOpen(){
    let janelaOpen = document.getElementById("winFundo");
    janelaOpen.style.display = 'flex';
}

function winClose(){
    let janelaClose= document.getElementById("winFundo");
    janelaClose.style.display = 'none';
    iniciarJogo();
}

// abre janela Game Over
function gameOverOpen(){
    let janelaOpen = document.getElementById("gameOverFundo");
    janelaOpen.style.display = 'flex';
}

// fechar janela Game Over
function gameOverClose(){
    let janelaClose= document.getElementById("gameOverFundo");
    janelaClose.style.display = 'none';
    iniciarJogo();
}

// alterar ícone de definir cor de fundo ao clicar
const mode = document.getElementById('mode_icon');
const backBlack = document.getElementById('fundo1');
mode.addEventListener('click', () => {
    if(mode.classList.contains('fa-sun')){
        mode.classList.remove('fa-sun');
        mode.classList.add('fa-moon');
        backBlack.classList.add('fundoBlack');
        return;
    }
    mode.classList.remove('fa-moon');
    mode.classList.add('fa-sun');
    backBlack.classList.remove('fundoBlack');
});

// alterar ícone do menu ao clicar
const buttonMenu = document.getElementById('menu_icon');
const menuList = document.getElementById('menu-list');
buttonMenu.addEventListener('click', () => {
    if(buttonMenu.classList.contains('fa-bars')){
        buttonMenu.classList.remove('fa-bars');
        buttonMenu.classList.add('fa-xmark');
        menuList.classList.add('open');
        return;
    }
    buttonMenu.classList.remove('fa-xmark');
    buttonMenu.classList.add('fa-bars');
    menuList.classList.remove('open');
});

function openRegras(){
    let openJanela = document.getElementById("fundoRegras");
    openJanela.style.display = 'flex';
    buttonMenu.classList.remove('fa-xmark');
    buttonMenu.classList.add('fa-bars');
    menuList.classList.remove('open');
}

function closeRegras(){
    let closeJanela = document.getElementById("fundoRegras");
    closeJanela.style.display = 'none';
}

// sobre o game
function sobre(){
    alert("Jogo da forca bem básico com único intuito de passar o tempo e trabalhar a mente. Há uma função de sequência de acertos, que é zerada a cada game over.🧠");
}




const rankingPanel = document.getElementById("rankingPanel");
const btnRanking = document.getElementById("btnRanking");

btnRanking.addEventListener("click", () => {
    rankingPanel.classList.toggle("active");
    atualizarRankingVisual();
});



// function salvarNoRanking(nome, pontuacao, sequencia, tempo) {

//     let ranking = JSON.parse(localStorage.getItem("rankingForca")) || [];
    
//     ranking.push({
//         nome,
//         pontuacao,
//         sequencia,
//         tempo
//     });

//     ranking.sort((a, b) => {
//         if (b.pontuacao !== a.pontuacao) {
//             return b.pontuacao - a.pontuacao;
//         }
//         if (b.sequencia !== a.sequencia) {
//             return b.sequencia - a.sequencia;
//         }
//         return a.tempo - b.tempo;
//     });

//     ranking = ranking.slice(0, 10);

//     localStorage.setItem("rankingForca", JSON.stringify(ranking));
// }

async function salvarNoRanking(nome, pontuacao, sequencia, tempo) {

    try {
        await addDoc(collection(db, "ranking"), {
            nome,
            pontuacao,
            sequencia,
            tempo,
            criadoEm: Date.now()
        });

        console.log("Salvo no Firebase!");

    } catch (e) {
        console.error("Erro ao salvar:", e);
    }
}


// function atualizarRankingVisual() {

//     let ranking = JSON.parse(localStorage.getItem("rankingForca")) || [];
//     const lista = document.getElementById("rankingLista");

//     lista.innerHTML = "";

//     ranking.forEach((jogador, index) => {

//         let medalha = "";
//         let classeExtra = "";

//         if (index === 0) {
//             medalha = "🥇";
//             classeExtra = "ouro";
//         } else if (index === 1) {
//             medalha = "🥈";
//             classeExtra = "prata";
//         } else if (index === 2) {
//             medalha = "🥉";
//             classeExtra = "bronze";
//         }


//         lista.innerHTML += `
//             <div class="ranking-item ${classeExtra}">
//                 <strong>${medalha} ${index + 1}º</strong> 
//                 ${jogador.nome}<br>
//                 Pontos: ${jogador.pontuacao}<br>
//                 Seq: ${jogador.sequencia}<br>
//                 Tempo: ${jogador.tempo}s
//             </div>
//         `;
//     });
// }



async function atualizarRankingVisual() {

    const lista = document.getElementById("rankingLista");
    lista.innerHTML = "Carregando...";

    const querySnapshot = await getDocs(collection(db, "ranking"));

    let ranking = [];

    querySnapshot.forEach((doc) => {
        ranking.push(doc.data());
    });

    ranking.sort((a, b) => {
        if (b.pontuacao !== a.pontuacao) return b.pontuacao - a.pontuacao;
        if (b.sequencia !== a.sequencia) return b.sequencia - a.sequencia;
        return a.tempo - b.tempo;
    });

    ranking = ranking.slice(0, 10);

    lista.innerHTML = "";

    ranking.forEach((jogador, index) => {

        let medalha = "";
        let classeExtra = "";

        if (index === 0) {
            medalha = "🥇";
            classeExtra = "ouro";
        } else if (index === 1) {
            medalha = "🥈";
            classeExtra = "prata";
        } else if (index === 2) {
            medalha = "🥉";
            classeExtra = "bronze";
        }

        lista.innerHTML += `
            <div class="ranking-item ${classeExtra}">
                <strong>${medalha} ${index + 1}º</strong><br>
                ${jogador.nome}<br>
                Pontos: ${jogador.pontuacao}<br>
                Seq: ${jogador.sequencia}<br>
                Tempo: ${jogador.tempo}s
            </div>
        `;
    });
}