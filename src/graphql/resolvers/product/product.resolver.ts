import {
  getAllProducts,
  getProductById,
  getProductsByPrice,
} from "../../models/product";
import { GraphQLResolveInfo } from "graphql";
export default {
  Query: {
    products: () => {
      return getAllProducts();
    },
    product: (_: any, args: Record<string, any>) => {
      return getProductById(args.id);
    },
    productsByPrice: (_: any, args: Record<string, any>) => {
      return getProductsByPrice(args.min, args.max);
    },
  },
};
