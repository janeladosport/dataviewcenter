let competicoes = [];
let dados = ""
let dataSend = ''
let included = []
let exclused = []
let pos = ['ZAGUEIROS', 'LATERAIS DIREITOS', 'LATERAIS ESQUERDOS', 'VOLANTES', 'MEIAS CENTRAIS', 'MEIAS', 'PONTAS', 'CENTROAVANTES']
let matchPos = {'ZAGUEIROS': "ZAG", 'LATERAIS DIREITOS': "LD", 'LATERAIS ESQUERDOS': "LE", 'VOLANTES': "VOL", 'MEIAS CENTRAIS': "MC", 'MEIAS': "MEI", 'PONTAS': "PON", 'CENTROAVANTES': "ATA"}
let alteracoes = {
    1005337: 'MEI',
    1175321: 'MEI',
    802485: 'MC',
    880204: 'ZAG',
    880215: 'PON',
    937743: 'PON',
    145063: 'MEI',
    243459: 'MEI',
    807850: 'MEI',
    1835889: 'PON',
    109610: 'MEI',
    1170954: 'MEI',
    1199246: 'MEI',
    1200730: 'MEI',
    1463904: 'MEI',
    1899902: 'MEI',
    335807: 'MEI',
    385386: 'LE',
    1591285: 'MEI',
    311394: 'MEI',
    2027140: 'LD',
    794928: 'MEI',
    1112488: 'ZAG',
    875906: 'MEI',
    870920: 'MEI',
    1113560: 'PON',
    1015291: 'MC'
};
    idvols = [870921,1116646,1016673,873115,924404,1645786,1444694,981612,578420,872011,844601,982557,162579,973845,981621,848630,877571,330691,1485486,820057,840847,871013,1101061,2120751,840077,922570,885854,866754,866574,852556,1148584,979868,1106488,1017710,1120738,105046,870760,1587711,551746,973847,1111139,922601,887310,988852,840132, 981746, 2040561, 958676, 1173040,46798,123225,132874,158277,180059,242052,244591,263477,295167,329069,358550,559034,590262,794927,822729,831778,832662,840118,840276,842682,866392,870758,870804,870943,871032,874576,922575,931479,959620,973293,973533,973841,977677,1008832,1016930,1064039,1067671,1104068,1117513,1120721,1139775,1145106,1177404,1185617,1444694,1463909,2040561, 29735, 41837, 242213, 358166, 551422, 824152, 828839, 840150, 845178, 866417, 868030, 922556, 946945, 975319, 1003013, 1049781, 1124220, 1136107, 1170779, 1391962, 1835768, 809536, 922601, 943044, 978563, 1175760, 1471214, 1485090, 2032278, 868120, 1857028, 13630, 254561, 964127, 989384, 1035996]

    for (id of idvols){
        alteracoes[id] = 'VOL'
    }


async function carregarCompeticoes() {
    const resposta = await fetch('./dados.json');
    dados = await resposta.json();

    competicoes = dados.competicoes;
    var container = document.createElement("div")
    container.classList.add("containerNonTitle")
    document.querySelector(".container").appendChild(container)
    var competitions = document.createElement("div")
    competitions.classList.add("competicoes")
    container.appendChild(competitions)
    for (comp in competicoes){
        valorPadrao = 'Non find'
        nome = competicoes[comp]['nome'] ?? valorPadrao;
        imgSrc = competicoes[comp]['img-src'] ?? valorPadrao;
        temporadas = competicoes[comp]['temporadas'] ?? valorPadrao;
        type = competicoes[comp]['type'] ?? valorPadrao;
        if (type == 'main'){
            var box = document.createElement('div')
            box.className = 'box';
            box.setAttribute('data', nome)
            box.setAttribute('onclick', 'selectedComp(event)')
            box.innerHTML = `
                <img src="${imgSrc}" alt="" class="comp">
                ${nome}
            `

            competitions.appendChild(box)
        }
    }
}

