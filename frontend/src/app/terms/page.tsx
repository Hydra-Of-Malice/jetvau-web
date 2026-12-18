import { ACCOUNTS_ENABLED, COMPANY_INFO, PHONE_HREF } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms & Conditions | JetVau Aerospace",
    description: "Terms and conditions for JetVau Aerospace training services.",
};

export default function TermsPage() {
    return (
        <div className="container py-16 max-w-3xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
                Terms &amp; Conditions
            </h1>

            <div className="prose prose-gray max-w-none space-y-6">
                <p className="text-gray-600 leading-relaxed">
                    Last updated: 13 December 2026
                </p>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                        1. Agreement to Terms
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        By accessing and using the services provided by {COMPANY_INFO.name},
                        you agree to be bound by these Terms and Conditions. If you do not
                        agree with any part of these terms, please do not use our services.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                        2. Training Programs
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        All training programs offered by {COMPANY_INFO.name} are subject to
                        availability and may be modified or discontinued at any time. Course
                        content, schedules, and instructors may change without prior notice.
                        Certification is contingent upon successful completion of all required
                        coursework and assessments as determined by DGCA guidelines.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                        3. Registration &amp; Payment
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        {ACCOUNTS_ENABLED ? (
                            <>
                                A seat is reserved when the registration fee is paid, and
                                registration is confirmed only on receipt of that fee. The remaining
                                course fee is paid as agreed with {COMPANY_INFO.name} before training
                                begins. EMI options are available. All fees are in Indian Rupees
                                (INR). Online payments are processed by Razorpay.
                            </>
                        ) : (
                            <>
                                Course fees and registration are arranged directly with{" "}
                                {COMPANY_INFO.name} admissions. A seat is confirmed only on receipt
                                of the agreed fee, and the full course fee is paid as agreed before
                                training begins. EMI options are available. All fees are in Indian
                                Rupees (INR).
                            </>
                        )}
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                        4. Cancellation &amp; Refund Policy
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        Fee once paid will not be refunded, except at the discretion of the
                        management. The candidature will be cancelled, and the fee will not be
                        refunded, in case of misbehavior, absence, or not paying the agreed
                        amount before training begins.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                        5. Code of Conduct
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        All students are expected to maintain professional conduct during
                        training sessions. {COMPANY_INFO.name} reserves the right to dismiss
                        any student who engages in unsafe, disruptive, or inappropriate
                        behavior without refund.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                        6. Limitation of Liability
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        {COMPANY_INFO.name} shall not be liable for any indirect, incidental,
                        or consequential damages arising out of or in connection with the use
                        of our training services. Our total liability shall not exceed the
                        amount paid by the student for the specific course in question.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-gray-800 mb-3">
                        7. Contact Us
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        If you have any questions about these Terms &amp; Conditions, please
                        contact us at{" "}
                        <a
                            href={`mailto:${COMPANY_INFO.email}`}
                            className="text-[var(--color-secondary)] hover:underline"
                        >
                            {COMPANY_INFO.email}
                        </a>{" "}
                        or call us at{" "}
                        <a
                            href={PHONE_HREF}
                            className="text-[var(--color-secondary)] hover:underline"
                        >
                            {COMPANY_INFO.phone}
                        </a>
                        .
                    </p>
                </section>
            </div>
        </div>
    );
}
