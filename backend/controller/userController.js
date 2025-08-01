const  BookUser = require('../model/userModel.js');


const createUser = async (req, res) => {
    const { name, email, password } = req.body;
    console.log(name, email, password);
   
    
    const user = new BookUser({ name, email, password });
    console.log(user);

    if(user){
        const createdUser = await user.save();
        // generateToken(res,createdUser._id)
        res.status(201).json({ user: createdUser });
    } else {
        res.status(500).json('User is not created');
    }
};
const loginUser =async(req,res)=>{
    const {email,password}= req.body
    const existingUser = await BookUser.findOne({email})
    if(existingUser && (await existingUser.matchPassword(password))){
        // console.log(existingUser.password);
        //  generateToken(res, existingUser._id)
         res.status(200).json({user: {
            _id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email
        }})
    }else{
        res.status(404).json('something went wrong')
    }
}
exports.createUser= createUser
exports.loginUser= loginUser