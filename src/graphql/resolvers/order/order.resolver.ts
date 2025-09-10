import { orders } from "../../models/order";

export default {
  Query: {
    orders: () => {
      return orders;
    },
  },
};
