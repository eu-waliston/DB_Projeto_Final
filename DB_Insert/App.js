const express = require("express");
require("dotenv").config()
const DB = require("./config/DB");
const rootRouter = require("./routes/root.router");

const app = express();

//middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//db connection
DB.sync(() => {
    console.log(`Banco de dados conectado: ${process.env.DB_NAME}`);
})
//router
app.use("/", rootRouter);


//server start
app.listen(process.env.PORT, () => {
    console.log(`Server Running on PORT ${process.env.PORT}`);
})