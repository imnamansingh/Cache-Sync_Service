import { Product } from "../models/product.models.js";
import { redisClient } from "../utils/redisClient.js";

const TTL_SECONDS = Number(process.env.TTL_SECONDS || 300);
if (!Number.isSafeInteger(TTL_SECONDS) || TTL_SECONDS <= 0) {
  throw new Error("TTL_SECONDS must be a positive integer");
}

const PRODUCT_FIELDS = ["name", "price", "category", "description"];

function getProductFields(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  return Object.fromEntries(
    PRODUCT_FIELDS
      .filter((field) => Object.hasOwn(body, field))
      .map((field) => [field, body[field]])
  );
}

const getProduct = async (req, res, next) => {
  const { productId } = req.params;
  const cacheKey = `product:${productId}`;

  try {
    const cachedValue = await redisClient.get(cacheKey);
    if (cachedValue !== null) {
      let cachedProduct;
      try {
        cachedProduct = JSON.parse(cachedValue);
      } catch (error) {
        console.log(error.message);
        throw error
      }

      if (cachedProduct && typeof cachedProduct === "object" && !Array.isArray(cachedProduct)) {
        return res.status(200).json(cachedProduct);
      }

      console.error(`Invalid cached product value for ${cacheKey}; refetching from MongoDB`);
      await redisClient.del(cacheKey);
    }

    const product = await Product.findOne({ _id: productId }).lean();
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await redisClient.set(cacheKey, JSON.stringify(product), {
      EX: TTL_SECONDS
    });

    return res.status(200).json(product);
  } catch (error) {
    return next(error);
  }
}

const createProduct = async (req, res, next) => {
  
  const missingFields = [];
  if (req.body._id === undefined || req.body._id === null || req.body._id === "") {
    missingFields.push("_id");
  }
  if (typeof req.body.name !== "string" || req.body.name.trim() === "") {
    missingFields.push("name");
  }
  if (missingFields.length > 0) {
    return res.status(400).json({
      message: "Required product fields are missing or invalid",
      fields: missingFields
    });
  }

  const productFields = getProductFields(req.body);
  if (!productFields) {
    return res.status(400).json({ message: "Request body must be a JSON object" });
  }


  try {
    const product = await Product.create({
      ...productFields,
      _id: req.body._id
    });
    return res.status(201).json(product);
  } catch (error) {
    return next(error);
  }
}

const updateProduct = async (req, res, next) => {
  const { productId } = req.params;
  const productFields = getProductFields(req.body);
  if (!productFields) {
    return res.status(400).json({ message: "Request body must be a JSON object" });
  }
  if (Object.keys(productFields).length === 0) {
    return res.status(400).json({ message: "No supported product fields to update" });
  }

  try {
    const product = await Product.findOneAndUpdate(
      { _id: productId },
      { $set: productFields },
      { new: true }
    ).lean();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json(product);
  } catch (error) {
    return next(error);
  }
}


export {
  getProduct,
  createProduct,
  updateProduct
}