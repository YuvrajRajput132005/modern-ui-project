import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import FeatureCard from '../components/FeatureCard'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <div className="container features">
        <div className="row">
          <div className="col-md-4">
            <FeatureCard
              title="Automation"
              desc="Automate workflows and save time using AI."
            />
          </div>

          <div className="col-md-4">
            <FeatureCard
              title="Analytics"
              desc="Get real-time insights and smarter decisions."
            />
          </div>

          <div className="col-md-4">
            <FeatureCard
              title="Security"
              desc="Enterprise-grade security for your data."
            />
          </div>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Home
