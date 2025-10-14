# WAHA - Self-host WhatsApp HTTP API

Este repositório prepara o deploy do WAHA (WhatsApp HTTP API) via Docker.  
*ATENÇÃO:* Use apenas para testes e com número dedicado. Uso em produção pode violar termos do WhatsApp.

## O que tem aqui
- docker-compose.yml para subir o container WAHA
- .env.example com variáveis
- sample-webhook-server (exemplo em Node.js) para receber eventos

## Próximos passos
1. Conectar este repositório ao Railway ou Render e fazer deploy do docker-compose.  
2. Configurar variáveis de ambiente com base em .env.example.  
3. Escanear o QR que o container gerar (ou acessar logs) para conectar o WhatsApp.

## Deploy na Nuvem

### Railway
1. Acesse [Railway.app](https://railway.app)
2. Conecte sua conta GitHub
3. Selecione este repositório
4. Configure as variáveis de ambiente
5. Deploy automático será iniciado

### Render
1. Acesse [Render.com](https://render.com)
2. Conecte sua conta GitHub
3. Crie novo Web Service
4. Selecione este repositório
5. Configure as variáveis de ambiente
6. Deploy será iniciado

## Variáveis de Ambiente Necessárias
- `WHATSAPP_HOOK_URL`: URL do seu webhook para receber eventos
- `WHATSAPP_HOOK_EVENTS`: Eventos a serem enviados (ex: message,message.ack)
- `WAHA_SESSION_NAME`: Nome da sessão do WhatsApp

## Uso
Após o deploy, acesse a URL fornecida pelo serviço de nuvem para ver a interface do WAHA e escanear o QR code do WhatsApp.
