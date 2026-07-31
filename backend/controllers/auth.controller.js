import User from "../models/User.model.js";
import { generateJWT } from "../utils/generateJWT.js";

export const signup = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Credentials missing",
      });
    }

    const user = await User.findOne({ email: email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "User already exist",
      });
    }

    const newUser = new User({
      name: name,
      phone: phone,
      email: email,
      password: password,
    });
    const savedUser = await newUser.save();

    const id = savedUser._id;

    const token = generateJWT(id);

    const userObj = savedUser.toObject();
    delete userObj.password;

    return res.status(201).json({
      success: true,
      user: userObj,
      token: token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.log(error)
  }
};

export const login = async (req,res) => {
  try {
    const {email, password} = req.body;

  if(!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Missing credentials"
    })
  }

  const user = await User.findOne({email: email})
  if(!user){
    return res.status(400).json({
      success: false,
      message: "Invalid credentials"
    })
  }

  const isValid = await user.comparePassword(password)
  if(!isValid){
    return res.status(400).json({
      success: false,
      message: "Invalid credentials"
    })
  }

  const id = user._id;
  const token = generateJWT(id);
  const userObj = savedUser.toObject();
    delete userObj.password;

  return res.status(200).json({
    success: true,
    message: "Login succcessful",
    user: userObj,
    token: token
  })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  } 

}