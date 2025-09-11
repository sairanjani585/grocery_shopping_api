const { DynamoDBClient} = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, 
        GetCommand, PutCommand, DeleteCommand,UpdateCommand} = require("@aws-sdk/lib-dynamodb")

const client = new DynamoDBClient({region: "us-east-1"});

const documentClient = DynamoDBDocumentClient.from(client);

const TableName = "grocery";

// CRUD
// Create Read Update Delete 

// Create

async function createGrocery(grocery){
    
    const command = new PutCommand({
        TableName,
        Item: grocery,
    })

    try{
        await documentClient.send(command);
        return grocery;
    }catch(error){
        console.error(error);
        return null;
    }
}

//createGrocery({grocery_id: "cbd22af4-8c75-4a91-960b-47408cf9443e", name: "eggs", quantity: 12, price: 2, purchased: true});

// read

async function getGroceryById(grocery_id){
    const command = new GetCommand({
        TableName,
        Key: {grocery_id}
    });

    try{
        const data = await documentClient.send(command);
        return data.Item;
    }catch(error){
        console.error(error);
        return null;
    }
}

//getGroceryById("cbd22af4-8c75-4a91-960b-47408cf9443e");

// delete
async function deleteGroceryById(grocery_id){
    const command = new DeleteCommand({
        TableName,
        Key: {grocery_id},
        ReturnValues: "ALL_OLD"
    });

    try{
        const response = await documentClient.send(command);
        return response.Attributes;
    }catch(error){
        console.error(error);
        return null;
    }
}

//deleteGroceryById("cbd22af4-8c75-4a91-960b-47408cf9443e");

async function updateGroceryById(grocery_id,purchased){
    const command = new UpdateCommand({
        TableName,
        Key: {grocery_id},
        UpdateExpression: "set purchased = :newPurchased",
        ExpressionAttributeValues: {
            ":newPurchased": purchased},
        ReturnValues: "ALL_NEW"
    });

    try{
        const response = await documentClient.send(command);
        return response.Attributes;
    }catch(error){
        console.error(error);
        return null;
    }
}

//updateGroceryById("cbd22af4-8c75-4a91-960b-47408cf9443e",false);

// documentClient.send(command)
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((err) => {
//         console.log(err);
//     })

module.exports = {
    createGrocery,
    getGroceryById,
    deleteGroceryById,
    updateGroceryById
}