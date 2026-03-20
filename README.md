# McDonald's Order Controller (CLI)

## Overview

This is a simple CLI-based prototype to simulate an order system for automated cooking bots.

The system handles:
- Normal and VIP orders
- Multiple bots processing orders
- Dynamic adding/removing of bots

All data is kept in memory.

---

## How It Works

Orders are split into two queues:
- VIP orders
- Normal orders

VIP orders are always processed first. Within the same type, orders follow FIFO.

Bots continuously check for pending orders:
- If an order exists, the bot will process it (10 seconds)
- If no orders are available, the bot stays idle and retries

---

## Bot Behavior

- Each bot handles only one order at a time
- After finishing, it automatically picks the next order
- If a bot is removed while processing:
  - The current order is returned to the queue
  - Another bot can pick it up later

---

## Setup

```bash
cd cmg-mcd-order-cli
node index.js