import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { query } from "./db/pool.js";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", async (_req, res) => {
  const { rows } = await query("SELECT postgis_version() AS postgis");
  res.json({ status: "ok", postgis: rows[0].postgis });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`ResQSync API on :${port}`));