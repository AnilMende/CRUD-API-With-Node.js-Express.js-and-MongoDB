const express = require('express');
const router = express.Router();
const http = require('http');
const Product = require('../models/products.model.js');
const {getProducts,getProduct,createProduct, updateProduct, deleteProduct} = require('../controllers/product.controllers.js');

// to Get all Products
router.get('/', getProducts);

// to Get a Single Product
router.get('/:id', getProduct);

// to create a New Product
router.post('/', createProduct);

// to update a product with an id
router.put('/:id', updateProduct);

// to delete a product with an id
router.delete('/:id', deleteProduct);

module.exports = router;