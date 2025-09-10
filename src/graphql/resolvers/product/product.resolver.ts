import { products } from "../../models/product";

export default {
  Query: {
    products: () => {
      return products;
    },
  },
};
