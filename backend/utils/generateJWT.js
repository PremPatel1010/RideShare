import jwt from 'jsonwebtoken'
export const generateJWT = (userid) => {
  const payload = {
    id: userid,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });

  return token;
};
