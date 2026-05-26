import dotenv from "dotenv"; 
import mongoose from "mongoose"; 
import app from "./app"; 

dotenv.config(); 

const PORT = process.env.PORT || 5000; 

mongoose.connect(process.env.MONGO_URI as string, )
.then(() => {
    console.log("mongodb connected "); 

    app.listen(PORT, () =>{
        console.log(`server running on port ${PORT}`);
    });
})
.catch((err)=>{
    console.log(err);
})