import { supabase } from './supabaseClient'
import { Link, Routes, Route } from 'react-router-dom'
import destinations from './destinations'
import DestinationDetail from './pages/DestinationDetail'
import './App.css'


// ======================================
// HOMEPAGE
// ======================================

function HomePage() {
  console.log('Supabase client:', supabase)
  return (
    <main>

      {/* NAVIGATION BAR */}
      <nav className="navbar">

        <a href="#home" className="brand">
          LAUTAN PASIR
          <span>ADVENTURE</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#packages">Private Trip</a>
          <a href="#about">About Us</a>
        </div>

        <a href="#packages" className="nav-button">
          Book Your Trip
        </a>

      </nav>


      {/* ======================================
          HERO SECTION
      ====================================== */}

      <section className="hero-section" id="home">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <p className="hero-label">
            YOUR ADVENTURE, YOUR JOURNEY
          </p>

          <h1>
            Your Journey,
            <br />
            Your <span>Adventure.</span>
          </h1>

          <p className="hero-description">
            Setiap perjalanan memiliki cerita dan setiap
            petualangan menghadirkan pengalaman yang berbeda.
            Bersama Lautan Pasir Adventure, jelajahi keindahan
            pegunungan Indonesia melalui perjalanan private trip
            yang dirancang lebih personal, fleksibel, dan berkesan.
            Temukan destinasi pilihanmu, nikmati setiap langkah
            perjalanan, dan ciptakan momen berharga bersama
            orang-orang terdekat.
          </p>

          <div className="hero-buttons">

            <a href="#packages" className="primary-button">
              Explore Our Trips →
            </a>

            <a href="#destinations" className="secondary-button">
              Discover Mountains
            </a>

          </div>

        </div>

        <div className="hero-bottom">

          <span>PRIVATE MOUNTAIN TRIP</span>

          <span>EST. 2025</span>

        </div>

      </section>


      {/* ======================================
          INTRODUCTION
      ====================================== */}

      <section className="intro-section" id="about">

        <p className="section-label">
          WELCOME TO OUR JOURNEY
        </p>

        <h2>
          More Than Just
          <br />
          Reaching The Summit.
        </h2>

        <p>
          We create meaningful mountain experiences
          through personalized journeys, professional
          guidance, and unforgettable adventures.
        </p>

      </section>


      {/* ======================================
          DESTINATION SECTION
      ====================================== */}

      <section className="destination-section" id="destinations">

        <div className="destination-heading">

          <div>

            <p className="section-label">
              FIND YOUR NEXT ADVENTURE
            </p>

            <h2>Explore Our Mountains</h2>

            <p>
              Discover breathtaking destinations and create
              unforgettable memories with our private trips.
            </p>

          </div>

          <span className="destination-count">
            {String(destinations.length).padStart(2, '0')} DESTINATIONS
          </span>

        </div>


        {/* DESTINATION CARDS */}

        <div className="destination-grid">

          {destinations.map((mountain, index) => (

            <article
              className="destination-card"
              key={mountain.slug}
            >

              <div className="destination-image">

                <img
                  src={mountain.image}
                  alt={mountain.name}
                  loading="lazy"
                />

                {mountain.featured && (
                  <span className="featured-label">
                    FEATURED DESTINATION
                  </span>
                )}

                <span className="destination-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

              </div>


              {/* DESTINATION INFORMATION */}

              <div className="destination-info">

                <p className="destination-location">
                  {mountain.location}
                </p>

                <h3>{mountain.name}</h3>

                <div className="destination-meta">
                  <span>{mountain.level}</span>
                </div>


                {/* TRIP OPTIONS */}

                <div className="trip-options">

                  <div className="trip-option">

                    <span className="trip-label">
                      CAMPING TRIP
                    </span>

                    <strong>
                      {mountain.campDuration}
                    </strong>

                  </div>

                  <div className="trip-option">

                    <span className="trip-label">
                      TEKTOK TRIP
                    </span>

                    <strong
                      className={
                        mountain.tektokDuration
                          ? ''
                          : 'unavailable'
                      }
                    >
                      {mountain.tektokDuration || 'Tidak Tersedia'}
                    </strong>

                  </div>

                </div>


                {/* DESTINATION DETAIL BUTTON */}

                <Link
                  to={`/destination/${mountain.slug}`}
                  className="destination-link"
                >
                  Jelajahi Destinasi →
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* ======================================
          PRIVATE TRIP SECTION
      ====================================== */}

      <section className="package-section" id="packages">

        <p className="section-label">
          YOUR JOURNEY, YOUR WAY
        </p>

        <h2>Choose Your Adventure</h2>

        <p>
          Whether you prefer camping under the stars
          or a one-day mountain adventure, we are
          ready to make your journey memorable.
        </p>

        <div className="package-options">

          <div className="package-option">

            <span className="package-icon">01</span>

            <h3>Camping Trip</h3>

            <p>
              Enjoy the mountain experience with
              overnight camping and a memorable journey.
            </p>

            <span className="package-duration">
              2–3 DAYS / 3–4 DAYS FOR RINJANI
            </span>

          </div>


          <div className="package-option">

            <span className="package-icon">02</span>

            <h3>Tektok Trip</h3>

            <p>
              Explore the mountain and return on
              the same day without overnight camping.
            </p>

            <span className="package-duration">
              ONE DAY ADVENTURE
            </span>

          </div>

        </div>

        <a
          href="https://wa.me/6282134611577"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          Contact Our Team →
        </a>

      </section>


      {/* ======================================
          FOOTER
      ====================================== */}

      <footer className="footer">

        <h3>LAUTAN PASIR ADVENTURE</h3>

        <p>Your Mountain Journey Starts Here.</p>

        <p>
          © 2026 Lautan Pasir Adventure.
          All rights reserved.
        </p>

      </footer>

    </main>
  )
}


// ======================================
// MAIN APP - ROUTING SYSTEM
// ======================================

function App() {
  return (
    <Routes>

      {/* HOMEPAGE */}

      <Route
        path="/"
        element={<HomePage />}
      />

      {/* DESTINATION DETAIL */}

      <Route
        path="/destination/:slug"
        element={<DestinationDetail />}
      />

    </Routes>
  )
}

export default App
