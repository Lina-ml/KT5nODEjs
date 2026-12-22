import Food from "../models/Food.js";
import User from "../models/User.js";
import fileService from "../services/fileService.js";

export default new (class FoodController{
    async createFood(req, res){
        try {
            const {
                name,
                price,
                description,
               
                category

            }= req.body
            if(!category){
                return res.status(400).json("укажите id")
            }

            let imagesPath = [];
            if (req.files && req.files.images) {
              const files = Array.isArray(req.files.images)
                ? req.files.images
                : [req.files.images]; // проверяет массив у нас или нет
      
              // files.forEach(file => {
              //     let checkFile = fileService.saveFile(file)
              //     imagesPath.push(checkFile)
              // });
              for (const file of files) {
                let checkFile = await fileService.saveFile(file);
                imagesPath.push(checkFile);
              }
            }
            console.log(imagesPath);

            const newFood = await Food.create({
                name,price, description,images: imagesPath, category
            })
            res.status(200).json(newFood)

        } catch (error) {
          
            
        }
    }
 async GetFood (req, req) {
    try {
        const foods =  await Food.find()
        res.status(200).json(foods)
    } catch (error) {
        return res.status(400).json("ошибка при получении доставки"+ error)
        
    }
 }

    async oneFood(req,res){
        const {id} =req.params
        const food = await Food.findById(id)
        res.json(food)
    }
 async UpdateFood (req,res){
    try {
        const {id} = req.params
        const {
            name,
                price,
                description,
        }=req.body
const food = await Food.findByIdAndUpdate(id, {
    name,price, description
})
if(food){
    res.json(food)
}

    } catch (err) {
        console.log("Ошибка при обновлении доставки: " + err);
        
    }
 }

})