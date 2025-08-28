import express from "express";
import { addUser, deleteUser, getUser, updateUser } from "../controllers/userController.js";

const router = express.Router();

router.post('/createuser',addUser);
router.get('/getUsers',getUser)
router.delete('/deleteUser/:id',deleteUser)
router.patch('/updateUser/:id',updateUser)

export default router;