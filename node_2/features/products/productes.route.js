const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("./Products.controller");
const router = require("express").Router();

router.get(`/`, getAllProducts);
router.get(`/:id`, getProductById);
router.post(`/`, createProduct);
router.patch(`/:id`, updateProduct);
router.delete(`/:id`, deleteProduct);

module.exports = router;
