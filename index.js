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

  let intervaloAcao;

  bot.on('spawn', () => {
    console.log('SUCESSO: Bot entrou no servidor!');
    
    // Faz ações variadas para parecer um jogador real
    intervaloAcao = setInterval(() => {
      const acao = Math.floor(Math.random() * 4);
      
      if (acao === 0) {
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 500);
      } else if (acao === 1) {
        bot.setControlState('forward', true);
        setTimeout(() => bot.setControlState('forward', false), 800);
      } else if (acao === 2) {
        bot.setControlState('back', true);
        setTimeout(() => bot.setControlState('back', false), 800);
      } else {
        bot.swingArm(); // Bate com a mão no ar
      }
      
      bot.look(Math.random() * Math.PI * 2, (Math.random() - 0.5) * Math.PI);
    }, 6000); // Age a cada 6 segundos
  });

  bot.on('kicked', (reason) => {
    console.log('Kickado do servidor:', reason);
  });

  bot.on('end', () => {
    console.log('Desconectado. Reconectando em 25 segundos...');
    clearInterval(intervaloAcao);
    setTimeout(iniciarBot, 25000);
  });

  bot.on('error', (err) => {
    console.log('Erro:', err.message);
  });
}

iniciarBot();
