    import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
import { createError } from "../error.js";
import User from "../models/User.js";
import Order from "../models/Order.js";
dotenv.config();

export const UserRegister = async (req, res, next) => {
    try {
        const { email, password, name, img } = req.body;

        // 1. Check if user already exists
        const existingUser = await User.findOne({ email }).exec(); // Fixed: .exec()
        if (existingUser) {
            return next(createError(409, "Email is already in use"));
        }

        // 2. Hash Password
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt); // Fixed spelling: hashedPassword

        // 3. Create User
        const user = new User({ // Fixed: User (Capital U)
            name,
            email,
            password: hashedPassword,
            img,
        });

        const createdUser = await user.save();

        // 4. Generate Token
        const token = jwt.sign({ id: createdUser._id }, process.env.JWT_SECRET || "JWT", { // Use your env variable name
            expiresIn: "5y",
        });

        return res.status(201).json({ token, user: createdUser });

    } catch (err) {
        next(err);
    }
};

export const UserLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).exec(); // Fixed: .exec()
        if (!user) { // Logic fix: If user NOT found
            return next(createError(404, "User not found"));
        }

        const isPasswordCorrect = bcrypt.compareSync(password, user.password);
        if (!isPasswordCorrect) {
            return next(createError(403, "Incorrect password"));
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "JWT", {
            expiresIn: "5y",
        });

        return res.status(200).json({ token, user });

    } catch (err) {
        next(err);
    }
};
export const addToCart = async (req,res,next) => {
    try {
        const {productId, quantity} = req.body;
        const userjwt = req.user;
        const user = await User.findById(userjwt.id);
        const existingCartItemIndex = user.cart.findIndex((item) => 
        item.product.equals(productId)
        );
        if (existingCartItemIndex !== -1) {
            // products is not the cart add it
            user.cart[existingCartItemIndex].quantity += quantity;
        } else {
            //product is not in the cart add it
            user.cart.push({product: productId,quantity});
        }
        await user.save();
        return res
        .status(200)
        .json({message: "product added to cart successfully", user});
    } catch (err) {
        next(err)
    }
}

export const removeFromCart = async (req,res,next) => {
    try {
        const {productId, quantity} = req.body;
        const userjwt = req.user;
        const user = await User.findById(userjwt.id);
        if(!user) {
            return next(createError(404, "user not found"));
        }
        const productIndex = user.cart.findIndex((item) =>
        item.product.equals(productId)
        );
        if (productIndex !== -1) {
            if (quantity && quantity > 0){
                user.cart[productIndex].quantity -=quantity;
                if (user.cart[productIndex].quantity <= 0) {
                    user.cart.splice(productIndex, 1); //Remove the product from cart
                }
                } else {
                    user.cart.splice(productIndex, 1)
            }
            await user.save();

            return res
            .status(200)
            .json({message:"product quantity update in cart"});
        }else {
            return next(createError(404, "product not found in the user cart"))
        }
    } catch(err) {
        next(err)
    }
}

export const getAllCartItems = async (req,res,next) => {
    try{
        const userJWT = req.user;
        const user = await User.findById(userJWT.id).populate({
            path: "cart.product",
            model: "Food",
        });
        const cartItem = user.cart;
        return res.status(200).json(cartItem)
    } catch (err) {
        next (err)
    }
}
export const placeOrder = async (req,res,next) => {
    try{
        const {products, address, totalAmount} = req.body;
        const userJWT = req.user;
        const user = await User.findById(userJWT.id)

        const order = new Order({
            products,
            user: user._id,
            total_amount:totalAmount,
            address,
        });
        await order.save();
        user.cart = [];
        await user.save();
        return res.status(200).json({message: "Order placed successfully", order});

    } catch (err) {
        next (err)
    }
}



export const getAllOrders = async (req,res,next) => {
    try {
        const userJWT = req.user;

        const orders = await Order.find({ user: userJWT.id })
            .populate("products.product");

        return res.status(200).json(orders);
    } catch (err) {
        next(err);
    }
};
// ================= FAVORITES =================
export const addToFavourites = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const userJWT = req.user;
    const user = await User.findById(userJWT.id);

    if (!user.favourites.includes(productId)) {
      user.favourites.push(productId);
      await user.save();
    }
    return res
      .status(200)
      .json({ message: "Product added to favourites successfully", user });
  } catch (err) {
    next(err);
  }
};

export const removeFromFavourites = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const userJWT = req.user;
    const user = await User.findById(userJWT.id);
    user.favourites = user.favourites.filter((fav) => !fav.equals(productId));
    await user.save();
    return res
      .status(200)
      .json({ message: "Product removed from favourites successfully", user });
  } catch (err) {
    next(err);
  }
};

export const getFavourites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate('favourites');
    if (!user) return next(createError(404, "User not found"));
    res.status(200).json(user.favourites);
  } catch (err) {
    next(err);
  }
};