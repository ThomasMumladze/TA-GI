import { Phone, Mail, MapPinned, Clock, Send } from "lucide-react";

const Contact = () => {
    return (
        <section className="contact">
            <div className="contact--body">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <div className="contact-info__card">
                            <h3 className="contact-info__title">საკონტაქტო ინფორმაცია</h3>

                            <div className="contact-info__list">
                                {/* Phone */}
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

                                {/* Email */}
                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <Mail />
                                    </div>

                                    <div className="contact-info__content">
                                        <span className="contact-info__label">ელექტრონული ფოსტა</span>

                                        <a href="mailto:info@ta-gi.ge" className="contact-info__value">
                                            info@ta-gi.ge
                                        </a>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <MapPinned />
                                    </div>

                                    <div className="contact-info__content">
                                        <span className="contact-info__label">მისამართი</span>

                                        <p className="contact-info__value">თბილისი, საქართველო</p>
                                    </div>
                                </div>

                                {/* Working Hours */}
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
                            <form className="contact-form__form">
                                <h3 className="contact-form__title">გამოგვიგზავნეთ შეტყობინება</h3>

                                <div className="contact-form__row">
                                    <div className="contact-form__field">
                                        <label className="contact-form__label">სახელი *</label>
                                        <input type="text" placeholder="თქვენი სახელი" className="contact-form__input" />
                                    </div>

                                    <div className="contact-form__field">
                                        <label className="contact-form__label">ტელეფონი *</label>
                                        <input type="tel" placeholder="5XX XX XX XX" className="contact-form__input" />
                                    </div>
                                </div>

                                <div className="contact-form__row">
                                    <div className="contact-form__field">
                                        <label className="contact-form__label">ელფოსტა</label>
                                        <input type="email" placeholder="name@example.com" className="contact-form__input" />
                                    </div>

                                    <div className="contact-form__field">
                                        <label className="contact-form__label">მომსახურების ტიპი</label>

                                        <select className="contact-form__input contact-form__select">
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
                                    <label className="contact-form__label">შეტყობინება</label>

                                    <textarea
                                        rows={4}
                                        placeholder="დამატებითი დეტალები ან შეკითხვები..."
                                        className="contact-form__textarea"
                                    />
                                </div>

                                <button type="submit" className="contact-form__submit">
                                    <Send />
                                    შეტყობინების გაგზავნა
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
