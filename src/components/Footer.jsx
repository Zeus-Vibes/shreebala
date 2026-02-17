import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone } from './Icons'
import './Footer.css'

function Footer() {
    const scrollTo = (id) => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <footer className="footer">
            <div className="footer-wave">
                <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,40 C360,100 1080,0 1440,60 L1440,100 L0,100 Z" fill="var(--navy-900)" />
                </svg>
            </div>

            <div className="footer-body">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-col footer-brand">
                            <div className="footer-logo">
                                <img src="/images/logo.jpeg" alt="Logo" />
                                <div>
                                    <h3>Shree Bala International School</h3>
                                    <p>Learn · Lead · Succeed</p>
                                </div>
                            </div>
                            <p className="footer-desc">
                                Managed by Shivdhara Educational Charitable Trust. Nurturing young minds with quality education, values, and holistic development.
                            </p>
                        </div>

                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#about" onClick={() => scrollTo('about')}>About Us</a></li>
                                <li><a href="#courses" onClick={() => scrollTo('courses')}>Courses</a></li>
                                <li><a href="#faculty" onClick={() => scrollTo('faculty')}>Faculty</a></li>
                                <li><a href="#gallery" onClick={() => scrollTo('gallery')}>Gallery</a></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Important</h4>
                            <ul>
                                <li><Link to="/admissions">Admissions</Link></li>
                                <li><a href="#contact" onClick={() => scrollTo('contact')}>Contact Us</a></li>
                                <li><Link to="/login">CMS Login</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Contact Info</h4>
                            <ul className="footer-contact">
                                <li>
                                    <span className="footer-icon"><MapPin size="sm" /></span>
                                    Near Suramya Heights, Eklingji Bopal Road, Sanand – A'bad
                                </li>
                                <li>
                                    <span className="footer-icon"><Mail size="sm" /></span>
                                    shreebalainternationalschool@gmail.com
                                </li>
                                <li>
                                    <span className="footer-icon"><Phone size="sm" /></span>
                                    8488887896
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} Shree Bala International School. All rights reserved.</p>
                        <p>Managed by Shivdhara Educational Charitable Trust</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
