import {User} from "../models/user.model.js";

function registerUser (req, res){
   const {email, name, password} = req.body;
}

export { 
    registerUser
 };