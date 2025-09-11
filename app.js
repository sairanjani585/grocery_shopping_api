//const logger = require('./logger');
const http = require('http');
const {createGrocery, getGroceryById, deleteGroceryById, updateGroceryById} = require('./service/groceryService');


const PORT = 3000;
let body = "";
const contentType = {'Content-Type':'application/json'};
let groceryItem = '';


const server = http.createServer((req, res) => {

   switch(req.method){
        
        case('GET'):

            body = "";
            req.on('data', (chunk) => {
                body += chunk;
            });
            req.on('end',async () => {
                groceryItem = JSON.parse(body);
                const result = await getGroceryById(groceryItem.grocery_id);
                if(result)
                {
                    res.writeHead(200,contentType);
                    res.write(JSON.stringify({message: "Grocery successfully retrieved"}));
                    res.end(JSON.stringify(result));
                }
                else{
                    res.writeHead(404,contentType);
                    res.end(JSON.stringify({message: "Grocery not found"}));
                }
            });
                                          
        break;
        
        case("POST"):
            
            body = "";
            req.on('data', (chunk) => {
                body += chunk;
            });
            req.on('end', async () => {
            groceryItem = JSON.parse(body);
            const result = await createGrocery(groceryItem);
            if(result){ 
                res.writeHead(201,contentType); // created
                res.write(JSON.stringify({message: "Grocery successfully added"}));
                res.end(JSON.stringify(result));
            }
            else{
                res.writeHead(500,contentType);
                res.end(JSON.stringify({message: "Grocery not added"}));
            }
            
            });
             
        break;

        
            case("PUT"):
           
                body = "";
                req.on('data', (chunk) => {
                body += chunk;
            });
            req.on('end', async () => {
                groceryItem = JSON.parse(body);
                const result = await updateGroceryById(groceryItem.grocery_id,groceryItem.purchased);
                if(result){
                    res.writeHead(200,contentType); // ok
                    res.write(JSON.stringify({message: "Grocery successfully updated"}));
                    res.end(JSON.stringify(result));
                }
                else{
                    res.writeHead(500,contentType);
                    res.end(JSON.stringify({message: "Grocery not updated"}));
                }
            });
        
        break;

        case("DELETE"):
        
            body = "";
            req.on('data', (chunk) => {
                body += chunk;
            })
            req.on('end', async () => {
                groceryItem = JSON.parse(body);
                const result = await deleteGroceryById(groceryItem.grocery_id);
                if(result){
                    res.writeHead(200,contentType); 
                    res.write(JSON.stringify({message: "Grocery successfully deleted"}));
                    res.end(JSON.stringify(result));
                }
                else{
                    res.writeHead(404,contentType);
                    res.end(JSON.stringify({message: "Grocery not deleted"}));
                }
            });
            
            break;
        
       
            default:
                res.statusCode = 405; // method not allowed
                res.end(JSON.stringify({message: "Method not supported"}));
                console.log(`Method not supported : ${req.method}`)
            break;
    }

})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})


   

