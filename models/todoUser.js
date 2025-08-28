import mongoose from "mongoose";

const todoUserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String

}, { timestamps: true });

const todoUser = mongoose.models.todoUser || mongoose.model("todoUser", todoUserSchema);

export default todoUser;