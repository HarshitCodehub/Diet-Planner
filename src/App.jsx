import { useState } from "react";
import Groq from "groq-sdk";
import "./App.css";

function App() {
  const [dietPlan, setDietPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const generateDietPlan = async () => {
    setLoading(true);

    try {
      const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true,
      });

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `
Generate a healthy vegetarian diet plan.

Details:
- Age: 20
- Weight: 69 kg
- Goal: Muscle Gain
- Country: India
- Activity Level: Gym 5 days per week

Provide:
1. Daily calorie target
2. Macronutrients
3. Breakfast
4. Lunch
5. Evening Snack
6. Pre-Workout Meal
7. Post-Workout Meal
8. Dinner
9. Hydration Tips
            `,
          },
        ],
        model: "llama-3.3-70b-versatile",
      });

      setDietPlan(
        chatCompletion.choices[0]?.message?.content ||
          "No response received."
      );
    } catch (error) {
      console.error(error);
      setDietPlan("Error generating diet plan.");
    }

    setLoading(false);
  };

  return (
    <div className={darkMode ? "dark" : "light"}>
      {/* TopAppBar */}
      <header className="top-app-bar">
        <nav className="nav-container">
          <div className="logo-section">
            <span className="logo-text">NutriGlass AI</span>
          </div>
          <div className="nav-links">
            <a className="nav-link active" href="#">Dashboard</a>
            <a className="nav-link" href="#">Meal Plans</a>
            <a className="nav-link" href="#">Nutrition AI</a>
            <a className="nav-link" href="#">Community</a>
          </div>
          <div className="nav-actions">
            <button 
              className="icon-button material-symbols-outlined"
              onClick={() => setDarkMode(!darkMode)}
            >
              dark_mode
            </button>
            <button className="icon-button material-symbols-outlined">
              account_circle
            </button>
            <button className="cta-button">Get Started</button>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-background">
            <div className="hero-gradient"></div>
            <div 
              className="hero-image"
              style={{
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC4JYH07KUfwNaORPz1iQhrH1URiCuKZ1FKolKW-yAmiKx5X5qFNniLJPJtR6BjcDbXJP00KGpLunccZvsuSMFn-rwiyxsHPQxt-I0VjFkQdwglRreyMtlD9yaXBE9nZMqE0qX33rGLKtM2OyAlI1n540_KtbZxsv-iVPkL8encFa02-2_cXqrg5bWoiRimWmeQQF-VZHKZkdOVPc_750ek4z_CefdbdHHDIjRxvbeMeoTBuX_to1XNfJVLIwaA8POBg2wZb4KIOkg')"
              }}
            ></div>
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-content">
            <div className="hero-card glass-card floating">
              <span className="badge">VITALITY AI ENGINE</span>
              <h1 className="hero-title">
                Your Personal <span className="highlight">AI Diet Planner</span>
              </h1>
              <p className="hero-description">
                Harness the power of biological science and precision AI to craft meal plans that evolve with your metabolism. No guesswork, just data-driven results.
              </p>
              <div className="hero-actions">
                <button 
                  className="primary-button"
                  onClick={generateDietPlan}
                  disabled={loading}
                >
                  {loading ? "Generating..." : "Generate Diet Plan"}
                </button>
                <button className="secondary-button">Explore Nutrition Tips</button>
              </div>
            </div>
          </div>
        </section>

        {/* Diet Plan Result */}
        {dietPlan && (
          <section className="diet-plan-section">
            <div className="container">
              <div className="glass-card diet-plan-card">
                <h2 className="section-title">Your Personalized Diet Plan</h2>
                <pre className="diet-plan-content">{dietPlan}</pre>
              </div>
            </div>
          </section>
        )}

        {/* Features Bento Grid */}
        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Precision Tools for Peak Health</h2>
              <p className="section-subtitle">Data-driven features designed for your unique physiology.</p>
            </div>
            <div className="bento-grid">
              {/* AI Planning Card */}
              <div className="bento-card large glass-card">
                <div>
                  <div className="icon-wrapper mint">
                    <span className="material-symbols-outlined">psychology</span>
                  </div>
                  <h3 className="card-title">Adaptive AI Planning</h3>
                  <p className="card-description">
                    Our algorithms analyze your activity levels and health goals to curate a rotating 7-day meal cycle that never gets boring.
                  </p>
                </div>
                <div className="card-tags">
                  <span className="tag">Keto Ready</span>
                  <span className="tag">Vegan Opts</span>
                </div>
              </div>

              {/* BMI Calculator */}
              <div className="bento-card small primary-card">
                <span className="material-symbols-outlined icon-large">straighten</span>
                <h3 className="card-title">Smart BMI Tracker</h3>
                <p className="card-description-small">
                  Visual progress tracking with integrated body mass analysis and historical trends.
                </p>
                <div className="stats-container">
                  <div className="stats-row">
                    <span className="stats-number">22.4</span>
                    <span className="stats-label">HEALTHY RANGE</span>
                  </div>
                </div>
              </div>

              {/* Calorie Tracking */}
              <div className="bento-card small glass-card">
                <div className="icon-wrapper orange">
                  <span className="material-symbols-outlined filled">local_fire_department</span>
                </div>
                <h3 className="card-title">Calorie Precision</h3>
                <p className="card-description">
                  Real-time macro-nutrient tracking with visual rings to keep you on track without the stress.
                </p>
              </div>

              {/* Community */}
              <div className="bento-card large glass-card community-card">
                <div className="card-content-relative">
                  <h3 className="card-title">Science-Backed Community</h3>
                  <p className="card-description max-width">
                    Connect with nutritionists and high-performers. Access exclusive peer-reviewed articles and shared success recipes.
                  </p>
                </div>
                <div className="blur-circle"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="testimonial-section">
          <div className="container">
            <div className="testimonial-card glass-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined filled">star</span>
                ))}
              </div>
              <blockquote className="testimonial-quote">
                "NutriGlass AI transformed how I look at food. It's not just a tracker; it's a digital coach that actually understands my body's needs after a workout."
              </blockquote>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqPHu96k1oByi-tFRKQbNasxcbSSzzIbPPNFDYaGQDMdIm2fmlfJlfdzgsO_oGLGuyB9ejxF0UdxqjpMjV0JaVTzs8silgdgwaB-WVYznUcJ9LI4vLaKK6kg-so8eWFaJKfuc7VFltogz8mKNBZ7YTFvMfn0QUZaT3Ih7emif9MYL0UKC41SwJaXUEdoU7UNmq_3hRjlLqffgf3IIK6qytdmkGt9NnY3xQpx9O7b5Z5EnAtLP-zG8hNkPY0bfjHxb00qIhRui_J_Q" 
                    alt="Sarah Jenkins"
                  />
                </div>
                <div className="author-info">
                  <p className="author-name">Sarah Jenkins</p>
                  <p className="author-title">Fitness Instructor & Biohacker</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <div className="container narrow">
            <h2 className="section-title centered">Common Inquiries</h2>
            <div className="faq-list">
              <details className="faq-item glass-card" open>
                <summary className="faq-question">
                  How does the AI create my meal plan?
                  <span className="material-symbols-outlined">expand_more</span>
                </summary>
                <div className="faq-answer">
                  Our AI utilizes a proprietary 'Metabolic Fingerprint' algorithm that cross-references your biometric data, activity logs, and dietary preferences against a database of 500,000+ nutritionally-vetted recipes.
                </div>
              </details>
              <details className="faq-item glass-card">
                <summary className="faq-question">
                  Is it compatible with specific medical diets?
                  <span className="material-symbols-outlined">expand_more</span>
                </summary>
                <div className="faq-answer">
                  Yes, NutriGlass AI supports Keto, Paleo, DASH, and specialized plans for diabetic management. Always consult with your physician before starting a new regimen.
                </div>
              </details>
              <details className="faq-item glass-card">
                <summary className="faq-question">
                  Can I sync my wearable devices?
                  <span className="material-symbols-outlined">expand_more</span>
                </summary>
                <div className="faq-answer">
                  Absolutely. We offer native integration with Apple Health, Google Fit, and Oura Ring to feed real-time activity data into your daily caloric needs.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="newsletter-section">
          <div className="container">
            <div className="newsletter-card">
              <div className="newsletter-content">
                <h2 className="newsletter-title">Stay Ahead of Your Health</h2>
                <p className="newsletter-description">
                  Get weekly insights into nutritional science and exclusive AI-generated recipes.
                </p>
                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    className="newsletter-input" 
                    placeholder="Enter your email" 
                    type="email"
                  />
                  <button className="newsletter-button">Subscribe Now</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="logo-text">NutriGlass AI</span>
            <p className="footer-copyright">
              © 2024 NutriGlass AI. Precision Nutrition Powered by Science.
            </p>
          </div>
          <div className="footer-column">
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-links">
              <li><a href="#">AI Methodology</a></li>
              <li><a href="#">Community</a></li>
              <li><a href="#">Success Stories</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li><a href="#">Contact Support</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4 className="footer-heading">Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-icon">
                <span className="material-symbols-outlined">public</span>
              </a>
              <a href="#" className="social-icon">
                <span className="material-symbols-outlined">rss_feed</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;