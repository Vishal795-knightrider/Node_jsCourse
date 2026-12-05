const express=require("express")
const router=express.Router();
const {getAllUsers,getUserById,updateUserById,createNewUser, deleteUserById}=require("../controllers/user")


router.get('/',getAllUsers)

router.get('/:id',getUserById)

router.post('/',createNewUser)

router.patch("/:id",updateUserById)

router.delete("/:id",deleteUserById)

module.exports=router