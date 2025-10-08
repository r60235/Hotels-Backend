const express = require('express');
const { connectToDb } = require("./db/connection.db");
const Hotel = require("./models/hotel.models");

const app = express();
app.use(express.json()); 
// Connect to DB
connectToDb();
const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

const seedHotelData = async (hotel) => {
  try {
    const newHotel = new Hotel(hotel);
    await newHotel.save();
    console.log("Hotel data seeded successfully");
  } catch (e) {
    throw new Error(e);
  }
};

const getAllHotels = async () => {
  try {
    const hotels = await Hotel.find();
    return hotels;
  } catch (e) {
    throw new Error(e);
  }
};

const getHotelByName = async (hotelName) => {
  try {
    const hotel = await Hotel.findOne({ name: hotelName });
    return hotel;
  } catch (e) {
    throw new Error(e);
  }
};

const getHotelsWithParking = async () => {
  try {
    const hotels = await Hotel.find({ isParkingAvailable: true });
    return hotels;
  } catch (e) {
    throw new Error(e);
  }
};

const getHotelsWithRestaurant = async () => {
  try {
    const hotels = await Hotel.find({ isRestaurantAvailable: true });
    return hotels;
  } catch (e) {
    throw new Error(e);
  }
};

const getHotelsByCategory = async (categoryName) => {
  try {
    const hotels = await Hotel.find({ category: categoryName });
    return hotels;
  } catch (e) {
    throw new Error(e);
  }
};

const getHotelsByPriceRange = async (priceRange) => {
  try {
    const hotels = await Hotel.find({ priceRange });
    return hotels;
  } catch (e) {
    throw new Error(e);
  }
};

const getHotelsByRating = async (ratingValue) => {
  try {
    const hotels = await Hotel.find({ rating: ratingValue });
    return hotels;
  } catch (e) {
    throw new Error(e);
  }
};

const getHotelByPhoneNumber = async (phone) => {
  try {
    const hotel = await Hotel.findOne({ phoneNumber: phone });
    return hotel;
  } catch (e) {
    throw new Error(e);
  }
};

const updateHotelById = async (id, updatedData) => {
  try {
    const updatedHotel = await Hotel.findByIdAndUpdate(id, updatedData, {
      new: true,
    });
    return updatedHotel;
  } catch (e) {
    throw new Error(e);
  }
};

const deleteHotelById = async (id) => {
  try {
    const deletedHotel = await Hotel.findByIdAndDelete(id);
    return deletedHotel;
  } catch (e) {
    throw new Error(e);
  }
};


//  get all hotels
app.get('/hotels', async (req, res) => {
  try {
    const hotels = await getAllHotels();
    res.status(200).json(hotels);
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotels' });
  }
});

//  get a hotel by name
app.get('/hotels/:hotelName', async (req, res) => {
  const hotelName = req.params.hotelName;
  try {
    const hotel = await getHotelByName(hotelName);
    if (hotel) {
      res.status(200).json(hotel);
    } else {
      res.status(404).json({ message: 'Hotel not found' });
    }
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotel' });
  }
});

//  get hotels with parking available
app.get('/hotels/parking', async (req, res) => {
  try {
    const hotels = await getHotelsWithParking();
    res.status(200).json(hotels);
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotels with parking' });
  }
});

// get hotels with a restaurant available
app.get('/hotels/restaurant', async (req, res) => {
  try {
    const hotels = await getHotelsWithRestaurant();
    res.status(200).json(hotels);
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotels with a restaurant' });
  }
});

//  get hotels by category
app.get('/hotels/category/:categoryName', async (req, res) => {
  const { categoryName } = req.params;
  try {
    const hotels = await getHotelsByCategory(categoryName);
    res.status(200).json(hotels);
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotels by category' });
  }
});

//  get hotels by price range
app.get('/hotels/price-range/:priceRange', async (req, res) => {
  const { priceRange } = req.params;
  try {
    const hotels = await getHotelsByPriceRange(priceRange);
    res.status(200).json(hotels);
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotels by price range' });
  }
});

// get hotels by rating
app.get('/hotels/rating/:rating', async (req, res) => {
  const { rating } = req.params;
  try {
    const hotels = await getHotelsByRating(Number(rating)); // Convert to number
    res.status(200).json(hotels);
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotels by rating' });
  }
});

//  get hotel by phone number
app.get('/hotels/phone/:phoneNumber', async (req, res) => {
  const { phoneNumber } = req.params;
  try {
    const hotel = await getHotelByPhoneNumber(phoneNumber);
    if (hotel) {
      res.status(200).json(hotel);
    } else {
      res.status(404).json({ message: 'Hotel not found' });
    }
  } catch (e) {
    res.status(500).json({ message: 'Failed to get hotel by phone number' });
  }
});

//  update hotel by ID
app.post('/hotels/:hotelId', async (req, res) => {
  const hotelId = req.params.hotelId;
  const updatedData = req.body;
  try {
    const updatedHotel = await updateHotelById(hotelId, updatedData);
    res.status(200).json({
      message: 'Hotel updated successfully',
      hotel: updatedHotel,
    });
  } catch (e) {
    res.status(500).json({ message: 'Failed to update hotel' });
  }
});

app.post("/hotels" , async (req, res) => {
  const newHotel=req.body;
  seedHotelData(newHotel);
})

//  delete hotel by ID
app.delete('/hotels/:hotelId', async (req, res) => {
  const hotelId = req.params.hotelId;
  try {
    const deletedHotel = await deleteHotelById(hotelId);
    res.status(200).json({
      message: 'Hotel deleted successfully',
      hotel: deletedHotel,
    });
  } catch (e) {
    res.status(500).json({ message: 'Failed to delete hotel' });
  }
});



// Start the server
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
