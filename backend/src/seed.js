require("dotenv").config();
const mongoose = require("mongoose");
const connectDatabase = require("../database/connect.mongo.db");
const Room = require("../models/room.model");

(async () => {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await connectDatabase();
    console.log("✅ Connected to MongoDB successfully!");

    console.log("🧹 Deleting old rooms...");
    await Room.deleteMany({});

    console.log("📦 Inserting sample rooms...");

    // --- 3 Featured Rooms ---
    const initialRooms = [
      {
        room_name: "Single Deluxe Room",
        room_slug: "single-deluxe-room",
        room_type: "single",
        room_price: 120,
        room_size: 250,
        room_capacity: 1,
        allow_pets: false,
        provide_breakfast: true,
        featured_room: true,
        room_description: "A cozy single room with modern amenities.",
        extra_facilities: ["Free WiFi", "Air Conditioning", "Television"],
        room_images: [
          { url: "https://picsum.photos/800/600?random=10" },
          { url: "https://picsum.photos/800/600?random=11" },
        ],
        room_status: "available",
        created_by: new mongoose.Types.ObjectId(),
      },
      {
        room_name: "Couple Suite",
        room_slug: "couple-suite",
        room_type: "couple",
        room_price: 250,
        room_size: 400,
        room_capacity: 2,
        allow_pets: true,
        provide_breakfast: true,
        featured_room: true,
        room_description: "A romantic couple suite with luxury facilities.",
        extra_facilities: [
          "King Size Bed",
          "Jacuzzi",
          "Private Balcony",
          "Room Service",
        ],
        room_images: [
          { url: "https://picsum.photos/800/600?random=20" },
          { url: "https://picsum.photos/800/600?random=21" },
        ],
        room_status: "available",
        created_by: new mongoose.Types.ObjectId(),
      },
      {
        room_name: "Family Presidential Room",
        room_slug: "family-presidential-room",
        room_type: "presidential",
        room_price: 499,
        room_size: 800,
        room_capacity: 5,
        allow_pets: false,
        provide_breakfast: true,
        featured_room: true,
        room_description:
          "A luxurious presidential suite with premium facilities.",
        extra_facilities: [
          "Mini Bar",
          "Smart TV",
          "Private Lounge",
          "Ocean View",
        ],
        room_images: [
          { url: "https://picsum.photos/800/600?random=30" },
          { url: "httpsum.photos/800/600?random=31" },
        ],
        room_status: "available",
        created_by: new mongoose.Types.ObjectId(),
      },
    ];

    // --- 9 Auto Generated Rooms ---
    const extraRooms = Array.from({ length: 9 }).map((_, i) => ({
      room_name: `Standard Room ${i + 1}`,
      room_slug: `standard-room-${i + 1}`,
      room_type: "standard",
      room_price: 150 + i * 10,
      room_size: 300 + i * 20,
      room_capacity: 2,
      allow_pets: false,
      provide_breakfast: false,
      featured_room: false,
      room_description: "A standard comfortable room.",
      extra_facilities: ["WiFi", "TV"],
      room_images: [
        { url: `https://picsum.photos/800/600?random=${100 + i}` },
      ],
      room_status: "available",
      created_by: new mongoose.Types.ObjectId(),
    }));

    await Room.insertMany([...initialRooms, ...extraRooms]);

    console.log("✅ 12 Sample rooms inserted successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding data:", err.message);
    process.exit(1);
  }
})();
