import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcryptjs';

const userSchema = new Schema({
  email: {
    type: String,
    unique: true,
    required: [true, "Email is required"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: 6,
  },
  phone: {
    type: String,
  },
  name: {
    type: String,
    trim: true,
    required: [true, "Name is required"],
  },
  isVerifiedEmployee: {
    type: Boolean,
    default: false
  },
  isVerifiedDriver: {
    type: Boolean,
    default: false
  },
});


userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};
export default mongoose.model('User', userSchema);