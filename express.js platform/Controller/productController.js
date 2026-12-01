const Product = require('../models/product.js');



// create product method
exports.createProduct = async (req, res) => {
    try {
        const { name, desc, price } = req.body;
        const newProduct = new Product({
    name,
    desc,
    price
});

       

 
        

        await newProduct.save();

        res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Error saving product",
            error: error.message
        });
    }
};

// get product method


exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
};

// Update product method
exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Delete product method
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};