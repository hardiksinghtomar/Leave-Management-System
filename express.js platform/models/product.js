const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {type: String, required: [true, 'Name is required'], trim: true},
    desc: {type : String, default: 'Best Product', trim : true},
    price: {type: Number, min: [0, 'Price cannot be negative']},
    createdAt: {type: Date, default: Date.now} // Auto timestamp 
});

module.exports = mongoose.model('Product', productSchema);
