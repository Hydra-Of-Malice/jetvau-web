// Course text comes from the database in English. This is the Hindi for each English line.
// Use it as: tr(text, hiCourse(text)). A line that is not listed here (for example one an admin
// has just edited, or a new course) shows in English until its Hindi is added below.
const HI: Record<string, string> = {
    // Categories
    Certification: "सर्टिफिकेशन",
    Specialization: "स्पेशलाइज़ेशन",

    // Durations
    "5 to 6 days": "5 से 6 दिन",

    // Remote Pilot Certificate (RPC)
    "Remote Pilot Certificate (RPC)": "रिमोट पायलट सर्टिफिकेट (RPC)",
    "DGCA-aligned training for the Remote Pilot Certificate (RPC), valid for 10 years, with classroom theory, simulator flying and practical flying at our Jabalpur training center.":
        "रिमोट पायलट सर्टिफिकेट (RPC) के लिए DGCA के अनुरूप प्रशिक्षण, जो 10 साल तक वैध है। हमारे जबलपुर प्रशिक्षण केंद्र में क्लासरूम थ्योरी, सिम्युलेटर फ्लाइंग और प्रैक्टिकल फ्लाइंग।",
    "DGCA Remote Pilot Certificate, valid for 10 years": "DGCA रिमोट पायलट सर्टिफिकेट, 10 साल तक वैध",
    "Theory, simulator and practical flying": "थ्योरी, सिम्युलेटर और प्रैक्टिकल फ्लाइंग",
    "DGCA-aligned curriculum": "DGCA के अनुरूप पाठ्यक्रम",
    // Older wording, kept so the Hindi still shows if the database has not been updated yet
    "DGCA aligned training for the Remote Pilot Certificate (RPC), valid for 10 years, with classroom theory, simulator flying and practical flying at our Jabalpur training center.":
        "रिमोट पायलट सर्टिफिकेट (RPC) के लिए DGCA के अनुरूप प्रशिक्षण, जो 10 साल तक वैध है। हमारे जबलपुर प्रशिक्षण केंद्र में क्लासरूम थ्योरी, सिम्युलेटर फ्लाइंग और प्रैक्टिकल फ्लाइंग।",
    "DGCA aligned curriculum": "DGCA के अनुरूप पाठ्यक्रम",

    // Drone Assembly
    "Drone Assembly": "ड्रोन असेंबली",
    "Learn how drones are built, with practical assembly and setup sessions at our Jabalpur training center.":
        "जानें कि ड्रोन कैसे बनते हैं। हमारे जबलपुर प्रशिक्षण केंद्र में प्रैक्टिकल असेंबली और सेटअप सेशन।",
    "Drone anatomy, electronics and propulsion": "ड्रोन की बनावट, इलेक्ट्रॉनिक्स और प्रोपल्शन",
    "Mechanical components and integration": "यांत्रिक पुर्जे और इंटीग्रेशन",
    "Hands-on assembly and setup": "प्रैक्टिकल असेंबली और सेटअप",

    // Agriculture
    "Agriculture Drone Training": "कृषि ड्रोन प्रशिक्षण",
    "Hands-on training in operating drones for agriculture work, taught at our Jabalpur training center.":
        "कृषि कार्यों के लिए ड्रोन चलाने का प्रैक्टिकल प्रशिक्षण, हमारे जबलपुर प्रशिक्षण केंद्र में।",
    "Agricultural drone anatomy": "कृषि ड्रोन की बनावट",
    "Indian crops and varieties": "भारतीय फसलें और उनकी किस्में",
    "Crop-specific spraying techniques": "फसल के अनुसार छिड़काव की तकनीकें",
    "Crop monitoring": "फसल की निगरानी",

    // Instructor Viva Guidance Program
    "Instructor Viva Guidance Program": "इंस्ट्रक्टर वाइवा गाइडेंस प्रोग्राम",
    "Guidance from our instructors to prepare for the viva (oral assessment) at our Jabalpur training center.":
        "वाइवा (मौखिक मूल्यांकन) की तैयारी के लिए हमारे प्रशिक्षकों का मार्गदर्शन, हमारे जबलपुर प्रशिक्षण केंद्र में।",
    "Guidance from our instructors to prepare for the viva (oral assessment), at our Jabalpur training center.":
        "वाइवा (मौखिक मूल्यांकन) की तैयारी के लिए हमारे प्रशिक्षकों का मार्गदर्शन, हमारे जबलपुर प्रशिक्षण केंद्र में।",
    "Instructor-led viva guidance": "प्रशिक्षकों द्वारा वाइवा गाइडेंस",
    "Preparation with experienced instructors": "अनुभवी प्रशिक्षकों के साथ तैयारी",

    // FPV
    "FPV Drone Training": "FPV ड्रोन प्रशिक्षण",
    "Learn to fly first-person-view (FPV) drones with practical flying sessions at our Jabalpur training center.":
        "हमारे जबलपुर प्रशिक्षण केंद्र में प्रैक्टिकल फ्लाइंग सेशन के साथ फर्स्ट-पर्सन-व्यू (FPV) ड्रोन उड़ाना सीखें।",
    "Practical FPV flying sessions": "प्रैक्टिकल FPV फ्लाइंग सेशन",
    "Hands-on training at our Jabalpur center": "हमारे जबलपुर केंद्र में प्रैक्टिकल प्रशिक्षण",

    // School workshops and lab setup
    "School Workshops and Drone Lab Setup": "स्कूल वर्कशॉप और ड्रोन लैब सेटअप",
    "Drone workshops for schools and help with setting up a drone lab, from our Jabalpur training center.":
        "स्कूलों के लिए ड्रोन वर्कशॉप और ड्रोन लैब स्थापित करने में सहायता, हमारे जबलपुर प्रशिक्षण केंद्र की ओर से।",
    "Drone workshops for schools, and help with setting up a drone lab, from our Jabalpur training center.":
        "स्कूलों के लिए ड्रोन वर्कशॉप और ड्रोन लैब स्थापित करने में सहायता, हमारे जबलपुर प्रशिक्षण केंद्र की ओर से।",
    "Drone workshops for schools": "स्कूलों के लिए ड्रोन वर्कशॉप",
    "Drone lab setup": "ड्रोन लैब सेटअप",
    "Hands-on sessions for students": "छात्रों के लिए प्रैक्टिकल सेशन",
};

/** The Hindi for a line of course text, or the English line itself if there is no Hindi yet. */
export function hiCourse(en: string): string {
    return HI[en] ?? en;
}
