import ReCAPTCHA from "react-google-recaptcha";
import { Phone, Mail, MapPinned, Clock, Send } from "lucide-react";

import { useContactForm } from "../features/contact/useContactForm";
import { FIELD_LIMITS, SERVICE_OPTIONS, formatWaitTime } from "../features/contact/contactForm.utils";

const Contact = () => {
    const {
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
    } = useContactForm();

    const isDisabled = isSending || isRateLimited;

    return (
        <section className="contact">
            <div className="contact--body">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <div className="contact-info__card">
                            <h3 className="contact-info__title">საკონტაქტო ინფორმაცია</h3>

                            <div className="contact-info__list">
                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <Phone />
                                    </div>

                                    <div className="contact-info__content">
                                        <span className="contact-info__label">ტელეფონის ნომერი</span>

                                        <a href="tel:+995322000000" className="contact-info__value">
                                            +995 (32) 2XX XX XX
                                        </a>
                                    </div>
                                </div>

                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <Mail />
                                    </div>

                                    <div className="contact-info__content">
                                        <span className="contact-info__label">ელექტრონული ფოსტა</span>

                                        <a href="mailto:tagiclean.company@gmail.com" className="contact-info__value">
                                            tagiclean.company@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <MapPinned />
                                    </div>

                                    <div className="contact-info__content">
                                        <span className="contact-info__label">მისამართი</span>

                                        <p className="contact-info__value">თბილისი, საქართველო</p>
                                    </div>
                                </div>

                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <Clock />
                                    </div>

                                    <div className="contact-info__content">
                                        <span className="contact-info__label">სამუშაო საათები</span>

                                        <p className="contact-info__value">ორშაბათი - კვირა: 09:00 - 20:00</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form">
                        <div className="contact-form__card">
                            <form className="contact-form__form" onSubmit={handleSubmit} noValidate>
                                <h3 className="contact-form__title">გამოგვიგზავნეთ შეტყობინება</h3>

                                <div className="contact-form__row">
                                    <div className="contact-form__field">
                                        <label htmlFor="contact-name" className="contact-form__label">
                                            სახელი *
                                        </label>

                                        <input
                                            id="contact-name"
                                            type="text"
                                            name="name"
                                            value={values.name}
                                            onChange={handleChange}
                                            placeholder="თქვენი სახელი"
                                            className="contact-form__input"
                                            maxLength={FIELD_LIMITS.nameMax}
                                            aria-invalid={!!errors.name}
                                            aria-describedby={errors.name ? "contact-name-error" : undefined}
                                        />

                                        {errors.name && (
                                            <span id="contact-name-error" className="contact-form__error">
                                                {errors.name}
                                            </span>
                                        )}
                                    </div>

                                    <div className="contact-form__field">
                                        <label htmlFor="contact-phone" className="contact-form__label">
                                            ტელეფონი *
                                        </label>

                                        <input
                                            id="contact-phone"
                                            type="tel"
                                            name="phone"
                                            value={values.phone}
                                            onChange={handleChange}
                                            placeholder="5XX XX XX XX"
                                            className="contact-form__input"
                                            maxLength={FIELD_LIMITS.phoneMax}
                                            aria-invalid={!!errors.phone}
                                            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                                        />

                                        {errors.phone && (
                                            <span id="contact-phone-error" className="contact-form__error">
                                                {errors.phone}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="contact-form__row">
                                    <div className="contact-form__field">
                                        <label htmlFor="contact-email" className="contact-form__label">
                                            ელფოსტა
                                        </label>

                                        <input
                                            id="contact-email"
                                            type="email"
                                            name="email"
                                            value={values.email}
                                            onChange={handleChange}
                                            placeholder="name@example.com"
                                            className="contact-form__input"
                                            maxLength={FIELD_LIMITS.emailMax}
                                            aria-invalid={!!errors.email}
                                            aria-describedby={errors.email ? "contact-email-error" : undefined}
                                        />

                                        {errors.email && (
                                            <span id="contact-email-error" className="contact-form__error">
                                                {errors.email}
                                            </span>
                                        )}
                                    </div>

                                    <div className="contact-form__field">
                                        <label htmlFor="contact-service" className="contact-form__label">
                                            მომსახურების ტიპი
                                        </label>

                                        <select
                                            id="contact-service"
                                            name="service"
                                            value={values.service}
                                            onChange={handleChange}
                                            className="contact-form__input contact-form__select"
                                            aria-invalid={!!errors.service}
                                        >
                                            {SERVICE_OPTIONS.map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </select>

                                        {errors.service && <span className="contact-form__error">{errors.service}</span>}
                                    </div>
                                </div>

                                <div className="contact-form__field">
                                    <label htmlFor="contact-message" className="contact-form__label">
                                        შეტყობინება
                                    </label>

                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        value={values.message}
                                        onChange={handleChange}
                                        rows={4}
                                        placeholder="დამატებითი დეტალები ან შეკითხვები..."
                                        className="contact-form__textarea"
                                        maxLength={FIELD_LIMITS.messageMax}
                                        aria-invalid={!!errors.message}
                                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                                    />

                                    {errors.message && (
                                        <span id="contact-message-error" className="contact-form__error">
                                            {errors.message}
                                        </span>
                                    )}
                                </div>

                                <div className="contact-form__field contact-form__captcha">
                                    <ReCAPTCHA
                                        ref={recaptchaRef}
                                        sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                                        onChange={handleCaptchaChange}
                                        hl="ka"
                                    />

                                    {errors.captcha && <span className="contact-form__error">{errors.captcha}</span>}
                                </div>

                                {submitStatus && (
                                    <div
                                        className={`contact-form__status contact-form__status--${submitStatus.type}`}
                                        role="status"
                                    >
                                        {submitStatus.message}
                                    </div>
                                )}

                                <button type="submit" className="contact-form__submit" disabled={isDisabled}>
                                    {isSending ? (
                                        "იგზავნება..."
                                    ) : isRateLimited ? (
                                        `დაელოდეთ: ${formatWaitTime(retryAfter)}`
                                    ) : (
                                        <>
                                            <Send />
                                            შეტყობინების გაგზავნა
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
