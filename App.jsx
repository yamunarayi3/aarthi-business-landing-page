import './App.css'

function App() {
  function handleSubmit(event) {
  event.preventDefault()

  const form = event.target

  if (!form.checkValidity()) {
    form.reportValidity()
    return
  }

  alert("Registration submitted successfully!")
  form.reset()
  }
  return (
    <div className="website">

      {/* Header */}
      <header className="header">
        <h2>Aarthi Business</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#register" className="nav-button">
          Register Now
        </a>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div>
          <h1>Welcome to Our Business</h1>
          <p>
            We provide quality services to help
            your business grow and succeed.
          </p>
          <a href="#services" className="main-button">
            Explore Services
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <h2>Our Services</h2>

        <div className="service-container">
          <div className="service-card">
            <h3>Business Consulting</h3>
            <p>Professional guidance for business growth.</p>
          </div>

          <div className="service-card">
            <h3>Digital Services</h3>
            <p>Modern solutions for your business needs.</p>
          </div>

          <div className="service-card">
            <h3>Customer Support</h3>
            <p>Reliable support for our customers.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Us</h2>
        <p>
          We are committed to providing excellent
          services and building strong customer relationships.
        </p>
      </section>

      {/* Registration Form */}
      <section className="registration" id="register">
        <h2>Register With Us</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            pattern="[A-Za-z ]{3,}"
            title="Enter a name with at least 3 letters"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="tel"
            placeholder="Your Phone Number"
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          /> 
          <button type="submit">Submit Registration</button>
        </form>
      </section>

      {/* Footer */}
      <footer id="contact">
        <p>© 2026 Aarthi Business. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App