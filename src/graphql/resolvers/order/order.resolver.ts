import { getAllOrders, addOrder } from "../../models/order.model.ts";
import { TObj, TArg } from "../../../types/graphql.types.ts";
import { pubsub } from "../../pubsub.ts";

export default {
  Query: {
    orders: () => {
      return getAllOrders();
    },
  },

  Mutation: {
    addOrder: (_: TObj, args: TArg) => {
      return addOrder(args.id, args.items, args.subTotal);
    },
  },

  Subscription: {
    orderAdded: {
      subscribe: () => pubsub.asyncIterableIterator(["ORDER_ADDED"]),
    },
  },
};
