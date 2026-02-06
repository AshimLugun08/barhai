import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "1. Introduction",
      icon: "🔐",
      content: "Bargahi QR Pass App (“we”, “our”, “us”) is committed to protecting the privacy of students, bus operators, and all users of our platform. This policy outlines how we collect, use, store, and protect your personal information in compliance with applicable Indian laws and global data protection standards."
    },
    {
      title: "2. Information We Collect",
      icon: "📥",
      content: [
        "Personal Details: Name, mobile number, college name, student ID",
        "Travel Data: QR code, route, scan history, bus number",
        "Biometric Data: Face photo (for verification only)",
        "Device Data: Device ID, app usage logs",
        "Financial Data: UPI ID, payment history (for subscription and recharge)"
      ]
    },
    {
      title: "3. Purpose of Data Collection",
      icon: "🎯",
      content: [
        "Generate and validate QR travel passes",
        "Verify identity using face scan or photo",
        "Track travel history and subscription status",
        "Enable secure payments and renewals",
        "Prevent fraud, misuse, and unauthorized travel",
        "Improve app performance and user experience"
      ]
    },
    {
      title: "4. Data Protection & Security",
      icon: "🔒",
      content: "We use industry-standard encryption, secure servers, and access controls to protect your data. All biometric and financial data is stored in encrypted format and is accessible only to authorized personnel."
    },
    {
      title: "5. Data Sharing & Disclosure",
      icon: "🚫",
      content: [
        "Verified bus operators (for travel validation)",
        "Government authorities (if legally required)",
        "Payment gateways (for secure transactions)"
      ],
      footer: "We do not sell, rent, or share your personal data with advertisers or third-party marketers."
    },
    {
      title: "6. Your Rights",
      icon: "🧑‍⚖",
      content: [
        "Access your personal data",
        "Request correction or deletion",
        "Withdraw consent for face verification",
        "Raise concerns or complaints regarding data usage"
      ],
      footer: "To exercise these rights, contact us at: support@bargahi.com"
    },
    {
      title: "7. Third-Party Services",
      icon: "📱",
      content: "Our app may integrate with services like Google Play, Firebase, Razorpay, or UPI gateways. These services have their own privacy policies, which we encourage you to review."
    },
    {
      title: "8. Consent & Age Requirement",
      icon: "📄",
      content: "By using the Bargahi QR Pass App, you consent to the collection and use of your data as described in this policy. Users must be 13 years or older to use the app. For minors, parental consent may be required."
    },
    {
      title: "9. Policy Updates",
      icon: "🔁",
      content: "We may update this policy from time to time. All changes will be notified via app alerts or email. Continued use of the app after updates implies acceptance of the revised policy."
    },
    {
      title: "10. Contact Us",
      icon: "📞",
      content: [
        "Bargahi Services Pvt Ltd",
        "Address: Satna, Madhya Pradesh, India",
        "Email: support@bargahi.com",
        "Website: www.bargahi.com"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
        <div className="container px-4 md:px-6 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4 text-white"
          >
            Privacy Policy
          </motion.h1>
          <p className="text-slate-300">Effective Date: February 05, 2026</p>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
          <div className="space-y-12">
            {sections.map((section, idx) => (
              <section key={idx}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{section.icon}</span>
                  <h2 className="text-2xl font-bold text-slate-900">{section.title}</h2>
                </div>
                {Array.isArray(section.content) ? (
                  <ul className="space-y-3">
                    {section.content.map((item, i) => (
                      <li key={i} className="flex gap-3 text-slate-600 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-600 leading-relaxed">{section.content}</p>
                )}
                {section.footer && (
                  <p className="mt-4 text-slate-500 italic">{section.footer}</p>
                )}
              </section>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-slate-100 text-center">
            <p className="font-bold text-slate-900">Bargahi Services Pvt Ltd</p>
            <p className="text-primary mt-2">support@bargahi.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
