
const groceryDao = require("../repository/groceryDAO");
// const uuid = require('uuid');

async function createGrocery(groceryItem ){
    groceryItem.grocery_id = crypto.randomUUID();
    const result = await groceryDao.createGrocery(groceryItem);
    return result;
}

//createGrocery({name : "oranges",quantity : 5,price : 0.5, purchased:false});

async function getGroceryById(grocery_id){
    const result = await groceryDao.getGroceryById(grocery_id);
    return result;
}

//getGroceryById("0528d1ed-a8ff-4a4c-9433-f53d97c58b94");

async function deleteGroceryById(grocery_id){
    const result = await groceryDao.deleteGroceryById(grocery_id);
    return result;
}

//deleteGroceryById("0528d1ed-a8ff-4a4c-9433-f53d97c58b94");

async function updateGroceryById(grocery_id,purchased){
    const result = await groceryDao.updateGroceryById(grocery_id,purchased);
    return result;
}

//updateGroceryById("0528d1ed-a8ff-4a4c-9433-f53d97c58b94",true);
module.exports = {
    createGrocery,
    getGroceryById,
    deleteGroceryById,
    updateGroceryById
}
