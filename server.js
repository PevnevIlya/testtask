const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const BITRIX_WEBHOOK = "https://yourdomain.bitrix24.ru/rest/1/WEBHOOK_KEY/";

async function getCompanies(limit = 10000) {
    const step = 100; 
    let start = 0;
    let all = [];

    while (start < limit) {
        const url = `${BITRIX_WEBHOOK}crm.company.list?start=${start}`;

        const response = await axios.post(url, {
            order: { ID: "ASC" },
            select: ["ID", "TITLE", "PHONE", "EMAIL"]
        });

        const items = response.data.result;

        if (!items || items.length === 0) break;

        all = all.concat(items);

        start += step;
    }

    return all.slice(0, limit);
}

app.get("/api/companies", async (req, res) => {
    try {
        const companies = await getCompanies(10000);
        res.json({ count: companies.length, companies });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Ошибка при получении компаний" });
    }
});

app.post("/webhook", async (req, res) => {
    console.log("Webhook received:", req.body);
    res.sendStatus(200);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server started on port", PORT);
});
