const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 6200;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const lerDados = (arquivo) => {
    const caminho = path.join(__dirname, 'data', arquivo);
    return JSON.parse(fs.readFileSync(caminho, 'utf-8'));
};

const estiloPadrao = `
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7f6; color: #333; margin: 0; padding: 20px; text-align: center; }
        h1 { color: #2c3e50; margin-bottom: 30px; }
        .container { display: flex; flex-direction: column; align-items: center; gap: 15px; }
        .card { background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); padding: 30px; width: 80%; max-width: 500px; border-top: 5px solid #e74c3c; }
        .btn { display: inline-block; padding: 12px 25px; background-color: #2c3e50; color: white; text-decoration: none; border-radius: 8px; margin: 10px; transition: 0.3s; font-weight: bold; }
        .btn:hover { background-color: #e74c3c; transform: translateY(-3px); }
    </style>
`;

app.get('/', (req, res) => {
    res.send(`
        ${estiloPadrao}
        <h1>🚗 Sistema de Veículos</h1>
        <div class="container">
            <div class="card">
                <p>Bem-vindo! Escolha uma das opções abaixo para navegar no catálogo:</p>
                <a href="/quemsou" class="btn">👩‍💻 Quem Sou</a>
                <a href="/ofertas" class="btn">🏷️ Ofertas Imperdíveis</a>
                <a href="/novos" class="btn">✨ Novos 0km</a>
                <a href="/seminovos" class="btn">🔄 Seminovos</a>
            </div>
        </div>
    `);
});

app.get('/quemsou', (req, res) => {
    res.send(`
        ${estiloPadrao}
        <h1>Quem Sou</h1>
        <div class="container">
            <div class="card">
                <h3 style="color: #c0392b; margin-top: 0;">Aluna: Vitoria Torres Alves</h3>
                <p><strong>Curso:</strong> Desenvolvimento de Software e Multiplataforma</p>
                <hr style="border: 1px solid #eee; margin: 20px 0;">
                <h4 style="color: #2c3e50;">Escopo do Projeto</h4>
                <p>Desenvolvimento de um sistema web em Node.js focado na leitura de dicionários JSON para renderização de catálogos de carros.</p>
                <br>
                <a href="/" class="btn">Voltar ao Menu Principal</a>
            </div>
        </div>
    `);
});

app.get('/ofertas', (req, res) => {
    res.render('ofertas', { carros: lerDados('ofertas.json') });
});

app.get('/novos', (req, res) => {
    res.render('novos', { carros: lerDados('novos.json') });
});

app.get('/seminovos', (req, res) => {
    res.render('seminovos', { carros: lerDados('seminovos.json') });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT} - Acesse: http://localhost:${PORT}`);
});