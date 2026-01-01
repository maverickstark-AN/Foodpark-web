import { APP_CONFIG } from '../config'

export const DisclaimerPage = () => {
  return (
    <div className="fp-legal-page">
      <header className="fp-legal-header">
        <h1 className="fp-legal-title">Terms and Conditions</h1>
        <p className="fp-legal-subtitle">
          Last Updated: December 17, 2025
        </p>
      </header>

      <div className="fp-legal-body">
        <section className="fp-legal-section">
          <p>
            These Terms and Conditions ("Terms") govern your use of the Food Park mobile application and related services (collectively, the "Service"). By accessing or using Food Park, you agree to be bound by these Terms. If you do not agree, please do not use the app.
          </p>
        </section>

        <section className="fp-legal-section">
          <h2>1. Definitions</h2>
          <ul>
            <li><strong>"Food Park" / "We" / "Us" / "Our"</strong> refers to Food Park, a hyper-local food delivery platform.</li>
            <li><strong>"User" / "You"</strong> refers to any individual who accesses or uses the Food Park app.</li>
            <li><strong>"Service"</strong> refers to the Food Park mobile application, website, and related services.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>2. User Eligibility & Account</h2>
          <h3>From User Side</h3>
          <ul>
            <li>You acknowledge that Food Park does not offer refunds for completed orders.</li>
            <li>For any refund-related concerns, you must contact Food Park customer support directly for assistance.</li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>We reserve the right to suspend or terminate accounts that violate these Terms.</li>
            <li>We may restrict access to certain features without prior notice for security or operational reasons.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>3. Profile Information</h2>
          <h3>From User Side</h3>
          <ul>
            <li>You may update your phone number and delivery address at any time.</li>
            <li>Name and email address are read-only and cannot be changed through the app.</li>
            <li>You must ensure delivery details are accurate before placing an order.</li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>We rely on the information provided by you for order delivery.</li>
            <li>We are not responsible for delays or failed deliveries caused by incorrect user-provided information.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>4. Orders & Delivery</h2>
          <h3>From User Side</h3>
          <ul>
            <li>You must provide a valid delivery address and reachable phone number.</li>
            <li>Once an order enters preparation, it cannot be cancelled.</li>
            <li>You agree to be available at the delivery location during delivery time.</li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>We aim to deliver orders within the estimated time but do not guarantee exact delivery times.</li>
            <li>We reserve the right to cancel orders due to unavailability, operational issues, or safety concerns.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>5. Payments</h2>
          <h3>Accepted Payment Methods</h3>
          <ul>
            <li>Cash on Delivery (COD)</li>
            <li>UPI on Delivery</li>
          </ul>
          <p className="fp-legal-note">
            <strong>Note:</strong> Credit/Debit cards and digital wallets are currently unavailable and may be added in the future.
          </p>
          <h3>From User Side</h3>
          <ul>
            <li>You agree to pay the full order amount upon delivery.</li>
            <li>You must use lawful payment methods only.</li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>We do not store your payment information.</li>
            <li>We reserve the right to change or add payment methods at any time.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>6. Refund & Cancellation Policy</h2>
          <h3>From User Side</h3>
          <ul>
            <li>You acknowledge that Food Park does not offer refunds for completed orders.</li>
            <li>Refunds may be considered only if:
              <ul>
                <li>The order is not delivered, or</li>
                <li>The order is delivered in a damaged condition</li>
              </ul>
            </li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>Refund or resolution decisions are at our sole discretion.</li>
            <li>We may request evidence (photos, order details) before taking action.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>7. Favorites Feature</h2>
          <h3>From User Side</h3>
          <ul>
            <li>You may save items to Favorites for convenience.</li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>Favorite items may become unavailable without notice.</li>
            <li>We do not guarantee availability of any saved item.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>8. Help & Support</h2>
          <h3>Support Channels</h3>
          <ul>
            <li>Email: <a href={`mailto:${APP_CONFIG.supportEmail || 'support@foodpark.in'}`} className="fp-contact-link">{APP_CONFIG.supportEmail || 'support@foodpark.in'}</a></li>
            <li>Phone: <a href={`tel:${APP_CONFIG.contactPhone1?.replace(/[^0-9+]/g, '') || '917002373381'}`} className="fp-contact-link">{APP_CONFIG.contactPhone1 || '+91 700 237 3381'}</a>, <a href={`tel:${APP_CONFIG.contactPhone2?.replace(/[^0-9+]/g, '') || '919101133438'}`} className="fp-contact-link">{APP_CONFIG.contactPhone2 || '+91 910 113 3438'}</a></li>
          </ul>
          <h3>Support Hours</h3>
          <ul>
            <li>9:00 AM – 10:00 PM (IST)</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>9. Account Logout & Termination</h2>
          <h3>From User Side</h3>
          <ul>
            <li>You may log out at any time.</li>
            <li>You may request permanent deletion of your account.</li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>Account deletion is permanent and irreversible.</li>
            <li>Upon deletion:
              <ul>
                <li>Personal data (name, email, phone, address) is deleted</li>
                <li>Order history and analytics data may be retained for legal and business purposes</li>
              </ul>
            </li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>10. Privacy & Data Usage</h2>
          <h3>From User Side</h3>
          <ul>
            <li>You consent to the collection and use of your data as described in our Privacy Policy.</li>
          </ul>
          <h3>From Food Park Side</h3>
          <ul>
            <li>We collect only data necessary to provide the Service.</li>
            <li>Data is used for:
              <ul>
                <li>Order fulfillment</li>
                <li>Customer support</li>
                <li>Service improvement and analytics</li>
              </ul>
            </li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>11. Prohibited Activities</h2>
          <p>Users must not:</p>
          <ul>
            <li>Use the app for unlawful purposes</li>
            <li>Provide false or misleading information</li>
            <li>Abuse customer support or delivery partners</li>
            <li>Attempt to disrupt or hack the Service</li>
          </ul>
          <p>Food Park reserves the right to take legal action if required.</p>
        </section>

        <section className="fp-legal-section">
          <h2>12. Intellectual Property</h2>
          <h3>From Food Park Side</h3>
          <ul>
            <li>All content, logos, designs, and branding belong to Food Park.</li>
            <li>Unauthorized use, reproduction, or distribution is prohibited.</li>
          </ul>
          <h3>From User Side</h3>
          <ul>
            <li>You may not copy, modify, or distribute any part of the Service without permission.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>13. Limitation of Liability</h2>
          <ul>
            <li>Food Park is not liable for indirect, incidental, or consequential damages.</li>
            <li>Our liability, if any, shall not exceed the value of the order placed by the user.</li>
          </ul>
        </section>

        <section className="fp-legal-section">
          <h2>14. Changes to Terms</h2>
          <h3>From Food Park Side</h3>
          <ul>
            <li>We may update these Terms at any time.</li>
            <li>Continued use of the app after changes constitutes acceptance of the updated Terms.</li>
          </ul>
        </section>

        <section className="fp-legal-section fp-legal-section-contact">
          <h2>15. Contact Information</h2>
          <p>For questions regarding these Terms:</p>
          <p>
            Email: <a href={`mailto:${APP_CONFIG.supportEmail || 'support@foodpark.in'}`} className="fp-contact-link">{APP_CONFIG.supportEmail || 'support@foodpark.in'}</a>
          </p>
          <p className="fp-legal-copyright">
            © 2025 Food Park. All rights reserved.
          </p>
        </section>
      </div>
    </div>
  )
}


