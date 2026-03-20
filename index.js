const readline = require('readline');
const OrderController = require('./orderController');

const controller = new OrderController();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log(`
Commands:
1 → New Normal Order
2 → New VIP Order
3 → + Bot
4 → - Bot
5 → Status
0 → Exit
`);

rl.on('line', (input) => {
  switch (input.trim()) {
    case '1':
      controller.createOrder('NORMAL');
      break;
    case '2':
      controller.createOrder('VIP');
      break;
    case '3':
      controller.addBot();
      break;
    case '4':
      controller.removeBot();
      break;
    case '5':
      controller.status();
      break;
    case '0':
      process.exit(0);
    default:
      console.log('Invalid command');
  }
});