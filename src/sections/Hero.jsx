import { Link } from 'react-router-dom'
import { GraduationCap, ArrowRight } from '../components/Icons'
import './Hero.css'

function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="hero-bg">
                <img src="/images/hero1.jpeg" alt="Shree Bala International School Campus" />
            </div>
            <div className="hero-overlay"></div>

            <div className="hero-particles">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="hero-particle"></div>
                ))}
            </div>

            <div className="hero-content">
                <div className="hero-badge">
                    <GraduationCap size="sm" /> Admissions Open 2025-26
                </div>

                <h1 className="hero-title">
                    Shaping Futures at<br />
                    <span>Shree Bala International School</span>
                </h1>

                <p className="hero-subtitle">
                    Managed by Shivdhara Educational Charitable Trust — nurturing young minds with world-class education, strong values, and holistic development in Sanand, Ahmedabad.
                </p>

                <div className="hero-buttons">
                    <Link to="/admissions" className="btn btn-primary">
                        Apply for Admission <ArrowRight size="sm" />
                    </Link>
                    <a href="#about" className="btn btn-outline" onClick={(e) => {
                        e.preventDefault()
                        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                    }}>
                        Explore Our School
                    </a>
                </div>

                <div className="hero-stats">
                    <div className="hero-stat">
                        <div className="hero-stat-value">500+</div>
                        <div className="hero-stat-label">Students</div>
                    </div>
                    <div className="hero-stat">
                        <div className="hero-stat-value">30+</div>
                        <div className="hero-stat-label">Expert Teachers</div>
                    </div>
                    <div className="hero-stat">
                        <div className="hero-stat-value">12</div>
                        <div className="hero-stat-label">Classes</div>
                    </div>
                    <div className="hero-stat">
                        <div className="hero-stat-value">100%</div>
                        <div className="hero-stat-label">Dedication</div>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-indicator">
                <span>Scroll</span>
                <div className="hero-scroll-line"></div>
            </div>
        </section>
    )
}

export default Hero
