require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
const mongoose = require("mongoose")
require("dotenv").config();
const i18next = require("i18next")
const backend = require("i18next-fs-backend")
const middleware = require("i18next-http-middleware")

i18next
   .use(backend)
   .use(middleware.LanguageDetector)
   .init({
    fallbackLng: "en",
    backend:{
        loadPath: "locales/{{lng}}.json"
    }
   })

const app = express();
const port = process.env.port;
const api = process.env.api;

app.use(middleware.handle(i18next))

app.get(`${api}/health`, (req, res) => {
    res.send(req.t("validationFailed"))
})

mongoose
     .connect(process.env.CONNECTION_STRING)
     .then(() => console.log("Connected to MongoDB Successfully ^_^"))
     .catch((err) => console.log(err))

app.listen(port, () => {
     console.log(`Server running at http://localhost:${port}`)
})