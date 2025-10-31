"use client"

export default function PrivacyPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto prose dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly to us, such as when you create an account, profile information, and communications.</p>
        
        <h2>2. How We Use Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services, to communicate with you, and for security purposes.</p>
        
        <h2>3. Information Sharing</h2>
        <p>We do not share personal information with third parties except as described in this policy or with your consent.</p>
        
        <h2>4. Data Security</h2>
        <p>We implement reasonable security measures to protect your information, though no method of transmission over the Internet is completely secure.</p>
        
        <h2>5. Your Rights</h2>
        <p>You have the right to access, update, or delete your personal information at any time by contacting us.</p>
        
        <h2>6. Cookies</h2>
        <p>We may use cookies and similar tracking technologies to enhance your experience on our platform.</p>
        
        <h2>7. Changes to This Policy</h2>
        <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy.</p>
      </div>
    </div>
  )
}