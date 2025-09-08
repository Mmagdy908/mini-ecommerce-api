import Express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

import { ruruHTML } from "ruru/server";

dotenv.config();

const app = Express();

if (process.env.ENV == "development") app.use(morgan("dev"));

app.use(Express.json());

const schema = buildSchema(`
  type Query{
    orders: [Order!]!
  }

  type Order{
    id:ID!
    items: [OrderItem!]!
    subTotal: Float!
    createdAt: String!
  }

  type OrderItem{
    product: Product!
    quantity: Int!
  }

  type Product{
    id: ID!
    name: String!
    category: String!
    image: String
    price: Float!
    description: String!
  }

  `);

const root = {
  orders: [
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
    },
  ],
};

app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

app.use("/graphql", createHandler({ schema, rootValue: root }));

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
