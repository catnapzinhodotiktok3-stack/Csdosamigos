const bedrock = require('bedrock-protocol');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send('Bot Bedrock AFK rodando!'));
app.listen(PORT, () => console.log(`Servidor web na porta ${PORT}`));

const CONFIG = {
  host: 'CsDosAmigos-k6LW.aternos.me',
  port: 19132,
  username: 'BotAFK_24h',
  offline: true,
  skipPing: true
};

function iniciarBot() {
  console.log(`Conectando em ${CONFIG.host}:${CONFIG.port}...`);
  const client = bedrock.createClient(CONFIG);

  let intervaloPulo;

  client.on('spawn', () => {
    console.log('SUCESSO: Bot entrou no servidor!');
    let tick = 0n;

    intervaloPulo = setInterval(() => {
      try {
        tick += 1n;
        client.queue('player_auth_input', {
          pitch: 0,
          yaw: Math.floor(Math.random() * 360),
          position: { x: 0, y: 0, z: 0 },
          move_vector: { x: 0, z: 0 },
          head_yaw: 0,
          input_data: { jumping: true },
          input_mode: 'touch',
          play_mode: 'normal',
          interaction_model: 'touch',
          tick: tick,
          delta: { x: 0, y: 0.42, z: 0 }
        });
      } catch (e) {}
    }, 5000);
  });

  client.on('disconnect', (packet) => {
    console.log('Desconectado pelo servidor:', JSON.stringify(packet));
    clearInterval(intervaloPulo);
    setTimeout(iniciarBot, 10000);
  });

  client.on('error', (err) => {
    console.log('Erro detalhado:', err);
    clearInterval(intervaloPulo);
    setTimeout(iniciarBot, 15000);
  });
}

iniciarBot();
