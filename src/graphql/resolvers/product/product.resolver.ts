import {
  getAllProducts,
  getProductById,
  getProductsByPrice,
  addProduct,
  addProductReview,
} from "../../models/product.model.ts";
import { GraphQLTypeResolver } from "graphql";
import { TObj, TArg } from "../../../types/graphql.types.ts";

export default {
  Query: {
    products: () => {
      return getAllProducts();
    },
    product: (_: TObj, args: TArg) => {
      return getProductById(args.id);
    },
    productsByPrice: (_: TObj, args: TArg) => {
      return getProductsByPrice(args.min, args.max);
    },
  },

  Mutation: {
    addProduct: (_: TObj, args: TArg) => {
      return addProduct(
        args.id,
        args.name,
        args.category,
        args.price,
        args.description
      );
    },

    addProductReview: (_: TObj, args: TArg) => {
      return addProductReview(args.productId, args.rating, args.comment);
    },
  },
};