function selectedComp(event){
    var box = event.target
    var container = document.querySelector('div.containerNonTitle')
    if (event.target.tagName == "IMG"){
        box = event.target.parentElement
    }
    const selected = document.getElementById('selected');
    if (selected) {
        selected.id = ''
    }
    
    data = box.getAttribute("data")
    box.id = 'selected'

    competicoes = dados.competicoes;
    for (comp in competicoes){
        valorPadrao = 'Non find'
        nome = competicoes[comp]['nome'] ?? valorPadrao;
        imgSrc = competicoes[comp]['img-src'] ?? valorPadrao;
        temporadas = competicoes[comp]['temporadas'] ?? valorPadrao;
        type = competicoes[comp]['type'] ?? valorPadrao;
        if (data == nome){
            let temporBox = document.getElementById("temporada")
            if (temporBox){
                temporBox.remove()
                temporBox = document.createElement("div")
                temporBox.classList.add("competicoes")
                temporBox.id = "temporada"
                container.appendChild(temporBox)
            } else {
                temporBox = document.createElement("div")
                temporBox.classList.add("competicoes")
                temporBox.id = "temporada"
                container.appendChild(temporBox)
            }
            for (temp in temporadas){
                atual = temporadas[temp]
                var newBox = document.createElement("div")
                newBox.classList.add("box")
                newBox.setAttribute("onclick", "selectTemporada(event)")
                newBox.innerHTML = atual
                temporBox.appendChild(newBox)
            }
        }
    }
    let positionBox = document.getElementById("positions")
    if (positionBox){
        positionBox.remove()
    }
    positionBox = document.createElement("div")
    positionBox.id = 'positions'
    container.appendChild(positionBox)
    for (position in pos){
        let newBoxPos = document.createElement("div")
        newBoxPos.classList.add("box")
        newBoxPos.innerHTML = pos[position]
        newBoxPos.setAttribute("onclick", 'selectPosition(event)')
        newBoxPos.setAttribute('data', matchPos[pos[position]])
        positionBox.appendChild(newBoxPos)
    }
    let finalDetailsBox = document.getElementById("detalhes")
    if (finalDetailsBox){
        finalDetailsBox.remove()
    }
    finalDetailsBox = document.createElement("div")
    finalDetailsBox.id = 'detalhes'
    container.appendChild(finalDetailsBox)
    var spanText = document.createElement("span")
    spanText.id = 'minutes-span-text'
    spanText.innerHTML = 'Minutos mínimos jogados'
    var inputMinutes = document.createElement("input")
    inputMinutes.setAttribute("type", "number")
    inputMinutes.setAttribute("step", 100)
    inputMinutes.setAttribute("value", 800)
    inputMinutes.id = 'minutes-minimum'
    finalDetailsBox.appendChild(spanText)
    finalDetailsBox.appendChild(inputMinutes)
    var spanTextX = document.createElement("span")
    var spanTextY = document.createElement("span")
    spanTextX.id = 'x-span-text'
    spanTextX.innerHTML = 'Eixo X'
    spanTextY.id = 'y-span-text'
    spanTextY.innerHTML = 'Eixo Y'
    var chooseX = document.createElement("select")
    chooseX.id = 'valorX'
    var chooseY = document.createElement("select")
    chooseY.id = 'valorY'
    var colunas = ['xOfensive','xDefesa','xPasses', 'xPasses certos', 'xPassing', 'Passing', 'xCrosses', 'xCrosses certos', 'xCrossing' , 'Crossing','xLongBalls', 'xLongBalls certas', 'xKeyPasses', 'xDribles', 'xDribles certos', 'xDribble' ,'Dribble','xCondutions',  'xDesarmes', 'xInterceptions', 'xCortes', 'xBallRecovery', 'xBlock', 'xG', 'xGOT', 'xShoot','xG com pênalti', 'xA', 'Gols', 'Duelos aéreos média','Duelos no chão média','Dribles certos', 'Dribles totais', '(%) Dribles', 'Finalizações', 'Chutes no gol', 'Chutes na trave', '(%) Eficiência finalizativa', 'Impedimentos', 'Passes tensos', 'Passes tensos certos', '(%) Passes tensos', 'Passes certos no próprio campo', '(%) Passes no próprio campo', 'Passes certos no campo do adversário', 'Passes certos', 'Passes totais', 'Bolas longas certas', 'Bolas longas totais', 'Cruzamentos certos', 'Cruzamentos totais', 'Passes totais no campo do adversário', 'Passes totais no próprio campo', '(%) Passes no campo adversário', '(%) Passe', '(%) Bola longa', '(%) Cruzamento', 'Passes para o assistente', 'Passes certos no terço final', 'Passes chave', 'Grandes chances criadas', 'Assistências', 'Bolas recuperadas', 'Bolas recuperadas no ataque', 'Desarmes', 'Interceptações', 'Cortes', 'Pênaltis cometidos', 'Gols de pênalti', '(%) Duelos no chão', '(%) Duelos aéreos', '(%) Duelos', 'Duelos vencidos', 'Duelos aéreos ganhos', 'Duelos perdidos', 'Duelos aéreos perdidos', 'Driblado', 'Faltas', 'Cartões amarelos', 'Cartões vermelhos', 'Erros que levaram à gol', 'Erros que levaram à finalização', 'Quilômetros percorridos', 'Número de sprints', 'Velocidade máxima']
    for (col in colunas){
        var metrica = colunas[col]
        var optionX = document.createElement('option')
        optionX.setAttribute("value", metrica)
        optionX.innerHTML = metrica
        var optionY = document.createElement('option')
        optionY.setAttribute("value", metrica)
        optionY.innerHTML = metrica
        chooseX.appendChild(optionX)
        chooseY.appendChild(optionY)
    }
    finalDetailsBox.appendChild(spanTextX)
    finalDetailsBox.appendChild(chooseX)
    finalDetailsBox.appendChild(spanTextY)
    finalDetailsBox.appendChild(chooseY)
    let conclusingBox = document.getElementById("concluir")
    if (conclusingBox){
        conclusingBox.remove()
    }
    conclusingBox = document.createElement("div")
    conclusingBox.id = "concluir"
    var concludeBox = document.createElement("div")
    concludeBox.classList.add("box")
    concludeBox.innerHTML = 'CONCLUIR'
    container.appendChild(conclusingBox)
    conclusingBox.appendChild(concludeBox)
    concludeBox.setAttribute("onclick", 'concluir()')
    

}

