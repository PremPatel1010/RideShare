import Ride from "../models/Ride.model.js";
import RideRequest from "../models/RideRequest.model.js";

export const createRide = async (req, res) => {
  try {
    const { startLocation, endLocation, time, totalseats, price } = req.body;

    if (!startLocation || !endLocation || !time || !totalseats || !price) {
      return res.status(400).json({
        success: false,
        message: "Ride Input Data missing",
      });
    }

    const newRide = new Ride({
      driver: req.user._id,
      startLocation: startLocation,
      endLocation: endLocation,
      time: time,
      price: price,
      totalseats: totalseats,
    });

    const savedRide = await newRide.save();

    return res.status(201).json({
      success: true,
      message: "Ride Created",
      ride: savedRide,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getRides = async (req, res) => {
  try {
    const rides = await Ride.find();
    if (rides.length === 0) {
      return res.status(200).json({
        message: "No ride available",
        rides: []
      });
    }

    return res.status(200).json({
      success: true,
      rides: rides,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getRideById = async(req,res) => {
  try {
    const {rideId} = req.params;

    const ride = await Ride.findById(rideId);

    if(!ride){
      return res.status(400).json({
        success: false,
        message: "No such Ride found"
      })
    }

    return res.status(200).json({
      success: true,
      ride: ride
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}