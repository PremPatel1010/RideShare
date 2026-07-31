import mongoose, { Schema } from "mongoose";

const riderequestSchema = new Schema({
  rideId : {
    type: Schema.Types.ObjectId,
    ref: "Ride",
    required: true
  }, 
  riderId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'rejected'],
    default: 'pending'
  },
  seats: {
    type: Number,
    required: true,
    min: 1
  }
}, { timestamps: true })

export default mongoose.model('RideRequest', riderequestSchema);