async function concluir(){
    
    var selected = document.getElementById("selected").getAttribute("data")
    var temporadasSelec = document.querySelectorAll(".selectedTemporada")
    var temporadasSelecionadas = []
    
    for (const temp of temporadasSelec){
    temporadasSelecionadas.push(Number(temp.innerHTML))
    }
    for (comp in competicoes){
            var archives = []
            var valorPadrao = 'Non find'
            nome = competicoes[comp]['nome'] ?? valorPadrao;
            temporadas = competicoes[comp]['temporadas'] ?? valorPadrao;
            if (temporadas != valorPadrao && nome == selected){
                for (temp in temporadas){
                    if (temporadasSelecionadas.includes(temporadas[temp])){
                        atual = temporadas[temp]
                        var match = competicoes[comp]['match']
                        var archive = match[String(atual)]
                        archives = archives.concat(archive)
                    }
                }
                
                dataSend = await processarCSV(archives)
                var minutes = Number(document.getElementById("minutes-minimum").value)
                var positions = []
                var posicoesSelec = document.querySelectorAll(".selectedPosition")
                for (posit of posicoesSelec){
                    positions.push(posit.getAttribute("data"))
                }
                var valorX = document.getElementById("valorX").value
                var valorY = document.getElementById("valorY").value
                
                carregarCSV(
                dataSend,
                valorX,
                valorY, positions, minutes
                )
            }
            
        }
    let container = document.querySelector(".containerNonTitle")
    container.style.display = 'none'
    let personButton = document.createElement("div")
    personButton.id = 'person-button'
    let image = document.createElement('img')
    personButton.appendChild(image)
    image.src = 'img/lapis.png'
    document.body.appendChild(personButton)
    personButton.setAttribute("onclick", 'personalizar()')
    let searchButton = document.createElement("div")
    searchButton.id = 'search-button'
    let lupaimg = document.createElement('img')
    searchButton.appendChild(lupaimg)
    lupaimg.src = 'img/lupa.png'
    document.querySelector("#cabecalho").appendChild(searchButton)
    searchButton.setAttribute("onclick", 'pesquisar()')
}

