"use client";

import { ACCOUNTS_ENABLED, COMPANY_INFO, PHONE_HREF } from "@/lib/constants";
import { useLang } from "@/contexts/LanguageContext";

export function TermsContent() {
    const { tr } = useLang();
    const name = COMPANY_INFO.name;

    return (
        <div className="container py-16 max-w-3xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">{tr("Terms & Conditions", "नियम और शर्तें")}</h1>

            <div className="prose prose-gray max-w-none space-y-6">
                <p className="text-gray-600 leading-relaxed">{tr("Last updated: 13 December 2026", "अंतिम अपडेट: 13 दिसंबर 2026")}</p>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">{tr("1. Agreement to Terms", "1. शर्तों की स्वीकृति")}</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {tr(
                            `By accessing and using the services provided by ${name}, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.`,
                            `${name} द्वारा दी जाने वाली सेवाओं का उपयोग करके आप इन नियमों और शर्तों से बंधे रहने के लिए सहमत होते हैं। यदि आप इन शर्तों के किसी भी हिस्से से सहमत नहीं हैं, तो कृपया हमारी सेवाओं का उपयोग न करें।`
                        )}
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">{tr("2. Training Programs", "2. प्रशिक्षण कार्यक्रम")}</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {tr(
                            `All training programs offered by ${name} are subject to availability and may be modified or discontinued at any time. Course content, schedules, and instructors may change without prior notice. Certification is contingent upon successful completion of all required coursework and assessments as determined by DGCA guidelines.`,
                            `${name} द्वारा दिए जाने वाले सभी प्रशिक्षण कार्यक्रम उपलब्धता पर निर्भर हैं और किसी भी समय बदले या बंद किए जा सकते हैं। कोर्स की सामग्री, समय-सारणी और प्रशिक्षक बिना पूर्व सूचना के बदल सकते हैं। सर्टिफिकेशन DGCA के दिशानिर्देशों के अनुसार सभी आवश्यक पाठ्यक्रम और मूल्यांकन सफलतापूर्वक पूरे करने पर निर्भर है।`
                        )}
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">{tr("3. Registration & Payment", "3. पंजीकरण और भुगतान")}</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {ACCOUNTS_ENABLED
                            ? tr(
                                  `A seat is reserved when the registration fee is paid, and registration is confirmed only on receipt of that fee. The remaining course fee is paid as agreed with ${name} before training begins. EMI options are available. All fees are in Indian Rupees (INR). Online payments are processed by Razorpay.`,
                                  `पंजीकरण शुल्क जमा करने पर सीट आरक्षित होती है, और पंजीकरण तभी पक्का माना जाता है जब वह शुल्क मिल जाए। कोर्स की शेष फीस प्रशिक्षण शुरू होने से पहले ${name} के साथ तय अनुसार जमा करनी होगी। EMI विकल्प उपलब्ध हैं। सभी शुल्क भारतीय रुपये (INR) में हैं। ऑनलाइन भुगतान Razorpay के माध्यम से होते हैं।`
                              )
                            : tr(
                                  `Course fees and registration are arranged directly with ${name} admissions. A seat is confirmed only on receipt of the agreed fee, and the full course fee is paid as agreed before training begins. EMI options are available. All fees are in Indian Rupees (INR).`,
                                  `कोर्स की फीस और पंजीकरण सीधे ${name} की एडमिशन टीम के साथ तय होते हैं। सीट तभी पक्की मानी जाती है जब तय शुल्क मिल जाए, और पूरी कोर्स फीस प्रशिक्षण शुरू होने से पहले तय अनुसार जमा करनी होगी। EMI विकल्प उपलब्ध हैं। सभी शुल्क भारतीय रुपये (INR) में हैं।`
                              )}
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">{tr("4. Cancellation & Refund Policy", "4. रद्दीकरण और रिफंड नीति")}</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {tr(
                            "A fee once paid will not be refunded, except at the discretion of the management. The candidature will be cancelled, and the fee will not be refunded, in case of misbehavior, absence, or failure to pay the agreed amount before training begins.",
                            "एक बार जमा की गई फीस वापस नहीं की जाएगी, सिवाय प्रबंधन के विवेक पर। दुर्व्यवहार, अनुपस्थिति, या प्रशिक्षण शुरू होने से पहले तय राशि जमा न करने की स्थिति में उम्मीदवारी रद्द कर दी जाएगी और फीस वापस नहीं की जाएगी।"
                        )}
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">{tr("5. Code of Conduct", "5. आचार संहिता")}</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {tr(
                            `All students are expected to maintain professional conduct during training sessions. ${name} reserves the right to dismiss, without refund, any student who engages in unsafe, disruptive, or inappropriate behavior.`,
                            `सभी छात्रों से प्रशिक्षण सत्रों के दौरान पेशेवर आचरण की अपेक्षा की जाती है। असुरक्षित, बाधा डालने वाला या अनुचित व्यवहार करने वाले किसी भी छात्र को ${name} बिना रिफंड के निकालने का अधिकार रखता है।`
                        )}
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">{tr("6. Limitation of Liability", "6. दायित्व की सीमा")}</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {tr(
                            `${name} shall not be liable for any indirect, incidental, or consequential damages arising out of or in connection with the use of our training services. Our total liability shall not exceed the amount paid by the student for the specific course in question.`,
                            `हमारी प्रशिक्षण सेवाओं के उपयोग से या उनके संबंध में उत्पन्न किसी भी अप्रत्यक्ष, आकस्मिक या परिणामी नुकसान के लिए ${name} उत्तरदायी नहीं होगा। हमारा कुल दायित्व संबंधित कोर्स के लिए छात्र द्वारा दी गई राशि से अधिक नहीं होगा।`
                        )}
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">{tr("7. Contact Us", "7. हमसे संपर्क करें")}</h2>
                    <p className="text-gray-600 leading-relaxed">
                        {tr("If you have any questions about these Terms & Conditions, please contact us at", "इन नियमों और शर्तों के बारे में कोई सवाल हो तो कृपया हमें यहां संपर्क करें:")}{" "}
                        <a href={`mailto:${COMPANY_INFO.email}`} className="text-[var(--color-secondary)] hover:underline">
                            {COMPANY_INFO.email}
                        </a>{" "}
                        {tr("or call us at", "या कॉल करें:")}{" "}
                        <a href={PHONE_HREF} className="text-[var(--color-secondary)] hover:underline">
                            {COMPANY_INFO.phone}
                        </a>
                        .
                    </p>
                </section>
            </div>
        </div>
    );
}
