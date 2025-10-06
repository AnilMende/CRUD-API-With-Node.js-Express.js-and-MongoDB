const express = require('express');
const http = require('http');
const mongoose = require('mongoose');

const Product = require('./models/products.model.js');
const productRoute = require('./routes/product.route.js')
const app = express()
const PORT = 8000


// middleware
app.use(express.json());


app.get('/', (req, res) => {
    res.send("Hello from NODE API Server");
});


// routes
app.use('/api/products', productRoute);


mongoose.connect("mongodb+srv://anilmende2002_db_user:I6jltCEMTJpMhuMd@backenddb.tfmowwm.mongodb.net/NodeAPI?retryWrites=true&w=majority&appName=BackendDB")
    .then(() => {
        console.log("Connected to Database");
        app.listen(PORT, () => {
            console.log("Server started at PORT: 8000");
        });
    })
    .catch((err) => {
        console.log("Connection Failed", err);
    })



// // route 1
// app.route('/api/products')
//     // to retrieve the existing items from the database
//     .get(async (req, res) => {
//         try {
//             const products = await Product.find({});
//             res.status(200).json(products);

//         } catch (error) {
//             res.status(500).json({ message: error.message });
//         }
//     })
//     // To add new items or elements to the database
//     .post(async (req, res) => {
//         try {
//             const product = await Product.create(req.body)
//             res.status(200).json(product);

//         } catch (error) {
//             res.status(500).json({ message: error.message });
//         }

//     })


// route 2
// To get a particular product by using the id
// app.get("/api/products/:id", async (req, res) => {

//     try {
//         const { id } = req.params;
//         const product = await Product.findById(id);
//         res.status(200).json(product);

//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// })


// route 3
// app.route('/api/product/:id')
//     // To Update a Product
//     .put(async (req, res) => {

//         try {
//             const { id } = req.params;
//             const product = await Product.findByIdAndUpdate(id, req.body);

//             if (!product) {
//                 return res.status(404).json({ message: "Product Not FOund" });
//             }
//             // this helps in updating the product directly and the overall info will be displayed
//             const updatedProduct = await Product.findById(id);
//             res.status(200).json(updatedProduct);

//         } catch (error) {
//             res.status(500).json({ message: error.message });
//         }
//     })
//     // To delete a particular product by using the id
//     .delete(async (req, res) => {
//         try{
//             const {id} = req.params;

//             const product = await Product.findByIdAndDelete(id);
//             if(!product){
//                 return res.status(404).json({message : "Product Not Found"});
//             }

//             res.status(200).json({message : "Product Deleted Successfully"});
//         }catch(error){
//             res.status(500).json({message : error.message});
//         }
//     })


// I6jltCEMTJpMhuMd
// anilmende2002_db_user

