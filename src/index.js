import express from 'express';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Servidor rodando!');
});

app.post('/webhooks/ifood', (req, res) => {
  console.log('Pedido recebido do iFood:');
  console.log({
    orderId: req.body.orderId,
    customerName: req.body.customer.name,
    phone: req.body.customer.phone,
    unit: req.body.merchant.name
  });
  
  res.status(200).json({ 
    message: 'Webhook processado com sucesso!' 
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
