import { useState } from 'react'
import { FaEnvelope, FaUser, FaPaperPlane, FaSpinner } from 'react-icons/fa'

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject || 'Contact from Food Park Website')
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    const mailtoLink = `mailto:support@foodpark.com?subject=${subject}&body=${body}`

    // Open email client
    window.location.href = mailtoLink

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    }, 1000)
  }

  return (
    <form className="fp-contact-form" onSubmit={handleSubmit}>
      <div className="fp-contact-form-header">
        <FaEnvelope className="fp-contact-form-icon" />
        <h3 className="fp-contact-form-title">Send us a Message</h3>
      </div>

      <div className="fp-contact-form-group">
        <label htmlFor="name" className="fp-contact-form-label">
          <FaUser className="fp-contact-form-label-icon" />
          Your Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="fp-contact-form-input"
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="fp-contact-form-group">
        <label htmlFor="email" className="fp-contact-form-label">
          <FaEnvelope className="fp-contact-form-label-icon" />
          Your Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="fp-contact-form-input"
          placeholder="your.email@example.com"
          required
        />
      </div>

      <div className="fp-contact-form-group">
        <label htmlFor="subject" className="fp-contact-form-label">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="fp-contact-form-input"
          placeholder="What's this about?"
        />
      </div>

      <div className="fp-contact-form-group">
        <label htmlFor="message" className="fp-contact-form-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          className="fp-contact-form-textarea"
          placeholder="Tell us how we can help..."
          rows={5}
          required
        />
      </div>

      <button
        type="submit"
        className="fp-contact-form-submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <FaSpinner className="fp-contact-form-spinner" />
            Sending...
          </>
        ) : (
          <>
            <FaPaperPlane />
            Send Message
          </>
        )}
      </button>

      {submitStatus === 'success' && (
        <div className="fp-contact-form-success">
          <FaEnvelope />
          <span>Message prepared! Your email client will open shortly.</span>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="fp-contact-form-error">
          <span>Something went wrong. Please try again.</span>
        </div>
      )}
    </form>
  )
}

