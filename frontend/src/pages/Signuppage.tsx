import React, { useState } from "react";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";

const Signuppage = () => {
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ email, password, name, phone });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className=" w-full p-6 max-w-sm rounded-xl shadow-md flex flex-col gap-4">
        <form onSubmit={handleSubmit}> 
          <h1 className="text-xl font-semibold text-center">Signup Page</h1>
          <div className="flex flex-col gap-2">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="Enter your Email "
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Name</Label>
            <Input
              type="text"
              placeholder="Enter your Name "
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="Enter your Password "
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Phone</Label>
            <Input
              type='number'
              placeholder="Enter your Phone "
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
              }}
            />
          </div>
          <Button type="submit" className="w-full mt-2">
            Signup
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Signuppage;