function personalizar(){
    let searchB = document.getElementById("search-button")
    if (searchB.classList.contains("ativo")){
        let searchBox = document.getElementById("search-box")
        if (searchBox){
            searchBox.remove()
        }
        searchB.classList.remove('ativo')
    }
    let container = document.querySelector(".containerNonTitle")
    container.style.display = 'flex'
    if (document.getElementById("myDiv")){
        document.getElementById("myDiv").remove()
    }
    if (document.getElementById("person-button")){
        document.getElementById("person-button").remove()
    }
    if (document.getElementById("search-button")){
        document.getElementById("search-button").remove()
    }
}


function pesquisar(){
    let searchB = document.getElementById("search-button")
    if (searchB.classList.contains("ativo")){
        let searchBox = document.getElementById("search-box")
        if (searchBox){
            searchBox.remove()
        }
        searchB.classList.remove('ativo')
    } else{ 
    searchB.classList.add("ativo")
    let searchBox = document.createElement("div")
    searchBox.id = "search-box"
    document.body.appendChild(searchBox)
    let searchCover = document.createElement("div")
    searchCover.id = "search-cover"
    searchBox.appendChild(searchCover)
    let searchBar = document.createElement("input")
    searchBar.setAttribute("type", 'text')
    searchBar.setAttribute("placeholder", 'Pesquisar jogador')
    searchCover.appendChild(searchBar)
    searchBar.addEventListener("input", function(){
    let pesquisa = this.value.toLowerCase().trim()

    let jogadoresFiltrados = dataSend.filter(jogador => 
        jogador['Nome'].toLowerCase().includes(pesquisa)
    )

    atualizarTabela(jogadoresFiltrados)
})
    let closeIcon = document.createElement("img")
    closeIcon.src = "img/close.png"
    closeIcon.id = 'search-close-icon'
    closeIcon.setAttribute("onclick", 'pesquisar()')
    searchCover.appendChild(closeIcon)
    let tabela = document.createElement("table")
    let thead = document.createElement("thead")
    let tbody = document.createElement("tbody")
    thead.innerHTML = `<tr>
      <th scope="col">Nome</th>
      <th scope="col">Time</th>
      <th scope="col">Posição</th>
      <th scope="col">Minutos jogados</th>
      <th>Ações</th>
    </tr>`
    searchCover.appendChild(tabela)
    tabela.appendChild(thead)
    tabela.appendChild(tbody)
    atualizarTabela(dataSend)
}
    

}


async function includePlayer(id){
    if (!included.includes(id)){
    included.push(id)
    } else{
    included = included.filter(player => player !== id)

    }
    exclused = exclused.filter(player => player !== id)
    personalizar()
    await concluir()
    pesquisar()
}

async function exclusePlayer(id){
    if (!exclused.includes(id)){
    exclused.push(id)
    } else{
    exclused = exclused.filter(player => player !== id)
    }
    included = included.filter(player => player !== id)
    personalizar()
    await concluir()
    pesquisar()
}


