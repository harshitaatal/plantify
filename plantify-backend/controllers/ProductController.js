import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  const { category, search } = req.query;

  let query = {};
  if (category) query.category = category;
  if (search) query.name = { $regex: search, $options: "i" };

  const products = await Product.find(query);
  res.json(products);
};
