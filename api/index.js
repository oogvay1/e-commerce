import express from "express";
import cors from "cors";
import categoryRoute from "./routes/products.route.js";

const app = express();

app.use(cors());

app.use('/api', categoryRoute);

app.listen(3_000, () => {

    console.log('Server is running on port 3000');
});