function atualizarTabela(jogadores){
    let tbody = document.querySelector("#search-box tbody")

    tbody.innerHTML = ""

    for (let nomeP of jogadores){
        let newTr = document.createElement("tr")

        let newTdNome = document.createElement("td")
        newTdNome.id = 'table-nome'
        let newTdTime = document.createElement("td")
        newTdTime.id = 'table-time'
        let newTdPos = document.createElement("td")
        newTdPos.id = 'table-position'
        let newTdMin = document.createElement("td")
        newTdMin.id = 'table-minutes'
        let newTdAct = document.createElement("td")
        newTdAct.id = 'table-actions'

        let butPos = document.createElement("div")
        let butInc = document.createElement("div")
        let butExc = document.createElement("div")

        butPos.innerHTML = 'Mudar posição'
        butInc.innerHTML = 'Incluir jogador'
        if (included.includes(Number(nomeP['ID']))){
            butInc.classList.add("player-selected")
        }
        butInc.setAttribute("onclick", `includePlayer(${nomeP['ID']})`)
        butExc.innerHTML = 'Excluir jogador'
        if (exclused.includes(Number(nomeP['ID']))){
            butExc.classList.add("player-selected")
        }
        butExc.setAttribute("onclick", `exclusePlayer(${nomeP['ID']})`)

        butPos.classList.add("action-button")
        butInc.classList.add("action-button")
        butExc.classList.add("action-button")

        butPos.setAttribute("onclick", 'changePosition(event)')

        newTdNome.innerHTML = nomeP['Nome']
        newTdTime.innerHTML = nomeP['Time']
        newTdPos.innerHTML = nomeP['Posição']
        newTdMin.innerHTML = nomeP['Minutos jogados']

        newTr.setAttribute("data", nomeP['ID'])
        newTr.setAttribute("data-name", nomeP['Nome'])

        newTr.append(
            newTdNome,
            newTdTime,
            newTdPos,
            newTdMin
        )

        newTdAct.append(butPos, butInc, butExc)
        newTr.appendChild(newTdAct)

        tbody.appendChild(newTr)
    }
}

async function newPosition(id, newPosition){

    alteracoes[id] = `${newPosition}`
    document.getElementById("position-change-box").remove()
    personalizar()
    await concluir()
    pesquisar()
}

function changePosition(event){
    tr = event.target.parentElement.parentElement
    let positionChangeBox = document.createElement("div")
    positionChangeBox.id = 'position-change-box'
    for (p of pos){
        var positionName = matchPos[p]
        let newSelect = document.createElement("div")
        newSelect.innerHTML = positionName
        newSelect.classList.add("position-box-change")
        newSelect.setAttribute("onclick", `newPosition(${tr.getAttribute("data")}, '${String(positionName)}')`)
        positionChangeBox.appendChild(newSelect)
    }
    document.body.appendChild(positionChangeBox)
}

function selectPosition(event){
    var box = event.target
    if (box.classList.contains("selectedPosition")){
        box.classList.remove("selectedPosition")
    } else{
        box.classList.add("selectedPosition")
    }
    
}

async function selectTemporada(event){
    var box = event.target
    competicoes = dados.competicoes
    if (box.classList.contains("selectedTemporada")){
        box.classList.remove("selectedTemporada")
    } else{
        box.classList.add("selectedTemporada")
    }
    
}

carregarCompeticoes();

function identificarColunasNumericas(dados) {
    if (!dados.length) return [];

    return Object.keys(dados[0]).filter(coluna => {
        return dados.every(jogador => {
            const valor = jogador[coluna];

            return valor !== null &&
                   valor !== undefined &&
                   valor.trim() !== '' &&
                   Number.isFinite(Number(valor));
        });
    });
}

function converterCSV(csv) {
    const linhas = csv.trim().split(/\r?\n/);
    const cabecalho = linhas[0].split(',');

    return linhas.slice(1).map(linha => {
        const valores = linha.split(',');

        return Object.fromEntries(
            cabecalho.map((coluna, i) => [coluna.trim(), valores[i]])
        );
    });
}

