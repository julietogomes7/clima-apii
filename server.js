const express = require('express');
const app = express();
const PORT = 3000;

// Dados das cidades
const cidades = {
    'sao-paulo': { nome: 'São Paulo', clima: 'Ensolarado', vento: '10 km/h', tempo: 'Claro', temperatura: '28°C' },
    'rio-de-janeiro': { nome: 'Rio de Janeiro', clima: 'Parcialmente Nublado', vento: '15 km/h', tempo: 'Nublado', temperatura: '30°C' },
    'belo-horizonte': { nome: 'Belo Horizonte', clima: 'Chuvoso', vento: '8 km/h', tempo: 'Chuva', temperatura: '22°C' }
};

// Função para pegar data e hora atual formatada
function getDataHora() {
    const agora = new Date();
    const dia = String(agora.getDate()).padStart(2, '0');
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const ano = agora.getFullYear();
    const horas = String(agora.getHours()).padStart(2, '0');
    const minutos = String(agora.getMinutes()).padStart(2, '0');
    const segundos = String(agora.getSeconds()).padStart(2, '0');
    return `${dia}/${mes}/${ano} - ${horas}:${minutos}:${segundos}`;
}

// Página inicial com links para cada cidade
app.get('/', (req, res) => {
    let html = `
    <html>
    <head>
        <title>🌤️ Clima das Cidades</title>
        <style>
            body { font-family: Arial; background: #74ebd5; text-align:center; padding:50px; }
            h1 { color: #fff; margin-bottom:40px; }
            a { display:block; margin:20px auto; font-size:1.5em; color:#fff; text-decoration:none; background:#ff7e5f; padding:15px; width:250px; border-radius:10px; transition:0.3s;}
            a:hover { background:#feb47b; }
        </style>
    </head>
    <body>
        <h1>🌤️ Clima das Cidades</h1>
    `;

    Object.keys(cidades).forEach(key => {
        html += `<a href="/${key}">${cidades[key].nome}</a>`;
    });

    html += `</body></html>`;
    res.send(html);
});

// Rotas individuais para cada cidade
Object.keys(cidades).forEach(key => {
    app.get(`/${key}`, (req, res) => {
        const cidade = cidades[key];
        let html = `
        <html>
        <head>
            <title>${cidade.nome} - Clima</title>
            <style>
                body { font-family: Arial; background: #ACB6E5; text-align:center; padding:50px; color:#fff; }
                h1 { margin-bottom:30px; font-size:2em; }
                .info { font-size:1.5em; margin:15px 0; font-weight:bold; }
                a { color:#fff; text-decoration:none; font-size:1em; background:#ff7e5f; padding:10px 20px; border-radius:10px; transition:0.3s;}
                a:hover { background:#feb47b; }
            </style>
        </head>
        <body>
            <h1>${cidade.nome}</h1>
            <div class="info">Clima: ${cidade.clima}</div>
            <div class="info">Tempo: ${cidade.tempo}</div>
            <div class="info">Vento: ${cidade.vento}</div>
            <div class="info">🌡️ Temperatura: ${cidade.temperatura}</div>
            <div class="info">Data/Hora: ${getDataHora()}</div>
            <br>
            <a href="/">🔙 Voltar</a>
        </body>
        </html>
        `;
        res.send(html);
    });
});

// Rodar servidor
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
