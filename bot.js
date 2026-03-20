class Bot {
  constructor(id, controller) {
    this.id = id;
    this.controller = controller;
    this.currentOrder = null;
    this.timer = null;
    this.active = true;

    this.process();
  }

  process() {
    if (!this.active) return;

    const order = this.controller.getNextOrder();

    if (!order) {
      // idle → retry later
      setTimeout(() => this.process(), 1000);
      return;
    }

    this.currentOrder = order;
    console.log(`Bot ${this.id} is doing Order ${order.id}`);

    this.timer = setTimeout(() => {
      this.controller.completeOrder(order);
      console.log(`Order ${order.id} is completed by Bot ${this.id}`);

      this.currentOrder = null;
      this.process();
    }, 10000);
  }

  stop() {
    this.active = false;

    if (this.timer) {
      clearTimeout(this.timer);

      if (this.currentOrder) {
        console.log(`Bot ${this.id} stopped. Returning Order ${this.currentOrder.id}`);
        this.controller.returnOrder(this.currentOrder);
      }
    }
  }
}

module.exports = Bot;