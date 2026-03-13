import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema =new mongoose.Schema({
    username: {
        type :String,
        required:true,
        unique:true
    },
    email:{
        type :String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,

    },

}, {timestamps: true});


// hashing user password 
userSchema.pre("save",async function(next){
    // check is user password modified
    if (!thisisModified("password")) next();
    const salt =await bycrypt.genSalt(10);
    this.passsword =await bycrypt.hash(this.password,salt);
    next();


})


// passwod confirmation for matching
userSchema.methods.matchPasswords =async function (enterPassword) {
    return await bcrypt.compare(enterPassword,this.passsword);
    
}

const User =mongoose.model("user",userSchema);
export default User;