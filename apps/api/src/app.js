import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import cookieParser from "cookie-parser";

import env from "./config/env.js";

import logger from "./common/middleware/logger.js";
import apiLimiter from "./common/middleware/rateLimiter.js";

import routes from "./routes/index.js";

import notFound from "./common/errors/notFound.js";
import errorHandler from "./common/errors/errorHandler.js";

const app = express();

/* ----------------------------- Security ----------------------------- */

app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

/* ----------------------------- Parsers ------------------------------ */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compression());

/* ----------------------------- Logger ------------------------------- */

app.use(logger);

/* -------------------------- Rate Limiter ---------------------------- */

app.use("/api", apiLimiter);

/* ------------------------------ Routes ------------------------------ */

app.use("/api/v1", routes);

/* --------------------------- 404 Handler ---------------------------- */

app.use(notFound);

/* ------------------------ Global Error Handler ---------------------- */

app.use(errorHandler);

export default app;