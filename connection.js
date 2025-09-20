const mongoose=require('mongoose');
mongoose.set('strictQuery', false);


const connect = ()=>{
    mongoose.connect("mongodb+srv://manan:manan@cluster0.pgnxquz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0").then((val)=>{
        console.log("DB connected");
    }).catch((err)=>{
        console.log("Error in connecting DB");
        console.log(err);
    })
};

module.exports=connect;