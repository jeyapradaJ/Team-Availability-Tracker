
const mongoose = require("mongoose");
const fs = require("fs");
require("dotenv").config();

const TeamMember = require("./models/TeamMember");

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const members = JSON.parse(
            fs.readFileSync("../team_availability_seed.json", "utf8")
        );

        await TeamMember.deleteMany({});
        await TeamMember.insertMany(members);

        console.log("40 Team Members Added Successfully!");

        await mongoose.disconnect();
    } catch (error) {
        console.error("Seeding Error:", error);
        await mongoose.disconnect();
    }
}

seedDatabase();
