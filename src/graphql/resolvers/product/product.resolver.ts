import {
  getAllProducts,
  getProductById,
  getProductsByPrice,
  addProduct,
  addProductReview,
} from "../../models/product.model.ts";
import { GraphQLTypeResolver } from "graphql";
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

  Mutation: {
    addProduct: (_: any, args: Record<string, any>) => {
      return addProduct(
        args.id,
        args.name,
        args.category,
        args.price,
        args.description
      );
    },

    addProductReview: (_: any, args: Record<string, any>) => {
      return addProductReview(args.productId, args.rating, args.comment);
    },
  },
};
