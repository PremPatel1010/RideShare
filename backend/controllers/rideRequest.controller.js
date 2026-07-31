import Ride from "../models/Ride.model.js";
import RideRequest from "../models/RideRequest.model.js";


export const createRideRequest = async (req, res) => {
  try {
    const riderId = req.user._id;
    const { rideId, seats } = req.body;

    if (!rideId || !seats) {
      return res.status(400).json({
        success: false,
        message: "Ride Request Input Data missing",
      });
    }

    if (!riderId) {
      //I think we don't need this, But still I am writing this
      return res.status(400).json({
        success: false,
        message: "Please authenticate",
      });
    }

    const ride = await Ride.findById(rideId);
    if (!ride) {
      return res.status(400).json({
        success: false,
        message: "Ride Not Found",
      });
    }

    if (ride.driver.toString() === riderId.toString()) {
      return res.status(400).json({
        success: false,
        message: "Driver can request for their own ride",
      });
    }

    if (ride.availableseats < seats) {
      return res.status(400).json({
        success: false,
        message: "Insufficient seats",
      });
    }

    const newRideRequest = new RideRequest({
      rideId: rideId,
      riderId: riderId,
      seats: seats,
    });

    const savedRequest = await newRideRequest.save();

    return res.status(201).json({
      success: true,
      message: "Ride Request created successfully",
      request: savedRequest,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export const confirmRideRequest = async (req, res) => {
  try {
    const user = req.user;
    const { requestId } = req.params;

    const riderequest = await RideRequest.findById(requestId);
    if (!riderequest) {
      return res.status(400).json({
        success: false,
        message: "No such request found",
      });
    }
    const rideId = riderequest.rideId;
    const ride = await Ride.findById(rideId);

    if (user._id.toString() !== ride.driver.toString()) {
      return res.status(400).json({
        success: false,
        message: "Only authorized driver can confirm this",
      });
    }

    if (ride.availableseats < riderequest.seats) {
      riderequest.status = "rejected";
      await riderequest.save();

      return res.status(200).json({
        success: true,
        message: "Rejected due to Insufficient seats",
        request: riderequest,
      });
    }

    ride.availableseats = ride.availableseats - riderequest.seats;

    riderequest.status = "confirmed";

    await ride.save();
    await riderequest.save();

    return res.status(200).json({
      success: true,
      message: "Ride Request Confirmed",
      request: riderequest,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
