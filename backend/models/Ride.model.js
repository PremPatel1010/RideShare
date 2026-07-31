import mongoose, { Schema } from "mongoose";

const rideSchema = new Schema({
  driver: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  startLocation: {
    address: { type: String }, 
    lat: { type: Number },
    lng: { type: Number },
  },
  endLocation: {
    address: { type: String }, 
    lat: { type: Number },
    lng: { type: Number },
  },
  time: {
    type: Date,
    required: true
  },
  totalseats: {
    type: Number,
    required: true,
  },
  availableseats: {
    type: Number,
    default: function () {
    return this.totalseats;
  }
  },
  price: {
    type: Number,
    required: true,
  },
});

export default mongoose.model("Ride", rideSchema);
