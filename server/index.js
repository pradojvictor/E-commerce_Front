import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB error:', err.message);
});

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  images: [{ type: String }],
  category: { type: mongoose.Types.ObjectId, ref: 'Category' },
  properties: { type: Object },
});
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  parent: { type: mongoose.Types.ObjectId, ref: 'Category' },
  properties: [{ type: Object }],
});
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);

app.get('/api/products', async (req, res) => {
  const products = await Product.find({}).sort({ _id: -1 });
  res.json(products);
});

app.get('/api/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

app.post('/api/cart', async (req, res) => {
  const { ids } = req.body;
  const products = await Product.find({ _id: ids });
  res.json(products);
});

app.get('/api/categories', async (req, res) => {
  const categories = await Category.find({});
  res.json(categories);
});

app.get('/api/home', async (req, res) => {
  const featuredProduct = await Product.findOne({ title: /MacBook Pro/i });
  const newProducts = await Product.find({}).sort({ _id: -1 }).limit(8);
  const categories = await Category.find({});
  const allProducts = await Product.find({});

  const productsByCategory = {};
  for (const cat of categories) {
    productsByCategory[cat._id.toString()] = allProducts
      .filter(p => p.category?.toString() === cat._id.toString());
  }

  res.json({ featuredProduct, newProducts, categories, productsByCategory, allProducts });
});

app.get('/api/categories-page', async (req, res) => {
  const categories = await Category.find({});
  const products = await Product.find({});

  const productsByCategory = {};
  for (const cat of categories) {
    productsByCategory[cat._id.toString()] = products
      .filter(p => p.category?.toString() === cat._id.toString());
  }

  res.json({ categories, productsByCategory });
});

const PORT = process.env.API_PORT || 3003;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
