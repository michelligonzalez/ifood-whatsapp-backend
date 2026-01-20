export async function handleIfoodOrder(req, res) {
  const payload = req.body;

  const order = {
    orderId: payload.orderId,
    customerName: payload.customer?.name,
    phone: payload.customer?.phone,
    unit: payload.merchant?.name
  };

  console.log('Pedido recebido do iFood:');
  console.log(order);

  res.sendStatus(200);
}
