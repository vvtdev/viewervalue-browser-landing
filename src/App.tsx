import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Connect to backend for waitlist
    setSubmitted(true)
  }

  return (
    <div className="app">
      {/* Hero Section */}
      <header className="hero">
        <div className="container">
          <div className="logo-section">
            <h1 className="logo">ViewerValue</h1>
            <p className="tagline">The Browser That Pays You Back</p>
          </div>
          
          <div className="hero-content">
            <h2 className="hero-title">
              Browse the Web.<br />
              Earn Real Money.
            </h2>
            <p className="hero-description">
              ViewerValue is a new kind of web browser that rewards you with cryptocurrency 
              while you browse your favorite sites. No ads, no gimmicks—just real value for your time.
            </p>
            
            <div className="cta-buttons">
              <a href="#download" className="btn btn-primary">Download Now</a>
              <a href="#how-it-works" className="btn btn-secondary">Learn More</a>
            </div>
            
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">1 VVT</div>
                <div className="stat-label">per minute browsing</div>
              </div>
              <div className="stat">
                <div className="stat-number">$0.10</div>
                <div className="stat-label">current VVT value</div>
              </div>
              <div className="stat">
                <div className="stat-number">18%</div>
                <div className="stat-label">staking rewards APY</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* What Makes Us Different */}
      <section className="features" id="how-it-works">
        <div className="container">
          <h2 className="section-title">What Makes ViewerValue Different?</h2>
          <p className="section-subtitle">
            We believe your attention has value. Here's how we make browsing better.
          </p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Earn While You Browse</h3>
              <p>
                Every minute you spend on supported sites like YouTube, Facebook, or Instagram 
                earns you VVT tokens. It's that simple. Your time = your money.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>AI That Actually Helps</h3>
              <p>
                Our built-in AI assistant doesn't just answer questions—it puts information 
                in context. Ask about history, and get the full story with cultural background 
                and connections to what you care about.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Your Wallet, Built In</h3>
              <p>
                No extensions to install. Your crypto wallet is part of the browser, 
                secure and easy to use. You own your wallet address—we never control your funds.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>One-Click Staking</h3>
              <p>
                Stake your VVT tokens directly from the browser and earn up to 18% annual returns. 
                No complicated DeFi platforms—just click and earn.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Self-Checking AI</h3>
              <p>
                Our AI checks its own work before showing you answers. It verifies facts, 
                checks logic, and tells you how confident it is. No BS, just truth.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h3>Works Everywhere</h3>
              <p>
                Available for Windows, Mac, Linux, iPhone, and Android. 
                Same great experience on every device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How Does It Work?</h2>
          
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Download & Install</h3>
                <p>
                  Download ViewerValue for your device. Installation takes less than a minute, 
                  just like any other browser.
                </p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Create Your Wallet</h3>
                <p>
                  The browser creates a secure crypto wallet for you automatically. 
                  Save your recovery phrase somewhere safe—that's your key to your money.
                </p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Browse Like Normal</h3>
                <p>
                  Use ViewerValue just like Chrome or Safari. Visit your favorite sites, 
                  watch videos, scroll social media—whatever you normally do.
                </p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Watch Your VVT Grow</h3>
                <p>
                  Every minute on supported platforms earns you VVT tokens. 
                  Check your balance anytime in the browser's built-in wallet.
                </p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Stake or Sell</h3>
                <p>
                  Stake your VVT to earn more (up to 18% per year), or sell it for cash. 
                  Your tokens, your choice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Talk Section */}
      <section className="real-talk">
        <div className="container">
          <h2 className="section-title">Let's Be Honest</h2>
          
          <div className="real-talk-content">
            <div className="real-talk-item">
              <h3>This Is New</h3>
              <p>
                ViewerValue is in active development. The browser works, but we're still 
                adding features and fixing bugs. Early adopters get the best rewards, 
                but expect some rough edges.
              </p>
            </div>
            
            <div className="real-talk-item">
              <h3>Crypto Is Volatile</h3>
              <p>
                VVT token value can go up or down. We're building real value, but like 
                all cryptocurrencies, there's risk. Only stake what you can afford to lock up.
              </p>
            </div>
            
            <div className="real-talk-item">
              <h3>Privacy Matters</h3>
              <p>
                We track your time on sites to calculate earnings, but we never see what 
                you're watching or reading. Your browsing data stays on your device. 
                We can't sell what we don't have.
              </p>
            </div>
            
            <div className="real-talk-item">
              <h3>You're In Control</h3>
              <p>
                Don't want to earn on a certain site? Turn it off. Want to disable the AI? 
                Go ahead. This is your browser, and you decide how it works.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="download" id="download">
        <div className="container">
          <h2 className="section-title">Ready to Start Earning?</h2>
          <p className="section-subtitle">
            Choose your platform and download ViewerValue today.
          </p>
          
          <div className="download-grid">
            <div className="download-card">
              <div className="platform-icon">🪟</div>
              <h3>Windows</h3>
              <p>Windows 10 & 11</p>
              <button className="btn btn-download" disabled>
                Coming Soon
              </button>
            </div>
            
            <div className="download-card">
              <div className="platform-icon">🍎</div>
              <h3>macOS</h3>
              <p>macOS 11+</p>
              <button className="btn btn-download" disabled>
                Coming Soon
              </button>
            </div>
            
            <div className="download-card">
              <div className="platform-icon">🐧</div>
              <h3>Linux</h3>
              <p>Ubuntu, Fedora, etc.</p>
              <button className="btn btn-download" disabled>
                Coming Soon
              </button>
            </div>
            
            <div className="download-card">
              <div className="platform-icon">📱</div>
              <h3>iOS</h3>
              <p>iPhone & iPad</p>
              <button className="btn btn-download" disabled>
                Coming Soon
              </button>
            </div>
            
            <div className="download-card">
              <div className="platform-icon">🤖</div>
              <h3>Android</h3>
              <p>Android 11+</p>
              <button className="btn btn-download" disabled>
                Coming Soon
              </button>
            </div>
          </div>
          
          <div className="waitlist-section">
            <h3>Get Notified When We Launch</h3>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="waitlist-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="email-input"
                />
                <button type="submit" className="btn btn-primary">
                  Join Waitlist
                </button>
              </form>
            ) : (
              <div className="success-message">
                ✓ Thanks! We'll email you when ViewerValue is ready to download.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* VVT Token Info */}
      <section className="token-info">
        <div className="container">
          <h2 className="section-title">About VVT Token</h2>
          
          <div className="token-grid">
            <div className="token-stat">
              <div className="token-label">Contract Address</div>
              <div className="token-value contract-address">
                0x38EA6b550DD33c9Cf9aC65721F71BbFb37c70DCa
              </div>
              <div className="token-note">Ethereum Mainnet</div>
            </div>
            
            <div className="token-stat">
              <div className="token-label">Total Supply</div>
              <div className="token-value">1,000,000 VVT</div>
              <div className="token-note">Fixed supply, no inflation</div>
            </div>
            
            <div className="token-stat">
              <div className="token-label">Current Price</div>
              <div className="token-value">$0.10 USD</div>
              <div className="token-note">Pre-sale price</div>
            </div>
          </div>
          
          <div className="token-actions">
            <a href="https://invest.viewervalue.net" className="btn btn-primary">
              Buy VVT Tokens
            </a>
            <a href="https://staking.viewervalue.net" className="btn btn-secondary">
              Stake VVT
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>ViewerValue</h4>
              <p>The browser that pays you back.</p>
            </div>
            
            <div className="footer-section">
              <h4>Links</h4>
              <ul>
                <li><a href="https://viewervalue.net">Main Site</a></li>
                <li><a href="https://invest.viewervalue.net">Pre-Sale</a></li>
                <li><a href="https://staking.viewervalue.net">Staking</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Legal</h4>
              <ul>
                <li><a href="/terms">Terms of Service</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Contact</h4>
              <p>support@viewervalue.net</p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 ViewerValue Technologies LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

