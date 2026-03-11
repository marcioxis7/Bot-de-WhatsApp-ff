const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

// Gera o QR Code no terminal do Railway
client.on('qr', (qr) => {
    qrcode.generate(qr, {small: true});
});

client.on('ready', () => {
    console.log('Bot conectado com sucesso!');
});

// A lógica dos comandos
client.on('message', async msg => {
    const chat = await msg.getChat();

    // Comando /ban (Responda a uma mensagem da pessoa que quer banir)
    if (msg.body === '/ban') {
        const quotedMsg = await msg.getQuotedMessage();
        if (quotedMsg) {
            const participant = await chat.getContactById(quotedMsg.author);
            await chat.removeParticipants([participant.id._serialized]);
            msg.reply('Usuário banido do torneio!');
        } else {
            msg.reply('Marque a mensagem da pessoa que deseja banir.');
        }
    }
    
    // Comando /sala
    if (msg.body === '/sala') {
        msg.reply('Sala 4x4 criada! Digite seu nome para garantir a vaga.');
    }
    
    // Comando /f (Fechar grupo - Apenas Admins podem enviar)
    if (msg.body === '/f') {
        await chat.setMessagesAdminsOnly(true);
        msg.reply('Grupo fechado para novos membros.');
    }
    
    // Comando /a (Abrir grupo)
    if (msg.body === '/a') {
        await chat.setMessagesAdminsOnly(false);
        msg.reply('Grupo aberto.');
    }
});

client.initialize();
