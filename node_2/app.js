const express = require("express");
const router = require("./features/Products/Productes.route");

const app = express();
const port = 3000;

app.use(express.json());
app.use(`/products`, router);

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
