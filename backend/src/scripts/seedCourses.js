// Adds the four starting courses (safe to run again: existing courses are left alone).
//
// Usage, from backend/ with MONGODB_URI in backend/.env:
//   npm run seed-courses
//
// Course prices are not shown on the site. `price` is the registration fee charged online
// through Razorpay, in paise (200000 = Rs 2,000). `displayPrice` is required by the model
// but the website does not display it.
require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("../models/Course");

const REGISTRATION_FEE_PAISE = 200000;
const DURATION = "5 days to 2 weeks";

const COURSES = [
    {
        title: "Small RPC",
        category: "Certification",
        description:
            "Training for the Small Category Remote Pilot Certificate (RPC), with classroom theory and hands-on field flying at our Jabalpur training center.",
    },
    {
        title: "Agriculture Drone Training",
        category: "Specialization",
        description:
            "Hands-on training in operating drones for agriculture work, taught at our Jabalpur training center.",
    },
    {
        title: "FPV Drone Training",
        category: "Specialization",
        description:
            "Learn to fly first-person-view (FPV) drones with practical flying sessions at our Jabalpur training center.",
    },
    {
        title: "Drone Building Classes",
        category: "Specialization",
        description:
            "Learn how drones are built, with practical assembly and setup sessions at our Jabalpur training center.",
    },
];

async function main() {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is not set");
    }
    await mongoose.connect(process.env.MONGODB_URI);

    for (const data of COURSES) {
        const existing = await Course.findOne({ title: data.title });
        if (existing) {
            console.log(`Skipped "${data.title}" (already exists)`);
            continue;
        }
        await Course.create({
            ...data,
            duration: DURATION,
            price: REGISTRATION_FEE_PAISE,
            displayPrice: "Contact for latest prices",
            features: [],
            syllabus: [],
        });
        console.log(`Created "${data.title}"`);
    }

    await mongoose.disconnect();
}

main().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
