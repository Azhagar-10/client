import mongoose from "mongoose";


//connect to test database
export const connectTestDB= async()=>{
    await mongoose.connect("mongodb://localhost:27017/student");

    console.log("Test database connected");
};

//clear test data
export const clearTestDB= async()=>{
    await mongoose.connection.dropDatabase();

};


//disconnect after testing
export const closeTestDB = async()=>{
    await mongoose.disconnect();

    console.log("Test database disconnected");

};