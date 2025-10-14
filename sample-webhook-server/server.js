const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware para parsing do body
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Endpoint principal
app.get('/', (req, res) => {
  res.json({
    message: 'WAHA Webhook Server está funcionando!',
    timestamp: new Date().toISOString(),
    endpoints: {
      webhook: '/webhook',
      health: '/health'
    }
  });
});

// Endpoint de health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Endpoint para receber webhooks do WAHA
app.post('/webhook', (req, res) => {
  console.log('=== WEBHOOK RECEBIDO ===');
  console.log('Headers:', req.headers);
  console.log('Body:', JSON.stringify(req.body, null, 2));
  console.log('Timestamp:', new Date().toISOString());
  console.log('========================');

  // Processar diferentes tipos de eventos
  const event = req.body;
  
  if (event.event) {
    switch (event.event) {
      case 'message':
        console.log('📨 Nova mensagem recebida:', {
          from: event.from,
          to: event.to,
          body: event.body,
          type: event.type
        });
        break;
        
      case 'message.ack':
        console.log('✅ Confirmação de mensagem:', {
          messageId: event.messageId,
          status: event.status
        });
        break;
        
      case 'session.status':
        console.log('📱 Status da sessão:', {
          session: event.session,
          status: event.status
        });
        break;
        
      default:
        console.log('🔔 Evento desconhecido:', event.event);
    }
  }

  // Responder com sucesso
  res.status(200).json({
    success: true,
    message: 'Webhook processado com sucesso',
    timestamp: new Date().toISOString()
  });
});

// Middleware para capturar erros
app.use((err, req, res, next) => {
  console.error('Erro no servidor:', err);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor webhook rodando na porta ${PORT}`);
  console.log(`📡 Endpoint webhook: http://localhost:${PORT}/webhook`);
  console.log(`❤️  Health check: http://localhost:${PORT}/health`);
  console.log('Aguardando eventos do WAHA...');
});
