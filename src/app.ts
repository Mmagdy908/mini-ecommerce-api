import Express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

import { ruruHTML } from "ruru/server";
dotenv.config();

const app = Express();

if (process.env.ENV == "development") app.use(morgan("dev"));

app.use(Express.json());

app.use(cors<cors.CorsRequest>());

app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/api/v1/graphql" }));
});

export default app;
