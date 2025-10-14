# WAHA Webhook Server - Exemplo

Este é um servidor de exemplo em Node.js para receber webhooks do WAHA (WhatsApp HTTP API).

## Como usar

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor:
```bash
npm start
```

3. Configure a URL do webhook no WAHA:
```
http://seu-dominio.com:3001/webhook
```

## Endpoints

- `GET /` - Informações do servidor
- `GET /health` - Health check
- `POST /webhook` - Recebe eventos do WAHA

## Eventos suportados

- `message` - Nova mensagem recebida
- `message.ack` - Confirmação de entrega/leitura
- `session.status` - Mudança de status da sessão

## Deploy

Para usar em produção, configure as variáveis de ambiente:
- `PORT` - Porta do servidor (padrão: 3001)

Exemplo de deploy no Railway/Render:
1. Conecte este repositório
2. Configure a porta como 3001
3. Use a URL gerada como `WHATSAPP_HOOK_URL` no WAHA
