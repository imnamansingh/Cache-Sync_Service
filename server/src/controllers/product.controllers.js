import { redisClient } from "../utils/redisClient.js"

const getProduct = async (req, res, next) => {

  const TTL_SECONDS = Numbers(process.env.TTL_SECONDS) || 300;

}

const createProduct = async (req, res, next) => {

}

const updateProduct = async (req, res, next) => {
    
}


export {
  getProduct,
  createProduct,
  updateProduct
}