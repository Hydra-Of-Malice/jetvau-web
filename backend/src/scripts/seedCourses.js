// Sets up the six courses shown on the website: adds the ones that are missing and updates the
// short card points and description of the ones that exist. It never touches a syllabus or images.
//
// It only PRINTS what it would change unless you add --apply, so it is safe to try first.
//
// Usage, from backend/ with MONGODB_URI in backend/.env:
//   npm run seed-courses              (dry run: prints the plan, writes nothing)
//   npm run seed-courses -- --apply   (writes to the database)
//
// The card points (`features`) are draft wording from the meeting notes. Replace them with the
// client's final text in the admin panel when it arrives.
//
// Prices are not shown on the site. `price` is the registration fee charged online through Razorpay,
// in paise. It is 0 until the fee is final, and the payments route refuses to take payment for 0.
require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("../models/Course");

const APPLY = process.argv.includes("--apply");

const COURSES = [
    {
        title: "Remote Pilot Certificate (RPC)",
        legacyTitles: ["Small RPC"],
        category: "Certification",
        duration: "5 to 6 days",
        description:
            "DGCA aligned training for the Remote Pilot Certificate (RPC), valid for 10 years, with classroom theory, simulator flying and practical flying at our Jabalpur training center.",
        features: [
            "DGCA Remote Pilot Certificate, valid for 10 years",
            "Theory, simulator and practical flying",
            "DGCA aligned curriculum",
        ],
    },
    {
        title: "Drone Assembly",
        legacyTitles: ["Drone Building Classes"],
        category: "Specialization",
        description:
            "Learn how drones are built, with practical assembly and setup sessions at our Jabalpur training center.",
        features: [
            "Drone anatomy, electronics and propulsion",
            "Mechanical components and integration",
            "Hands-on assembly and setup",
        ],
    },
    {
        title: "Agriculture Drone Training",
        category: "Specialization",
        description:
            "Hands-on training in operating drones for agriculture work, taught at our Jabalpur training center.",
        features: [
            "Agricultural drone anatomy",
            "Indian crops and varieties",
            "Crop-specific spraying techniques",
            "Crop monitoring",
        ],
    },
    {
        title: "Instructor Viva Guidance Program",
        category: "Certification",
        description:
            "Guidance from our instructors to prepare for the viva (oral assessment), at our Jabalpur training center.",
        features: ["Instructor-led viva guidance", "Preparation with experienced instructors"],
    },
    {
        title: "FPV Drone Training",
        category: "Specialization",
        description:
            "Learn to fly first-person-view (FPV) drones with practical flying sessions at our Jabalpur training center.",
        features: ["Practical FPV flying sessions", "Hands-on training at our Jabalpur center"],
    },
    {
        title: "School Workshops and Drone Lab Setup",
        category: "Specialization",
        description:
            "Drone workshops for schools, and help with setting up a drone lab, from our Jabalpur training center.",
        features: ["Drone workshops for schools", "Drone lab setup", "Hands-on sessions for students"],
    },
];

async function main() {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is not set");
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(APPLY ? "APPLY mode: writing to the database" : "DRY RUN: nothing will be written (add --apply to write)");

    for (const { legacyTitles = [], ...data } of COURSES) {
        const existing = await Course.findOne({ title: { $in: [data.title, ...legacyTitles] } });
        if (!existing) {
            console.log(`${APPLY ? "Creating" : "Would create"} "${data.title}"`);
            if (APPLY) {
                await Course.create({
                    ...data,
                    price: 0,
                    displayPrice: "Contact for latest prices",
                    syllabus: [],
                });
            }
            continue;
        }

        console.log(`${APPLY ? "Updating" : "Would update"} "${existing.title}" (${existing.slug}): description, card points, no online fee`);
        if (APPLY) {
            // Title is left alone so the course keeps its address. The fee is cleared until it is final.
            existing.set({
                category: data.category,
                duration: data.duration ?? existing.duration,
                description: data.description,
                features: data.features,
                price: 0,
                displayPrice: "Contact for latest prices",
                isActive: true,
            });
            await existing.save();
        }
    }

    await mongoose.disconnect();
}

main().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