async function processarCSV(archives) {
    // 1. Buscar todos os arquivos simultaneamente
    const respostas = await Promise.all(
        archives.map(archive => fetch(`./FILES/${archive}`))
    );

    // 2. Converter as respostas em texto
    const csvs = await Promise.all(
        respostas.map(resposta => {
            if (!resposta.ok) {
                throw new Error(`Erro ao carregar CSV: ${resposta.status}`);
            }
            return resposta.text();
        })
    );

    // 3. Converter cada CSV em array de objetos
    const arquivos = csvs.map(csv => converterCSV(csv));

    // 4. Juntar os arquivos por Nome e ID
    const dadosBase = arquivos[0];

    const mapas = arquivos.slice(1).map(arquivo => {
        const mapa = new Map();

        arquivo.forEach(jogador => {
            mapa.set(`${jogador.Nome}_${jogador.ID}`, jogador);
        });

        return mapa;
    });

    const dados = dadosBase.map(jogador => {
        const chave = `${jogador.Nome}_${jogador.ID}`;

        let resultado = { ...jogador };

        for (const mapa of mapas) {
            const correspondente = mapa.get(chave);

            if (!correspondente) return null;

            resultado = {
                ...resultado,
                ...correspondente
            };
        }

        return resultado; // Retorna o jogador combinado
    }).filter(Boolean);

    return dados; // Retorna o array completo
}

