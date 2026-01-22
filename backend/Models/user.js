import mongoose, { mongo } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema=new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,   
    },
    committee: {
       type: String,
       required: true,
       enum: [
        "Technical Committee",
        "Cultural Committee",
        "Sports Committee",
        "Literary Club",
        "Entrepreneurship Cell"
  ]
}

},{timestamps:true}); //to know when user is created or updated

userSchema.pre("save",async function (next){ //(next) as parameter for mogoose to know when it is done
//if user password is not modified
if(!(this.isModified("password"))){
    return next();
}
const salt=await bcrypt.genSalt(10); //salt is a random string added to a password before hashing.
this.password=await bcrypt.hash(this.password,salt);
next();
}); //runs before userdata is tored in db

userSchema.methods.comparePasswords=async function(enteredPassword){
//bcrypt.comapre internally hashes enterepassword and compares=>returns true or false
    return await bcrypt.compare(enteredPassword,this.password); 
}

const User=mongoose.model("User",userSchema);

export default User;