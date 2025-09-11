import { orders } from "../../models/order.model.ts";

export default {
  Query: {
    orders: () => {
      return orders;
    },
  },
};
