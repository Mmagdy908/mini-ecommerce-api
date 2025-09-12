import { pubsub } from "../pubsub.ts";

import { getProductById } from "./product.model.ts";
const orders = [
  {
    id: 1,
    items: [
      {
        product: {
          id: 8,
          name: "XBox One with Kinect",
          category: "Electronics",
          price: 399.99,
          description: "XBox with full features",
        },
        quantity: 1,
      },
    ],
    subTotal: 399.99,
  },
];

export const getAllOrders = () => {
  return orders;
};

export const addOrder = (id: string, items: any[], subTotal: number) => {
  const itemsWithProducts = items.map((item) => ({
    ...item,
    product: getProductById(item.productId),
  }));

  const newOrder = {
    id: parseInt(id),
    items: itemsWithProducts,
    subTotal: itemsWithProducts.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    ),
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);

  pubsub.publish("ORDER_ADDED", {
    orderAdded: newOrder,
  });

  return newOrder;
};
