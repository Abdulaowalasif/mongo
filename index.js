const express = require("express");
const router = express.Router();
const app = express();
const mongoose = require("mongoose");
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  description: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const product = mongoose.model("Products", productSchema);

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/testProductsDB");
    console.log("Db connected succefully.");
  } catch (error) {
    console.log("Db connection error:", error);
    console.log(error.message);
    process.exit(1);
  }
};

app.listen(port, async () => {
  console.log(`Server is running on port http://localhost:${port}`);
  await connectDb();
});

app.get("/", (req, res) => {
  res.send("Server is running successfully.");
});

app.post("/products", async (req, res) => {
  try {
    const newProduct = new product({
      title: req.body.title,
      price: req.body.price,
      description: req.body.description,
    });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({
      message: "Error creating product",
      error: error.message,
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await product.find();
    res.status(200).json({
      status: "success",
      statusCode: 200,
      products: products,
    });
  } catch (error) {
    res.status(500).json({
      meesage: "Error fetching products",
      error: error.message,
    });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    const productData = await product.findById(productId);
    if(!productData){
      return res.status(404).json({
        status:"Error",
        statusCode:404,
        message:"Product not found."
      });
    }else{
      return res.status(200).json({
        status:"Success",
        statusCode:200,
        product:productData
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "error fetching data",
      error: error.message,
    });
  }
});
