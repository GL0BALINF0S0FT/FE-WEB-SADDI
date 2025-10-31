"use client"

export default function TermsPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto prose dark:prose-invert">
        <h1>Terms of Service</h1>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2>1. Agreement to Terms</h2>
        <p>By accessing or using the DatingApp service, you agree to be bound by these Terms of Service.</p>
        
        <h2>2. Eligibility</h2>
        <p>You must be at least 18 years old to use this service.</p>
        
        <h2>3. Account Registration</h2>
        <p>To use certain features, you may be required to register for an account. You agree to provide accurate information.</p>
        
        <h2>4. User Conduct</h2>
        <p>You agree not to use the service for any unlawful purposes or to harass, abuse, or harm other users.</p>
        
        <h2>5. Privacy</h2>
        <p>Your privacy is important to us. Please review our Privacy Policy to understand how we collect and use your information.</p>
        
        <h2>6. Termination</h2>
        <p>We may terminate or suspend your account at our sole discretion without notice for conduct that we believe violates these Terms.</p>
        
        <h2>7. Changes to Terms</h2>
        <p>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of the revised terms.</p>
      </div>
    </div>
  )
}