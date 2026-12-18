// Gallery photos. Put the image files in frontend/public/images/gallery/ and add one line each here.
// While this list is empty the Gallery section and its menu links are hidden.
export const GALLERY_IMAGES: { src: string; alt: string; altHi: string }[] = [
    // { src: "/images/gallery/training-1.jpg", alt: "Students at field training", altHi: "फील्ड ट्रेनिंग में छात्र" },
];

export const NAV_LINKS = [
    { name: "Home", hi: "होम", href: "/" },
    { name: "Courses", hi: "कोर्स", href: "/courses" },
    { name: "About", hi: "हमारे बारे में", href: "/about" },
    ...(GALLERY_IMAGES.length > 0 ? [{ name: "Gallery", hi: "गैलरी", href: "/#gallery" }] : []),
    { name: "Contact", hi: "संपर्क", href: "/contact" },
];

// Public site URL, used for metadata, sitemap and robots. Override with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://jetvau.com").replace(/\/$/, "");

export const COMPANY_INFO = {
    name: "JetVau Aerospace",
    location: "Jabalpur, Madhya Pradesh",
    locationHi: "जबलपुर, मध्य प्रदेश",
    // Street address was not supplied yet. Add it here and it shows on the contact page.
    address: "",
    phone: "+91 83413 41245",
    whatsapp: "918341341245", // country code + number, digits only
    email: "hello@jetvau.com",
    secondaryEmail: "jetvauaeerospace@gmail.com",
    privacyEmail: "hello@jetvau.com",
    hours: "Mon to Sun: 9:00 AM to 6:00 PM",
    hoursHi: "सोमवार से रविवार: सुबह 9:00 से शाम 6:00 बजे तक",
    mapsUrl:
        "https://www.google.com/maps/place/Jetvau+Aerospace+Pvt+Ltd/@23.4628457,79.8061835,16.75z/data=!4m6!3m5!1s0x39819559ca15741b:0xfa8fa0dfe48ce1c7!8m2!3d23.4631155!4d79.8087219!16s%2Fg%2F11_0r0tx0g",
    // Embed code of the Google Maps listing "Jetvau Aerospace Pvt Ltd"
    mapsEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.6841587148797!2d79.80614697483105!3d23.463115478867586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39819559ca15741b%3A0xfa8fa0dfe48ce1c7!2sJetvau%20Aerospace%20Pvt%20Ltd!5e1!3m2!1sen!2sus!4v1797618028449!5m2!1sen!2sus",
    // Social links were not supplied yet. An empty value hides that icon in the footer.
    socials: {
        instagram: "",
        linkedin: "",
        facebook: "",
    },
};

// Student accounts, sign-in and online payment are switched off. The site is informational and
// fees are arranged over WhatsApp. All of that code is still here. To bring it back, set
// NEXT_PUBLIC_ENABLE_ACCOUNTS=true on the frontend and ENABLE_ACCOUNTS=true on the backend, then redeploy.
export const ACCOUNTS_ENABLED = process.env.NEXT_PUBLIC_ENABLE_ACCOUNTS === "true";

export const PHONE_HREF = `tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`;
export const WHATSAPP_HREF = `https://wa.me/${COMPANY_INFO.whatsapp}`;

// The fee a student pays online when registering. Course prices are not shown on the site.
export const PRICE_LABEL = "Contact us for current prices";
export const PRICE_LABEL_HI = "मौजूदा कीमतों के लिए हमसे संपर्क करें";
export const OFFER_LABEL = "Contact now for the latest offers";
export const OFFER_LABEL_HI = "ताज़ा ऑफ़र के लिए अभी संपर्क करें";
export const EMI_NOTE = "EMI options available";
export const EMI_NOTE_HI = "EMI विकल्प उपलब्ध हैं";
export const TERMS_NOTE = "Terms and Conditions apply";
export const TERMS_NOTE_HI = "नियम और शर्तें लागू";

// Photos. The site publishes without photos until the company has its own (no photos from other
// companies). An empty value hides that photo, and nothing shows a placeholder.
// Put image files in frontend/public/images/ and set the path here, for example "/images/hero-drone.jpg".
export const HERO_IMAGE = "";
export const ABOUT_IMAGE = "";
