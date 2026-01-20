export async function sendMessage(order) {
  console.log(`
  [SIMULAÇÃO DE ENVIO WHATSAPP]
  Para: ${order.phone}
  Mensagem: Recebemos seu pedido da ${order.unit}
  `);
}
