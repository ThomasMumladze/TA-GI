import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import type ReCAPTCHA from "react-google-recaptcha";

import {
    INITIAL_VALUES,
    MESSAGES,
    SUCCESS_MESSAGE_DURATION_MS,
    getRetryAfterMs,
    recordSubmission,
    validateContactForm,
} from "./contactForm.utils.ts";
import type { ContactFormErrors, ContactFormValues, SubmitStatus } from "./contactForm.utils.ts";

const msToSeconds = (ms: number) => Math.ceil(ms / 1000);

export const useContactForm = () => {
    const recaptchaRef = useRef<ReCAPTCHA>(null);

    const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
    const [errors, setErrors] = useState<ContactFormErrors>({});
    const [captchaToken, setCaptchaToken] = useState<string | null>(null);
    const [isSending, setIsSending] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<SubmitStatus | null>(null);
    const [retryAfter, setRetryAfter] = useState(0); // seconds

    const isRateLimited = retryAfter > 0;

    // Restore the limit state after a page reload
    useEffect(() => {
        setRetryAfter(msToSeconds(getRetryAfterMs()));
    }, []);

    // Countdown while the limit is active
    useEffect(() => {
        if (!isRateLimited) return;

        const id = setInterval(() => {
            setRetryAfter(msToSeconds(getRetryAfterMs()));
        }, 1000);

        return () => clearInterval(id);
    }, [isRateLimited]);

    useEffect(() => {
        if (submitStatus?.type !== "success") return;

        const id = setTimeout(() => setSubmitStatus(null), SUCCESS_MESSAGE_DURATION_MS);

        return () => clearTimeout(id);
    }, [submitStatus]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setValues((prev: any) => ({ ...prev, [name]: value }));
        setErrors((prev: any) => (prev[name as keyof ContactFormValues] ? { ...prev, [name]: undefined } : prev));
    };

    const handleCaptchaChange = (token: string | null) => {
        setCaptchaToken(token);

        if (token) {
            setErrors((prev: any) => ({ ...prev, captcha: undefined }));
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isSending) return;

        // 1. Rate limit
        const retryMs = getRetryAfterMs();
        if (retryMs > 0) {
            const seconds = msToSeconds(retryMs);
            setRetryAfter(seconds);
            setSubmitStatus({ type: "error", message: MESSAGES.rateLimited(seconds) });
            return;
        }

        // 2. Validation (including captcha)
        const validationErrors = validateContactForm(values, captchaToken);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        // 3. Send
        setIsSending(true);
        setSubmitStatus(null);

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    name: values.name.trim(),
                    phone: values.phone.trim(),
                    email: values.email.trim(),
                    service: values.service,
                    message: values.message.trim(),
                    "g-recaptcha-response": captchaToken,
                },
                { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
            );

            recordSubmission();
            setRetryAfter(msToSeconds(getRetryAfterMs()));
            setValues(INITIAL_VALUES);
            setSubmitStatus({ type: "success", message: MESSAGES.success });
        } catch (error) {
            console.error("Email sending failed:", error);
            setSubmitStatus({ type: "error", message: MESSAGES.sendFailed });
        } finally {
            setIsSending(false);

            // reCAPTCHA tokens are single-use, so always reset after an attempt
            recaptchaRef.current?.reset();
            setCaptchaToken(null);
        }
    };

    return {
        values,
        errors,
        submitStatus,
        isSending,
        isRateLimited,
        retryAfter,
        recaptchaRef,
        handleChange,
        handleCaptchaChange,
        handleSubmit,
    };
};
