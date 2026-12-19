const fs = require("fs");
const products = JSON.parse(
  fs.readFileSync("./products.json", "utf-8"),
).products;

// getAllProducts
const getAllProducts = (req, res) => {
  return res.status(200).json(products);
};

// getProductById
const getProductById = (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }
  return res.status(200).json(product);
};

// createProduct;
const createProduct = (req, res) => {
  const { id: ignoredId, ...productData } = { ...req.body };
  const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;
  const product = { id: newId, ...productData };
  products.push(product);
  fs.writeFileSync("./products.json", JSON.stringify({ products }, null, 2));
  return res.status(201).json(product);
};

// updateProduct
const updateProduct = (req, res) => {
  const productIndex = products.findIndex(
    (p) => p.id === Number(req.params.id),
  );
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }
  products[productIndex] = {
    ...products[productIndex],
    ...req.body,
    id: products[productIndex].id,
  };
  fs.writeFileSync("./products.json", JSON.stringify({ products }, null, 2));
  return res.json({
    success: true,
    message: "updates",
    data: products[productIndex],
  });
};

// deleteProduct
const deleteProduct = (req, res) => {
  const productIndex = products.findIndex(
    (p) => p.id === Number(req.params.id),
  );
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }
  products.splice(productIndex, 1);
  fs.writeFileSync("./products.json", JSON.stringify({ products }, null, 2));

  return res.status(204).send();
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
