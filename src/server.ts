import Express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import { typeDefs } from "./graphql/schemas/index.ts";
import { orders } from "./graphql/models/order.ts";
import { products } from "./graphql/models/product.ts";
import { makeExecutableSchema } from "@graphql-tools/schema";

import { ruruHTML } from "ruru/server";

dotenv.config();

const app = Express();

if (process.env.ENV == "development") app.use(morgan("dev"));

app.use(Express.json());
const schema = makeExecutableSchema({ typeDefs });
// const schema = buildSchema(`
//   type Query{
//     orders: [Order!]!
//     products: [Product!]!
//   }

//   type Order{
//     id:ID!
//     items: [OrderItem!]!
//     subTotal: Float!
//     createdAt: String!
//   }

//   type OrderItem{
//     product: Product!
//     quantity: Int!
//   }

//   type Product{
//     id: ID!
//     name: String!
//     category: String!
//     image: String
//     price: Float!
//     description: String!
//     reviews: [Review!]!
//   }

//   type Review{
//     rating: Float!
//     comment: String
//   }
//   `);

const root = {
  orders,
  products,
};
// const root = {
//   orders: [
//     {
//       id: 1,
//       items: [
//         {
//           product: {
//             id: 8,
//             name: "XBox One with Kinect",
//             category: "Electronics",
//             price: 399.99,
//             description: "XBox with full features",
//           },
//           quantity: 1,
//         },
//       ],
//     },
//   ],
//   products: [
//     {
//       id: 1,
//       name: "Playstation 5 PRO",
//       category: "Electronics",
//       price: 399.99,
//       description:
//         "Playstation 5 PRO with full features and 4 games of your choice",
//       reviews: [{ rating: 3.9 }],
//     },
//     {
//       id: 8,
//       name: "XBox One with Kinect",
//       category: "Electronics",
//       price: 399.99,
//       description: "XBox with full features",
//       reviews: [{ rating: 4.2 }],
//     },
//   ],
// };

app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

app.use("/graphql", createHandler({ schema, rootValue: root }));

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
