
import Chatbot from "./components/Chatbot";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="demo-header">
        <div className="brand">
          <div className="brand-logo">C</div>
          <div>
            <h2>ConEco</h2>
            <span>Construction Marketplace</span>
          </div>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About Us</a>
        </nav>
      </header>

      <main className="hero" id="home">
        <span className="hero-tag">YOUR CONSTRUCTION PARTNER</span>
        <h1>Build Better with ConEco</h1>
        <p>
          Discover construction materials, connect with trusted vendors,
          and simplify your construction journey.
        </p>
        <div className="hero-actions">
          <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>
            Explore Marketplace
          </button>
          <span>Need help? Chat with our AI assistant.</span>
        </div>
      </main>

      <section className="info-section" id="products">
        <h2>Everything for Your Construction Needs</h2>
        <p>Explore materials, request quotations and connect with vendors.</p>
      </section>

      <Chatbot />
    </div>
  );
}

export default App;
