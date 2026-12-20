// ---------- Types ----------

export interface ContactFormValues {
    name: string;
    phone: string;
    email: string;
    service: string;
    message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues | "captcha", string>>;

export interface SubmitStatus {
    type: "success" | "error";
    message: string;
}

// ---------- Constants ----------

export const SUCCESS_MESSAGE_DURATION_MS = 5000;

export const SERVICE_OPTIONS = [
    "სახლებისა და ბინების დასუფთავება",
    "ოფისების დასუფთავება",
    "კომერციული ფართების დასუფთავება",
    "გენერალური დასუფთავება",
    "რემონტის შემდგომი დასუფთავება",
    "სამრეწველო დასუფთავება",
] as const;

export const INITIAL_VALUES: ContactFormValues = {
    name: "",
    phone: "",
    email: "",
    service: SERVICE_OPTIONS[0],
    message: "",
};

export const FIELD_LIMITS = {
    nameMin: 2,
    nameMax: 100,
    phoneMax: 20,
    emailMax: 254,
    messageMax: 3000,
} as const;

// Converts seconds to a "1 საათი 25 წუთი" style label (rounded up to whole minutes)
export const formatWaitTime = (totalSeconds: number): string => {
    const totalMinutes = Math.max(1, Math.ceil(totalSeconds / 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    const parts: string[] = [];
    if (hours > 0) parts.push(`${hours} საათი`);
    if (minutes > 0) parts.push(`${minutes} წუთი`);

    return parts.join(" ");
};

// Submit status messages shown under the form
export const MESSAGES = {
    success: "შეტყობინება წარმატებით გაიგზავნა!",
    sendFailed: "შეტყობინების გაგზავნა ვერ მოხერხდა. სცადეთ თავიდან.",
    rateLimited: (seconds: number) => `შეტყობინებები ძალიან ხშირად იგზავნება. დარჩენილი დრო: ${formatWaitTime(seconds)}.`,
};

// ---------- Validation ----------

// Optional +995 prefix, then a Georgian mobile number: 9 digits starting with 5
const PHONE_REGEX = /^(?:\+?995)?5\d{8}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateContactForm = (values: ContactFormValues, captchaToken: string | null): ContactFormErrors => {
    const errors: ContactFormErrors = {};

    const name = values.name.trim();
    if (!name) {
        errors.name = "მიუთითოთ სახელი";
    } else if (name.length < FIELD_LIMITS.nameMin) {
        errors.name = `სახელუ უნდა შეიცავდეს ${FIELD_LIMITS.nameMin} სიმბოლოს.`;
    } else if (name.length > FIELD_LIMITS.nameMax) {
        errors.name = `სახელი არ უნდა აღემატებოდეს ${FIELD_LIMITS.nameMax} სიმბოლოს.`;
    }

    // Strip spaces, dashes and parentheses before checking the format
    const phone = values.phone.replace(/[\s\-()]/g, "");
    if (!phone) {
        errors.phone = "მიუთითოთ ტელეფონის ნომერი.";
    } else if (!PHONE_REGEX.test(phone)) {
        errors.phone = "არასწორი ტელეფონის ნომერი (e.g. 5XX XX XX XX).";
    }

    // Email is optional, but must be valid when provided
    const email = values.email.trim();
    if (email && (email.length > FIELD_LIMITS.emailMax || !EMAIL_REGEX.test(email))) {
        errors.email = "არასწორი ელ.ფოსტა";
    }

    if (!(SERVICE_OPTIONS as readonly string[]).includes(values.service)) {
        errors.service = "აირჩიეთ ვალიდური სერვისი.";
    }

    if (!values.message) errors.message = "შეიყვანეთ შეტყობინება";

    if (values.message.length < 30) errors.message = "მინიმუმ 30 სიმბოლო";

    if (values.message.length > FIELD_LIMITS.messageMax) {
        errors.message = `შეტყობიენბა არ უნდა აღემატებოდეს  ${FIELD_LIMITS.messageMax} სიმბოლოს.`;
    }

    if (!captchaToken) {
        errors.captcha = "დაადასტურეთ რომ არ ხართ ბოტი";
    }

    return errors;
};

// ---------- Client-side rate limit ----------
// NOTE: localStorage can be cleared by the user, so this only protects against
// accidental double submits and casual spam. Real protection = reCAPTCHA + EmailJS dashboard settings.

const STORAGE_KEY = "contact_form_submissions";
const COOLDOWN_MS = 60 * 1000; // minimum gap between two submissions
const WINDOW_MS = 60 * 60 * 1000; // sliding window
const MAX_PER_WINDOW = 3; // max submissions inside the window

const readTimestamps = (): number[] => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed: unknown = raw ? JSON.parse(raw) : [];

        if (!Array.isArray(parsed)) return [];

        const now = Date.now();
        return parsed.filter((t): t is number => typeof t === "number" && now - t < WINDOW_MS);
    } catch {
        return [];
    }
};

/** Returns how many milliseconds the user still has to wait (0 = can submit). */
export const getRetryAfterMs = (): number => {
    const timestamps = readTimestamps();
    if (timestamps.length === 0) return 0;

    const now = Date.now();

    const cooldownLeft = Math.max(0, Math.max(...timestamps) + COOLDOWN_MS - now);
    const windowLeft = timestamps.length >= MAX_PER_WINDOW ? Math.max(0, Math.min(...timestamps) + WINDOW_MS - now) : 0;

    return Math.max(cooldownLeft, windowLeft);
};

export const recordSubmission = (): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...readTimestamps(), Date.now()]));
    } catch {
        // Storage unavailable (private mode, quota) - ignore
    }
};
