import express from "express"
import { addToCart,removeFromFavourites,  getAllCartItems,getFavourites,addToFavourites, getAllOrders, placeOrder, removeFromCart,  UserLogin, UserRegister } from "../controllers/User.js";
import { verifyToken } from "../middleware/verifyUser.js";
const router = express.Router();

router.post("/signup", UserRegister);
router.post("/signin", UserLogin)

router.post("/cart", verifyToken, addToCart);
router.get("/cart", verifyToken, getAllCartItems);
router.patch("/cart", verifyToken, removeFromCart);

router.get("/favourite", verifyToken, getFavourites);
router.post("/favourite", verifyToken, addToFavourites);
router.patch("/favourite", verifyToken, removeFromFavourites);

router.post("/order", verifyToken, placeOrder);
router.get("/order", verifyToken, getAllOrders);


export default router;