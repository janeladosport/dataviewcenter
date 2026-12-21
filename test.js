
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

async function carregarCSV(archives, valorX, valorY, position, minutes) {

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

        return resultado;

    }).filter(Boolean);

    // 5. Filtrar jogadores
    const filtrados = dados.filter(jogador =>
        jogador['Posição'] === position &&
        Number(jogador['Minutos jogados']) >= minutes
    );

    // 6. Preparar os dados do gráfico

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

    xaxis: {
        title: valorX
    },

    yaxis: {
        title: valorY,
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
carregarCSV(
    ['xT_completo.csv', 'SÉRIE B - 2026.csv'],
    'xPassing',
    'Passing', 'MEI', 800
).catch(console.error);
