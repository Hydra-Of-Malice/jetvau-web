export const NAV_LINKS = [
    { name: "Home", hi: "होम", href: "/" },
    { name: "Courses", hi: "कोर्स", href: "/courses" },
    { name: "About", hi: "हमारे बारे में", href: "/about" },
    { name: "Contact", hi: "संपर्क", href: "/contact" },
];

// Public site URL, used for metadata, sitemap and robots. Override with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://jetvau.com").replace(/\/$/, "");

export const COMPANY_INFO = {
    name: "JetVau Aerospace",
    location: "Jabalpur, Madhya Pradesh",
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
    mapsEmbedUrl: "https://maps.google.com/maps?q=23.4631155,79.8087219&z=16&output=embed",
    // Social links were not supplied yet. An empty value hides that icon in the footer.
    socials: {
        instagram: "",
        linkedin: "",
        facebook: "",
    },
};

export const PHONE_HREF = `tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`;
export const WHATSAPP_HREF = `https://wa.me/${COMPANY_INFO.whatsapp}`;

// The fee a student pays online when registering. Course prices are not shown on the site.
export const PRICE_LABEL = "Contact for the current prices";
export const PRICE_LABEL_HI = "मौजूदा कीमतों के लिए संपर्क करें";
export const OFFER_LABEL = "Contact now for latest offers";
export const OFFER_LABEL_HI = "ताज़ा ऑफ़र के लिए अभी संपर्क करें";
export const EMI_NOTE = "EMI options available";
export const EMI_NOTE_HI = "EMI विकल्प उपलब्ध हैं";
