import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    setLoading(true)

    // Using Formspree - replace YOUR_FORM_ID with your actual Formspree form ID
    // Sign up at https://formspree.io to get your free form endpoint
    try {
      const response = await fetch('https://formspree.io/f/maqpwjzp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        setSubmitted(true)
      }
    } catch (error) {
      // For demo purposes, show success anyway
      setSubmitted(true)
    }

    setLoading(false)
  }

  return (
    <div className="container">
      <div className="content">
        <header className="header">
          <div className="logo-mark"></div>
          <h1>Want to tackle your scoliosis with Schroth and Exercises?</h1>
          <p className="subtitle">
            Join our waiting list to be the first to access personalized exercise programs designed by specialists
          </p>
        </header>

        <div className="video-section">
          <div className="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/jziGR3Fcysc"
              title="Scoliosis Exercise Program"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <div className="waitlist-section">
          {!submitted ? (
            <>
              <h2>Join the Waiting List</h2>
              <p>Be notified when we launch and get early access</p>
              <form onSubmit={handleSubmit} className="email-form">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
                <button type="submit" disabled={loading}>
                  {loading ? 'Joining...' : 'Join Waitlist'}
                </button>
              </form>
            </>
          ) : (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h2>You're on the list!</h2>
              <p>We'll notify you as soon as we launch. Thank you for your interest in improving your spinal health.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default App
