import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Courses from '../sections/Courses'
import Faculty from '../sections/Faculty'
import Gallery from '../sections/Gallery'
import Contact from '../sections/Contact'

function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Courses />
                <Faculty />
                <Gallery />
                <Contact />
            </main>
            <Footer />
        </>
    )
}

export default Home
