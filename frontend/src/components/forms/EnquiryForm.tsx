"use client";

import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/Button";
import { apiGet, apiPost } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useLang } from "@/contexts/LanguageContext";
import { hiCourse } from "@/lib/courseHi";

type FormData = {
    name: string;
    phone: string;
    email: string;
    course: string;
    message?: string;
};

interface CourseOption {
    _id: string;
    title: string;
}

const inputClass =
    "w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none transition-colors";

export function EnquiryForm({ className }: { className?: string }) {
    const { lang, tr } = useLang();
    const formSchema = useMemo(
        () =>
            z.object({
                name: z.string().trim().min(2, tr("Name must be at least 2 characters", "नाम कम से कम 2 अक्षर का होना चाहिए")).max(100, tr("Name is too long", "नाम बहुत लंबा है")),
                phone: z.string().trim().regex(/^\d{10}$/, tr("Phone number must be 10 digits", "फोन नंबर 10 अंकों का होना चाहिए")),
                email: z.string().trim().email(tr("Invalid email address", "ईमेल पता सही नहीं है")),
                course: z.string().min(1, tr("Please select a course", "कृपया कोर्स चुनें")),
                message: z.string().max(2000, tr("Message is too long", "संदेश बहुत लंबा है")).optional(),
            }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [lang]
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [courses, setCourses] = useState<CourseOption[]>([]);

    useEffect(() => {
        apiGet("/courses")
            .then((data) => setCourses(data.courses || []))
            .catch(() => { });
    }, []);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        setSubmitError("");
        try {
            await apiPost("/enquiries", data);
            setIsSuccess(true);
            reset();
        } catch (error) {
            setSubmitError(
                error instanceof Error && error.message
                    ? error.message
                    : tr("Failed to submit enquiry. Please try again.", "पूछताछ भेजी नहीं जा सकी। कृपया दोबारा प्रयास करें।")
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div role="status" className={cn("bg-green-50 p-6 rounded-lg border border-green-200 text-center", className)}>
                <h3 className="text-xl font-bold text-green-800 mb-2">{tr("Thank you", "धन्यवाद")}</h3>
                <p className="text-green-700">
                    {tr(
                        "We have received your enquiry. Our admissions team will contact you shortly.",
                        "हमें आपकी पूछताछ मिल गई है। हमारी एडमिशन टीम जल्द ही आपसे संपर्क करेगी।"
                    )}
                </p>
                <Button
                    variant="outline"
                    className="mt-4 border-green-600 text-green-800 hover:bg-green-100 hover:text-green-900"
                    onClick={() => setIsSuccess(false)}
                >
                    {tr("Send another enquiry", "एक और पूछताछ भेजें")}
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("space-y-4 bg-white p-6 rounded-xl shadow-md border border-slate-100", className)}>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{tr("Enquire now", "अभी पूछताछ करें")}</h3>

            <div>
                <label htmlFor="enquiry-name" className="block text-sm font-medium text-slate-700 mb-1">{tr("Full name", "पूरा नाम")}</label>
                <input
                    id="enquiry-name"
                    {...register("name")}
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    className={cn(inputClass, errors.name ? "border-red-500" : "border-slate-300")}
                    placeholder={tr("Your name", "आपका नाम")}
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
            </div>

            <div>
                <label htmlFor="enquiry-phone" className="block text-sm font-medium text-slate-700 mb-1">{tr("Phone number", "फोन नंबर")}</label>
                <input
                    id="enquiry-phone"
                    {...register("phone")}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    aria-invalid={!!errors.phone}
                    className={cn(inputClass, errors.phone ? "border-red-500" : "border-slate-300")}
                    placeholder={tr("10-digit mobile number", "10 अंकों का मोबाइल नंबर")}
                />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
            </div>

            <div>
                <label htmlFor="enquiry-email" className="block text-sm font-medium text-slate-700 mb-1">{tr("Email address", "ईमेल पता")}</label>
                <input
                    id="enquiry-email"
                    {...register("email")}
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className={cn(inputClass, errors.email ? "border-red-500" : "border-slate-300")}
                    placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
            </div>

            <div>
                <label htmlFor="enquiry-course" className="block text-sm font-medium text-slate-700 mb-1">{tr("Course", "कोर्स")}</label>
                <select
                    id="enquiry-course"
                    {...register("course")}
                    aria-invalid={!!errors.course}
                    className={cn(inputClass, "bg-white", errors.course ? "border-red-500" : "border-slate-300")}
                >
                    <option value="">{tr("Choose a course", "कोर्स चुनें")}</option>
                    {courses.map((c) => (
                        <option key={c._id} value={c.title}>{tr(c.title, hiCourse(c.title))}</option>
                    ))}
                    <option value="Not sure yet">{tr("Not sure yet", "अभी तय नहीं")}</option>
                </select>
                {errors.course && <p className="text-xs text-red-600 mt-1">{errors.course.message}</p>}
            </div>

            <div>
                <label htmlFor="enquiry-message" className="block text-sm font-medium text-slate-700 mb-1">{tr("Message (optional)", "संदेश (वैकल्पिक)")}</label>
                <textarea
                    id="enquiry-message"
                    {...register("message")}
                    className={cn(inputClass, "border-slate-300 h-24")}
                    placeholder={tr("Your question", "आपका प्रश्न")}
                />
                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
            </div>

            {submitError && (
                <p role="alert" className="text-sm text-red-600">{submitError}</p>
            )}

            <Button type="submit" className="w-full" isLoading={isSubmitting}>
                {isSubmitting ? tr("Sending", "भेज रहे हैं") : tr("Send enquiry", "पूछताछ भेजें")}
            </Button>

            <p className="text-xs text-slate-500 text-center mt-2">
                {tr("We only use your details to reply to this enquiry.", "हम आपकी जानकारी का उपयोग केवल इस पूछताछ का जवाब देने के लिए करते हैं।")}
            </p>
        </form>
    );
}
