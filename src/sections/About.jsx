import { BookOpen, FlaskConical, Dumbbell, Monitor, Bus, Palette } from '../components/Icons'
import './About.css'

function About() {
    return (
        <section className="about section" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image-wrapper">
                        <div className="about-image">
                            <img src="https://images.unsplash.com/photo-1580582932707-520aed937373?q=80&w=1000" alt="Shree Bala International School Smart Classroom" />
                        </div>
                        <div className="about-image-accent"></div>
                        <div className="about-year-badge">
                            <strong>Est.</strong>
                            <span>Excellence in Education</span>
                        </div>
                    </div>

                    <div className="about-text">
                        <span className="section-label">About Us</span>
                        <h2 className="section-title">Nurturing Young Minds for a Brighter Tomorrow</h2>
                        <p>
                            Shree Bala International School, managed by Shivdhara Educational Charitable Trust, is dedicated to providing quality education that goes beyond academics. Located in the heart of Sanand, Ahmedabad, our school offers a nurturing environment where every child is encouraged to learn, lead, and succeed.
                        </p>
                        <p>
                            We believe in holistic development — combining strong academics with sports, arts, cultural activities, and value-based education to shape well-rounded individuals ready for the challenges of tomorrow.
                        </p>

                        <div className="about-features">
                            <div className="about-feature">
                                <div className="about-feature-icon"><BookOpen size="lg" /></div>
                                <span>CBSE Curriculum</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon"><FlaskConical size="lg" /></div>
                                <span>Modern Labs</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon"><Dumbbell size="lg" /></div>
                                <span>Sports Facilities</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon"><Monitor size="lg" /></div>
                                <span>Smart Classrooms</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon"><Bus size="lg" /></div>
                                <span>Transport Facility</span>
                            </div>
                            <div className="about-feature">
                                <div className="about-feature-icon"><Palette size="lg" /></div>
                                <span>Arts & Culture</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
