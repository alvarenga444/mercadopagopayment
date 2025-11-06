# 🧾 Payment API — Teste Técnico Node.js (NestJS + Prisma + Temporal)

API desenvolvida em **NestJS**, com **Prisma ORM**, **Temporal Workflow** e integração simulada com **Mercado Pago (sandbox)**.  
O projeto foi estruturado para refletir boas práticas de arquitetura, separação de camadas, tipagem forte com TypeScript e documentação completa via **Swagger**.

---

## 🚀 Tecnologias Utilizadas

- **Node.js / TypeScript**
- **NestJS** — Framework principal
- **Prisma ORM** — Persistência e acesso a dados
- **PostgreSQL** — Banco relacional
- **Temporal.io** — Orquestração de workflows assíncronos
- **Swagger (OpenAPI)** — Documentação automática
- **Docker / Docker Compose** — Containers para banco e Temporal
- **Mercado Pago (sandbox)** — Simulação de pagamento real

---

## 🏗️ Estrutura do Projeto

```
src/
├── main.ts
├── app.module.ts
├── swagger.setup.ts
├── infra/
│   ├── database/
│   │   └── prisma.service.ts
│   └── temporal/
│       ├── client.ts
│       ├── workflows/
│       │   └── payment.workflow.ts
│       └── workers/
│           └── payment.worker.ts
├── modules/
│   └── payments/
│       ├── payment.module.ts
│       ├── controllers/
│       │   └── payment.controller.ts
│       ├── services/
│       │   └── payment.service.ts
│       ├── repositories/
│       │   └── payment.repository.ts
│       ├── entities/
│       │   └── payment.entity.ts
│       └── dtos/
│           ├── create-payment.dto.ts
│           ├── update-payment.dto.ts
│           └── payment-notification.dto.ts
└── shared/
    └── utils/
        └── cpf-validator.ts
```

---

## ⚙️ Configuração do Ambiente

### 1. Clone o projeto
```bash
git clone https://github.com/seuusuario/payment-api.git
cd payment-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o arquivo `.env`
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/paymentdb?schema=public"
MP_ACCESS_TOKEN_SANDBOX=TEST-XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

> ⚠️ O token de sandbox deve ser obtido no seu [Painel do Mercado Pago](https://www.mercadopago.com.br/developers/panel)

---

### 4. Suba os containers (Temporal e Postgres)
```bash
docker-compose up -d
```

### 5. Rode as migrações do Prisma
```bash
npx prisma migrate dev --name init
```

### 6. Inicie o servidor
```bash
npm run start:dev
```

Servidor: `http://localhost:3000`  
Swagger: `http://localhost:3000/docs`

---

## 💡 Endpoints Principais

### Criar pagamento
`POST /payments`
```json
{
  "cpf": "12345678900",
  "description": "Compra de produto",
  "amount": 150.75,
  "paymentMethod": "credit_card"
}
```

### Buscar todos os pagamentos
`GET /payments?cpf=12345678900&paymentMethod=credit_card`

### Buscar pagamento por ID
`GET /payments/:id`

### Atualizar status
`PUT /payments/:id`
```json
{ "status": "PAID" }
```

### Receber notificação (webhook)
`POST /payments/notification`
```json
{
  "id": "7dfb1b73-bb6b-4a39-b4cd-7d52ccf89123",
  "status": "PAID"
}
```

---

## 🧪 Testando Webhook com ngrok (modo local)

1. Instale o [ngrok](https://ngrok.com/)
2. Rode o servidor (`npm run start:dev`)
3. Exponha a porta:
   ```bash
   ngrok http 3000
   ```
4. Cadastre o webhook no painel do Mercado Pago:
   ```
   https://<seu_subdominio>.ngrok.io/payments/notification
   ```
5. Simule um pagamento sandbox e observe os logs:
   ```
   🔔 Notificação recebida do Mercado Pago
   ✅ Pagamento atualizado para PAID
   ```

---

## 🧩 Fluxo Temporal

1. `PaymentService.createPayment()` dispara o `paymentWorkflow`
2. O `paymentWorkflow` executa o `payment.worker.ts`
3. Após sucesso, o status é atualizado para `PAID`

---

## 📘 Swagger Documentation

Acesse: [http://localhost:3000/docs](http://localhost:3000/docs)

Inclui:
- Exemplos de payloads
- Enum de status (`PENDING`, `PROCESSING`, `PAID`, `FAILED`)
- Filtros de busca (`cpf`, `paymentMethod`)

---

## 👨‍💻 Autor

**Francisco Carlos de Alvarenga**  
Desenvolvedor Backend | Node.js | TypeScript | Arquitetura Limpa | Temporal Workflows  
📧 [seuemail@exemplo.com]  
🌐 [LinkedIn](https://www.linkedin.com/in/francisco-carlos-de-alvarenga-0404)

---

## 🏁 Licença

Este projeto é de uso técnico e educacional.  
Todos os direitos reservados © 2025 — **Francisco Carlos de Alvarenga**