function carregarCSV(dados,valorX, valorY, position, minutes) {
    var myDiv = document.getElementById("myDiv")
    if (myDiv){
        myDiv.remove()
    }
    myDiv = document.createElement("div")
    myDiv.id = 'myDiv'
    var container = document.querySelector(".container")
    container.appendChild(myDiv)

    dados.forEach(j => {
        if (alteracoes[j['ID']]) {
            j['Posição'] = alteracoes[j['ID']];
        }
    });

    // 5. Filtrar jogadores
    const filtrados = dados.filter(jogador => {
        const id = Number(jogador['ID'])

        return (
            position.includes(jogador['Posição']) &&
            (
                included.includes(id) ||
                (
                    !exclused.includes(id) &&
                    Number(jogador['Minutos jogados']) >= minutes
                )
            )
        )
    })

    console.log(filtrados)

    // 6. Preparar os dados do gráfico
    var metricastot = ['xBlock', 'xBallRecovery', 'xCortes', 'xInterceptions', 'xDesarmes', 'xCrosses','xCrosses certos','xLongBalls','xLongBalls certas','xKeyPasses','xDesarmes','xInterceptions','xCortes','xBallRecovery','xBlock', 'xPasses','xPasses certos','xDribles','xDribles certos','xCondutions','xDefesa']
    for (met of metricastot){
    filtrados.forEach(jogador =>{
        jogador[met] = (Number(jogador[met])/Number(jogador['Minutos jogados']))*90
    })}
    filtrados.forEach(jogador =>{
        jogador['Duelos aéreos'] = (Number(jogador['Duelos aéreos ganhos']) + Number(jogador['Duelos aéreos perdidos']))
        jogador['Duelos no chão'] = (Number(jogador['Duelos vencidos']) - Number(jogador['Duelos aéreos ganhos']) + Number(jogador['Duelos perdidos']) - Number(jogador['Duelos aéreos perdidos']))
        jogador['Duelos no chão ganhos'] = (Number(jogador['Duelos vencidos']) - Number(jogador['Duelos aéreos ganhos']))
    })
    var define = [['xDribble','xDribles', 'xDribles certos'], ['Dribble','Dribles totais', 'Dribles certos'], ['xPassing', 'xPasses', 'xPasses certos'], ['Passing', 'Passes', 'Passes certos'], ['xCrossing', 'xCrosses', 'xCrosses certos'], ['Crossing', 'Cruzamentos totais', 'Cruzamentos certos'], ['Duelos aéreos média', 'Duelos aéreos', 'Duelos aéreos ganhos'], ['Duelos no chão média', 'Duelos no chão', 'Duelos no chão ganhos']]
    for (def of define){
        filtrados.forEach(jogador =>{
        jogador[def[0]] = (0.6*Number(jogador[def[1]]) + 0.4*Number(jogador[def[2]]))
    })
    }
    filtrados.forEach(jogador =>{
        jogador['xShoot'] = (0.5*Number(jogador['xGOT']) + 0.5*Number(jogador['xG']))
    })


    metricasNormalize = ['xPassing', 'xDribble', 'xCondutions', 'xShoot']
    for (norm of metricasNormalize){
        const valores = normalizar(
        filtrados.map(j => Number(j[norm]))
        );

        filtrados.forEach((j, i) => {
            j[norm] = valores[i];
        });
    }
    filtrados.forEach(jogador =>{
        jogador['xOfensive'] = (0.35*jogador['xPassing'] + 0.2*jogador['xDribble'] + 0.15*jogador['xCondutions'] + 0.3*jogador['xShoot'])
    })

    filtrados.forEach(jogador => {
        jogador['xPassing'] =
            0.6*Number(jogador['xPasses certos']) + 0.4*Number(jogador['xPasses']);
    });
    filtrados.forEach(jogador => {
        jogador['Passing'] =
                0.6*Number(jogador['Passes certos']) + 0.4*Number(jogador['Passes totais']);
        });
    const valoresX = filtrados.map(j => Number(j[valorX]));
    const valoresY = filtrados.map(j => Number(j[valorY]));

    const x = normalizar(valoresX);
    const y = normalizar(valoresY);

    const media = normalizar(
        x.map((valor, i) => (valor + y[i]) / 2)
    );

    const trace = {
        x: x,
        y: y,
        text: filtrados.map(j => j.Nome),
        textfont: {
            family: 'Poppins'
        },
        textposition: 'top center',
        mode: 'markers+text',
        type: 'scatter',

        marker: {
            color: media,
            colorscale: 'Viridis',
            showscale: true,
            size: media.map(valor => 10 + valor)
        }
    };

    const medianaX = mediana(x);
    const medianaY = mediana(y);

    const layout = {
    width: 1000,
    height: 1000,
    title: {
            text: `Dispersão das métricas de ${valorX} e ${valorY}`,
            font: { size: 18 , weight: 800, family: 'Poppins'},
            standoff: 20
        },

    xaxis: {
        title: {
            text: `Métricas de ${valorX}`,
            font: { size: 14 , weight: 500, family: 'Poppins'},
            standoff: 20
        }
    },

    yaxis: {
        title: {
            text: `Métricas de ${valorY}`,
            font: { size: 14 , weight: 500, family: 'Poppins'},
            standoff: 20
        },
        scaleanchor: 'x',
        scaleratio: 1
    },

    shapes: [
        {
            type: 'line',
            x0: medianaX,
            x1: medianaX,
            y0: 0,
            y1: 10,
            line: {
                color: 'gray',
                width: 2,
                dash: 'dot'
            }
        },
        {
            type: 'line',
            x0: 0,
            x1: 10,
            y0: medianaY,
            y1: medianaY,
            line: {
                color: 'gray',
                width: 2,
                dash: 'dot'
            }
        }
    ]
};

    Plotly.newPlot('myDiv', [trace], layout);

}

function normalizar(valores) {
    if (!valores.length) return [];

    const min = Math.min(...valores);
    const max = Math.max(...valores);

    if (min === max) return valores.map(() => 0);

    return valores.map(x => 10 * (x - min) / (max - min));
}

function mediana(valores) {
    const ordenados = [...valores].sort((a, b) => a - b);
    const meio = Math.floor(ordenados.length / 2);

    if (ordenados.length === 0) return null;

    return ordenados.length % 2 === 0
        ? (ordenados[meio - 1] + ordenados[meio]) / 2
        : ordenados[meio];
}

// 7. Executar
