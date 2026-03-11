import mongoose from "mongoose";
import Food from "../models/Food.js";
import { createError } from "../error.js";

export const addProducts = async (req,res,next) => {
    try {
        const foodData = req.body;
        if (!Array.isArray(foodData)) {
            return next(
                createError(400, "Invalid request. Expected an array of foods.")
            );
        }
        let createdfoods = [];
        for (const foodInfo of foodData) {
            const {name,desc,img,price,ingredients,category} = foodInfo;
            const product = new Food({
           name,
           desc,
           img,
           price,
           ingredients,
           category     
            });
            const createdFoods = await product.save();
            createdfoods.push(createdFoods);
        }
        return res 
        .status(201)
        .json({message: "products added successfully", createdfoods});
    } catch (err) {
       return next (err)
    }
};


export const getFoodById = async (req,res,next) => {
    try {
        const {id} = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return next(createError(400, "invalid product ID"));
        }
        const food =await Food.findById(id);
        if (!food) {
            return next(createError(404, "food not found"));
        }
        return res.status(200).json(food);
    } catch (err) {
    next (err)
}
}

export const getFoodItems = async (req, res, next) => {
  try {
    let { category, minPrice, maxPrice, ingredients, search } = req.query;

    const filter = {};

    if (category && typeof category === 'string') {
      filter.category = { $in: category.split(',') };
    }

    if (ingredients && typeof ingredients === 'string') {
      filter.ingredients = { $in: ingredients.split(',') };
    }

    // ✅ Price filter on the numeric field 'price.org'
    if (minPrice || maxPrice) {
      filter['price.org'] = {};
      if (minPrice) {
        const min = parseFloat(minPrice);
        if (!isNaN(min)) filter['price.org'].$gte = min;
      }
      if (maxPrice) {
        const max = parseFloat(maxPrice);
        if (!isNaN(max)) filter['price.org'].$lte = max;
      }
    }

    if (search && typeof search === 'string') {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { desc: { $regex: search, $options: 'i' } },
      ];
    }

    console.log('Filter applied:', JSON.stringify(filter));
    const foodList = await Food.find(filter);
    return res.status(200).json(foodList);
  } catch (err) {
    console.error('Error in getFoodItems:', err);
    return next(err);
  }
};