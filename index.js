const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.send("Laundry API is running...");
});

let orders = [];

const priceList = {
  Shirt: 10,
  Pants: 15,
  Saree: 20,
};

function generateOrderId() {
  return "ORD" + Date.now();
}

app.post('/create-order', authMiddleware, (req, res) => {
  try {
    const { customerName, phone, items } = req.body;

    if (!customerName || !phone || !items || items.length === 0) {
      return res.status(400).json({ error: "Invalid order data" });
    }

    let totalCost = 0;

    const processedItems = items.map(item => {
      const price = priceList[item.garment];

      if (!price) {
        if (!item.price){
          throw new Error(`Invalid garment type: ${item.garment}`);
      }
      price = item.price;
    }

      const itemTotal = price * item.qty;
      totalCost += itemTotal;

      return {
        garment: item.garment,
        qty: item.qty,
        price: price,
        itemTotal: itemTotal,
      };
    });

    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + 2);

    const newOrder = {   
      orderId: generateOrderId(),
      customerName,
      phone,
      items: processedItems,
      totalCost,
      status: "RECEIVED",
      createdAt: new Date(),
      estimatedDelivery
    };

    orders.push(newOrder); 

    res.json(newOrder);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


const statusFlow = {
  RECEIVED: "PROCESSING",
  PROCESSING: "READY",
  READY: "DELIVERED"
};

app.put('/update-status/:orderId',authMiddleware, (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = orders.find(o => o.orderId === orderId);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    const nextValidStatus = statusFlow[order.status];

    if (status !== nextValidStatus) {
      return res.status(400).json({
        error: `Invalid status update. Next allowed: ${nextValidStatus}`
      });
    }

    order.status = status;

    res.json({
      message: "Status updated successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/orders',authMiddleware, (req, res) => {
  try {
    let { status, search, garment } = req.query;

    let filteredOrders = orders;

    if (status) {
      filteredOrders = filteredOrders.filter(
        o => o.status === status.toUpperCase()
      );
    }

    if (search) {
      filteredOrders = filteredOrders.filter(o =>
        o.customerName.toLowerCase().includes(search.toLowerCase()) ||
        o.phone.includes(search)
      );
    }

    if (garment) {
  filteredOrders = filteredOrders.filter(o =>
    o.items.some(item => item.garment === garment)
  );
}

    res.json(filteredOrders);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/dashboard', (req, res) => {
  try {
    const totalOrders = orders.length;

    const totalRevenue = orders.reduce(
      (sum, o) => sum + o.totalCost,
      0
    );

    const statusCount = {
      RECEIVED: 0,
      PROCESSING: 0,
      READY: 0,
      DELIVERED: 0
    };

    orders.forEach(o => {
      statusCount[o.status]++;
    });

    res.json({
      totalOrders,
      totalRevenue,
      ordersByStatus: statusCount
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const API_KEY = "12345";

function authMiddleware(req, res, next) {
  const key = req.headers['x-api-key'];

  if (key !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  next();
}
