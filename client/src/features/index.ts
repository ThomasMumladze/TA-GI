import { useContactForm } from "./contact/useContactForm";

import {
    INITIAL_VALUES,
    MESSAGES,
    getRetryAfterMs,
    recordSubmission,
    validateContactForm,
} from "./contact/contactForm.utils";

export const CONTACT_FORM = {
    useContactForm,
    INITIAL_VALUES,
    MESSAGES,
    getRetryAfterMs,
    recordSubmission,
    validateContactForm,
};
