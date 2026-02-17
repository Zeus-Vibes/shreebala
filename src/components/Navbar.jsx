import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollTo = (id) => {
        setMobileOpen(false)
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container navbar-inner">
                    <Link to="/" className="navbar-logo">
                        <img src="/images/logo.jpeg" alt="Shree Bala International School Logo" />
                        <div className="navbar-logo-text">
                            <span>Shree Bala International School</span>
                            <span>Learn · Lead · Succeed</span>
                        </div>
                    </Link>

                    <div className="navbar-links">
                        <a href="#about" onClick={() => scrollTo('about')}>About</a>
                        <a href="#courses" onClick={() => scrollTo('courses')}>Courses</a>
                        <a href="#faculty" onClick={() => scrollTo('faculty')}>Faculty</a>
                        <a href="#gallery" onClick={() => scrollTo('gallery')}>Gallery</a>
                        <a href="#contact" onClick={() => scrollTo('contact')}>Contact</a>
                    </div>

                    <div className="navbar-cta">
                        <Link to="/admissions" className="navbar-login-btn">Admissions</Link>
                        <Link to="/login" className="navbar-login-btn" style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.4)', color: '#fff' }}>
                            Login
                        </Link>
                    </div>

                    <div className={`navbar-toggle ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </nav>

            <div className={`navbar-mobile ${mobileOpen ? 'open' : ''}`}>
                <a href="#about" onClick={() => scrollTo('about')}>About</a>
                <a href="#courses" onClick={() => scrollTo('courses')}>Courses</a>
                <a href="#faculty" onClick={() => scrollTo('faculty')}>Faculty</a>
                <a href="#gallery" onClick={() => scrollTo('gallery')}>Gallery</a>
                <a href="#contact" onClick={() => scrollTo('contact')}>Contact</a>
                <Link to="/admissions" onClick={() => setMobileOpen(false)}>Admissions</Link>
                <Link to="/login" onClick={() => setMobileOpen(false)}>Login</Link>
            </div>
        </>
    )
}

export default Navbar
