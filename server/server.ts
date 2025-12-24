import express from "express";
import * as fs from "fs";
import * as path from 'path';
import parse from "csv-parse";
const app = express();
const PORT = 8000;

app.get('/', (req, res) => res.send('LMR Interview Server'));

app.get('/trades',
    (req, res) => {
        const filter: string = req.query.ticker as string ?? "";
        const csv = fs.readFileSync("data/trades.csv");

        // simulate random delay
        setTimeout(() => {
            parse(csv, {
                columns: true,
                cast: true
            }, (error, recs, info) => {
                res.json(
                    (recs as { ticker: string }[])
                        .filter(t => filter === "" || t.ticker.toLowerCase().includes(filter.toLowerCase()))
                );
            });
        }, Math.random() * 2000);

    });

app.get('/portfolios',
    (req, res) => {
        const csv = fs.readFileSync("data/portfolios.csv");
        parse(csv, { columns: [{ name: "portfolioId" }, { name: "portfolioName" }], cast: true }, (error, recs, info) => {
            res.json(recs);
        });
    });

app.listen(PORT, () => {
    console.log(`⚡️[server]: Server is running at http://localhost:${PORT}`);
});
