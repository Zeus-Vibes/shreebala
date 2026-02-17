import { useState } from 'react'
import { MapPin, Mail, Phone, Clock } from '../components/Icons'
import './Contact.css'

function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }

    return (
        <section className="contact section" id="contact">
            <div className="container">
                <div className="contact-header">
                    <span className="section-label">Get In Touch</span>
                    <h2 className="section-title">Contact Us</h2>
                    <p className="section-subtitle">
                        Have questions about admissions or our school? We&apos;d love to hear from you!
                    </p>
                </div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <div className="contact-card">
                            <div className="contact-card-icon"><MapPin size="lg" /></div>
                            <div className="contact-card-content">
                                <h4>Our Address</h4>
                                <p>Near Suramya Heights, Eklingji Bopal Road, Sanand – A&apos;bad</p>
                            </div>
                        </div>

                        <div className="contact-card">
                            <div className="contact-card-icon"><Mail size="lg" /></div>
                            <div className="contact-card-content">
                                <h4>Email Us</h4>
                                <p><a href="mailto:shreebalainternationalschool@gmail.com">shreebalainternationalschool@gmail.com</a></p>
                            </div>
                        </div>

                        <div className="contact-card">
                            <div className="contact-card-icon"><Phone size="lg" /></div>
                            <div className="contact-card-content">
                                <h4>Call Us</h4>
                                <p><a href="tel:8488887896">8488887896</a></p>
                            </div>
                        </div>

                        <div className="contact-card">
                            <div className="contact-card-icon"><Clock size="lg" /></div>
                            <div className="contact-card-content">
                                <h4>Office Hours</h4>
                                <p>Monday – Saturday: 8:00 AM – 4:00 PM</p>
                            </div>
                        </div>

                        <div className="contact-map">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29384.47!2d72.35!3d23.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAwJzAwLjAiTiA3MsKwMjEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                title="School Location"
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>

                    <div className="contact-form-wrapper">
                        <h3>Send Us a Message</h3>
                        {submitted && <div className="form-success">Thank you! Your message has been sent successfully.</div>}
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="contact-name">Full Name</label>
                                    <input type="text" id="contact-name" name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="contact-email">Email</label>
                                    <input type="email" id="contact-email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="contact-phone">Phone</label>
                                    <input type="tel" id="contact-phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="Your phone number" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="contact-subject">Subject</label>
                                    <select id="contact-subject" name="subject" value={formData.subject} onChange={handleChange} required>
                                        <option value="">Select a subject</option>
                                        <option value="admissions">Admissions Inquiry</option>
                                        <option value="general">General Inquiry</option>
                                        <option value="feedback">Feedback</option>
                                        <option value="transport">Transport Facility</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-message">Message</label>
                                <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} placeholder="Write your message here..." required></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
