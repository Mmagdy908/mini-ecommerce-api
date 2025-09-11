import Express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import { buildSchema } from "graphql";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import http from "http";
import cors from "cors";

import { createHandler } from "graphql-http/lib/use/express";
import { typeDefs } from "./graphql/schemas/index.ts";
import { resolvers } from "./graphql/resolvers/index.ts";
import { makeExecutableSchema } from "@graphql-tools/schema";

import { ruruHTML } from "ruru/server";

dotenv.config();

const app = Express();

if (process.env.ENV == "development") app.use(morgan("dev"));

app.use(Express.json());

app.use(cors<cors.CorsRequest>()),
  // const schema = makeExecutableSchema({ typeDefs, resolvers });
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

  // const root = {
  //   orders,
  //   products,
  // };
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

  // app.use(
  //   "/graphql",
  //   createHandler({
  //     schema,
  //     //  rootValue: root
  //   })
  // );

  app.get("/", (_req, res) => {
    res.type("html");
    res.end(ruruHTML({ endpoint: "/graphql" }));
  });

async function startServer() {
  const httpServer = http.createServer(app);

  interface MyContext {
    token?: string;
  }

  const server = new ApolloServer<MyContext>({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  app.use(
    expressMiddleware(server, {
      context: async ({ req }) => ({ token: req.headers.token }),
    })
  );

  const port = process.env.PORT || 3000;

  httpServer.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

startServer().catch((err) => {
  console.log("Error running the server", err);
});
