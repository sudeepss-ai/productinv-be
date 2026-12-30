const Product = require('../Models/Product');


exports.addProduct = async (req, res) => {
    try {
        const newProduct = new Product({
            name: req.body.name,
            price: req.body.price,
            category: req.body.category,
            stock:req.body.stock,
            addedDate:req.body.addedDate
        });

        await newProduct.save();

        res.status(201).json(newProduct);
    } catch (error) {
        console.error('Failed to add product:', error);
        const isInputError = error.name === 'ValidationError' || error.name === 'CastError';
        res.status(isInputError ? 400 : 500).json({
            message: isInputError
                ? error.message
                : 'Unable to add product. Check the backend logs.'
        });
    }
};


exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json(error);
    }
};


exports.updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json("Product not found");
        }

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json(error);
    }
};


exports.deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!deletedProduct) {
            return res.status(404).json("Product not found");
        }

        res.status(200).json("Product deleted successfully");
    } catch (error) {
        res.status(500).json(error);
    }
};