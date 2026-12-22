import { Router } from "express";
import FoodCntroller from "../controllers/FoodCntroller";
import auth from "../middleware/auth";

const foodRouter = Router()

foodRouter.get("oneFood/:id", FoodCntroller.oneFood)
foodRouter.post("createFood", FoodCntroller.createFood)
foodRouter.get("getFood", FoodCntroller.GetFood)
foodRouter.patch("updateFood", FoodCntroller.UpdateFood)



export default foodRouter