const express = require("express");
const path = require("path");
require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_FOOTBALL_KEY;
const API_HOST = "https://v3.football.api-sports.io";
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/health", (_req,res) => res.json({ok:true, apiConfigured:Boolean(API_KEY)}));
app.get("/api/fixtures", async (req,res) => {
  if (!API_KEY) return res.status(503).json({error:"Configure API_FOOTBALL_KEY no arquivo .env"});
  try {
    const date = req.query.date || new Date().toISOString().slice(0,10);
    const live = req.query.live === "all";
    const url = new URL(API_HOST + "/fixtures");
    if (live) url.searchParams.set("live","all");
    else url.searchParams.set("date",date);
    const upstream = await fetch(url, {headers:{"x-apisports-key":API_KEY}});
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({error:"Falha na API esportiva",details:data});
    res.json(data);
  } catch (e) { res.status(500).json({error:"Não foi possível consultar a API"}); }
});
app.listen(PORT,()=>console.log(`BLACK777 disponível em http://localhost:${PORT}`));
