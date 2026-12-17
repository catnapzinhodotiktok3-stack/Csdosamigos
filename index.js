const mineflayer = require('mineflayer');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send('Bot Java AFK rodando!'));
app.listen(PORT, () => console.log(`Servidor web na porta ${PORT}`));

const CONFIG = {
  host: 'CsDosAmigos-k6LW.aternos.me',
  username: 'BotAFK_24h',
  version: '1.21.4',
  auth: 'offline'
};

function iniciarBot() {
  console.log(`Conectando em ${CONFIG.host}...`);
  const bot = mineflayer.createBot(CONFIG);

  let intervaloPulo;

  bot.on('spawn', () => {
    console.log('SUCESSO: Bot entrou no servidor!');
    intervaloPulo = setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
      bot.look(Math.random() * Math.PI * 2, 0);
    }, 4000);
  });

  bot.on('kicked', (reason) => {
    console.log('Kickado do servidor:', reason);
  });

  bot.on('end', () => {
    console.log('Desconectado. Reconectando em 10 segundos...');
    clearInterval(intervaloPulo);
    setTimeout(iniciarBot, 25000);
  });

  bot.on('error', (err) => {
    console.log('Erro:', err.message);
  });
}

iniciarBot();
