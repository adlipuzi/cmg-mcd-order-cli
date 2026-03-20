const OrderQueue = require('./queue');
const Bot = require('./bot');

class OrderController {
  constructor() {
    this.queue = new OrderQueue();
    this.completed = [];
    this.bots = [];
    this.orderId = 1;
  }

  createOrder(type) {
    const order = {
      id: this.orderId++,
      type
    };

    this.queue.addOrder(order);
    console.log(`${type} Order ${order.id} added`);
  }

  getNextOrder() {
    return this.queue.getNextOrder();
  }

  completeOrder(order) {
    this.completed.push(order);
  }

  returnOrder(order) {
    this.queue.returnOrder(order);
  }

  addBot() {
    const bot = new Bot(this.bots.length + 1, this);
    this.bots.push(bot);
    console.log(`Bot ${bot.id} is added`);
  }

  removeBot() {
    const bot = this.bots.pop();

    if (!bot) {
      console.log('No bots to remove');
      return;
    }

    bot.stop();
    console.log(`Bot ${bot.id} removed`);
  }

  status() {
    console.log('\n===== STATUS =====');

    console.log('\nPENDING ORDER:');
    this.queue.getAll().forEach(o =>
      console.log(`Order ${o.id} (${o.type})`)
    );

    console.log('\nCOMPLETED ORDER:');
    this.completed.forEach(o =>
      console.log(`Order ${o.id} (${o.type})`)
    );

    console.log('\nRunning Bots:', this.bots.length);
    console.log('==================\n');
  }
}

module.exports = OrderController;