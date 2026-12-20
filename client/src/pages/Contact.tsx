import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Phone, Mail, MapPinned, Clock, Send } from "lucide-react";

const Contact = () => {
    const formRef = useRef<HTMLFormElement>(null);

    const [isSending, setIsSending] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formRef.current || isSending) return;

        setIsSending(true);
        setSubmitStatus(null);

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                },
            );

            formRef.current.reset();

            setSubmitStatus({
                type: "success",
                message: "შეტყობინება წარმატებით გაიგზავნა!",
            });
        } catch (error) {
            console.error("Email sending failed:", error);

            setSubmitStatus({
                type: "error",
                message: "შეტყობინების გაგზავნა ვერ მოხერხდა. სცადეთ თავიდან.",
            });
        } finally {
            setIsSending(false);
        }
    };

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
                            <form ref={formRef} className="contact-form__form" onSubmit={handleSubmit}>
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
                                            placeholder="თქვენი სახელი"
                                            className="contact-form__input"
                                            required
                                            maxLength={100}
                                        />
                                    </div>

                                    <div className="contact-form__field">
                                        <label htmlFor="contact-phone" className="contact-form__label">
                                            ტელეფონი *
                                        </label>

                                        <input
                                            id="contact-phone"
                                            type="tel"
                                            name="phone"
                                            placeholder="5XX XX XX XX"
                                            className="contact-form__input"
                                            required
                                            maxLength={20}
                                        />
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
                                            placeholder="name@example.com"
                                            className="contact-form__input"
                                            maxLength={254}
                                        />
                                    </div>

                                    <div className="contact-form__field">
                                        <label htmlFor="contact-service" className="contact-form__label">
                                            მომსახურების ტიპი
                                        </label>

                                        <select
                                            id="contact-service"
                                            name="service"
                                            className="contact-form__input contact-form__select"
                                            defaultValue="სახლებისა და ბინების დასუფთავება"
                                        >
                                            <option value="სახლებისა და ბინების დასუფთავება">
                                                სახლებისა და ბინების დასუფთავება
                                            </option>

                                            <option value="ოფისების დასუფთავება">ოფისების დასუფთავება</option>

                                            <option value="კომერციული ფართების დასუფთავება">
                                                კომერციული ფართების დასუფთავება
                                            </option>

                                            <option value="გენერალური დასუფთავება">გენერალური დასუფთავება</option>

                                            <option value="რემონტის შემდგომი დასუფთავება">
                                                რემონტის შემდგომი დასუფთავება
                                            </option>

                                            <option value="სამრეწველო დასუფთავება">სამრეწველო დასუფთავება</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="contact-form__field">
                                    <label htmlFor="contact-message" className="contact-form__label">
                                        შეტყობინება
                                    </label>

                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={4}
                                        placeholder="დამატებითი დეტალები ან შეკითხვები..."
                                        className="contact-form__textarea"
                                        maxLength={3000}
                                    />
                                </div>

                                {submitStatus && (
                                    <div
                                        className={`contact-form__status contact-form__status--${submitStatus.type}`}
                                        role="status"
                                    >
                                        {submitStatus.message}
                                    </div>
                                )}

                                <button type="submit" className="contact-form__submit" disabled={isSending}>
                                    {isSending ? (
                                        "იგზავნება..."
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
