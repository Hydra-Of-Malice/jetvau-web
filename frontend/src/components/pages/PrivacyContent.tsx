"use client";

import { COMPANY_INFO } from "@/lib/constants";
import { useLang } from "@/contexts/LanguageContext";

export function PrivacyContent() {
    const { tr } = useLang();

    return (
        <div className="min-h-screen bg-white py-12">
            <div className="container max-w-3xl">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">{tr("Privacy Policy", "गोपनीयता नीति")}</h1>

                <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
                    <p>{tr("Last updated: 13 December 2026", "अंतिम अपडेट: 13 दिसंबर 2026")}</p>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">{tr("1. Information We Collect", "1. हम कौन-सी जानकारी लेते हैं")}</h2>
                        <p>
                            {tr(
                                "We collect information you provide directly to us, such as when you fill out a form, request information, or contact us. This may include your name, email address, phone number, and any other information you choose to provide.",
                                "हम वह जानकारी लेते हैं जो आप सीधे हमें देते हैं, जैसे फॉर्म भरते समय, जानकारी मांगते समय या हमसे संपर्क करते समय। इसमें आपका नाम, ईमेल पता, फोन नंबर और कोई भी अन्य जानकारी शामिल हो सकती है जो आप देना चाहें।"
                            )}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">{tr("2. How We Use Your Information", "2. हम आपकी जानकारी का उपयोग कैसे करते हैं")}</h2>
                        <p>
                            {tr(
                                "We use the information we collect to provide, maintain, and improve our services, to respond to your comments and questions, and to send you related information including confirmations, invoices, and updates.",
                                "हम ली गई जानकारी का उपयोग अपनी सेवाएं देने, चलाने और बेहतर बनाने, आपके सवालों और टिप्पणियों का जवाब देने, और पुष्टि, बिल और अपडेट जैसी संबंधित जानकारी भेजने के लिए करते हैं।"
                            )}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">{tr("3. Data Security", "3. डेटा की सुरक्षा")}</h2>
                        <p>
                            {tr(
                                "We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.",
                                "हम आपकी जानकारी को खोने, चोरी, दुरुपयोग और अनधिकृत पहुंच, प्रकटीकरण, बदलाव और नष्ट होने से बचाने के लिए उचित उपाय करते हैं।"
                            )}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">{tr("4. Contact Us", "4. हमसे संपर्क करें")}</h2>
                        <p>
                            {tr(
                                "If you have any questions about this Privacy Policy, please contact us at",
                                "इस गोपनीयता नीति के बारे में कोई सवाल हो तो कृपया हमें यहां संपर्क करें:"
                            )}{" "}
                            <a href={`mailto:${COMPANY_INFO.privacyEmail}`} className="text-blue-600 hover:underline">
                                {COMPANY_INFO.privacyEmail}
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
