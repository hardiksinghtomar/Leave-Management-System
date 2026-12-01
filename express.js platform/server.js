// sir is line main hum exxpress ko import kar rahe hai 
// const express = require ('express');

// // sir yahan express( ) function ko call karke ek express application ko create kar rahe hai 
// const app = express( );


// // sir ,app .get () GET request ko handlle karta hai . / home route  hai ,req request ko aur res ressponse ko represent karta hai .
// app.get('/',(req, res) =>  {
//     res.send('this is a home page');
// });

//     app.get('/about',(req,res) => {
//     res.send('this is a about  page');
// });

// app.get ('/contact',(req,res) => {
//     res.send ('this is a contact page ');
// });

// app.get ('/server', (req,res) =>{
//     res.send ('ths is a server page');

// });

// app.get ('/products',(req,res) =>{
//     res.send('this is a products page');

// });

// app.listen(3000,() => {
//     console.log ('server is runing on port 3000');

// });



// sir yahan hum mongoose ko connect kar rahe hai
// mongoose.connect('mongodb+srv://hardiksinghtomar8_db_user:2OAK0pgxsax4obJc@cluster0.1jdbzf9.mongodb.net/')
// .then(() => {
//     console.log('MongoDB connected');
// })
// .catch((err) => {
//     console.log('MongoDB connection error:', err);
// });
// // 
// const productSchema = new mongoose.Schema({
//     name: String,
//     desc: String,
//     price: Number,
//     productId: String
// });

// const Product = mongoose.model('Product', productSchema);
// // 
// exports.createProduct = async (req, res) => {
//     try {
//         const { name, desc, price } = req.body;

//         const newProduct = new Product({
//             name: 'lenvo laptop',
//             desc: 'this is a lenvo laptop',
//             price: 800000
//         });

//         await newProduct.save();
//         res.status(201).json(newProduct);
//     } catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// };

// app.listen(port,() => {
//     console.log(`server is running on port ${port}`);
// });


// 

const express = require('express');
const cors = require("cors");

const connectDB = require('./DB/db.js');
const productRoutes = require('./routes/productRoutes.js');
const leaveRoutes = require('./routes/leaveRoutes.js');

const PORT = 3000;
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Connect Database
connectDB();

// Routes
app.use('/api/products', productRoutes);
app.use('/api/leaves', leaveRoutes);

// Test Route
app.get('/test', (req, res) => {
    res.send('MY SERVER IS WORKING');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`);
});
