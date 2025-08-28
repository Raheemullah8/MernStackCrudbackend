import todoUser from "../models/todoUser.js"

const addUser = async (req, res) => {
 try {
    const {name, email,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({message:"Please fill all the fields"});
    }
    const existUser = await todoUser.findOne({email});
    if(existUser){
        return res.status(400).json({message:"User already exist"});
    }
    const newUser = new todoUser({
        name,
        email,
        password
    });
    await newUser.save();
    res.status(201).json({message:"User created successfully", newUser});


 } catch (error) {
    res.status(500).json({message:"Server error", error: error.message});
    console.log(error);
 }
};
const getUser = async (req,res)=>{
    try {
        const Users = await todoUser.find({});
        res.status(200).json({Users});
        
    } catch (error) {
        res.status(500).json({message:"Server error", error: error.message});
        console.log(error);
    }
}
const deleteUser = async (req,res)=>{
    
    try {
    const {id} = req.params;
    await todoUser.findByIdAndDelete(id);
    res.status(200).json({message:"User deleted successfully"});    
    } catch (error) {
        res.status(500).json({message:"Server error", error: error.message});
        console.log(error);
    }
    res.send("Delete User");
}
const updateUser = async (req,res)=>{
    try {
        const {id} = req.params;
        const {name,email,password} = req.body;
        const updateUser = await todoUser.findByIdAndUpdate(id,{
            name,
            email,
            password

        },{new:true});

        res.status(200).json({messageL:"User updated successfully", updateUser});

    } catch (error) {
        res.status(500).json({message:"Server error", error: error.message});
        console.log(error);
    }
}
export { addUser,getUser,deleteUser,updateUser};
