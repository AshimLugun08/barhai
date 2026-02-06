import { motion } from "framer-motion";

export default function Terms() {
  const sections = [
    {
      title: "Introduction",
      content: "Bargahi is a digital platform that provides concessional travel passes to students and ensures weekly settlements for verified bus owners. By accessing and using Bargahi, you agree to these Terms & Conditions."
    },
    {
      title: "Eligibility",
      content: [
        "Students must verify their identity with a valid student ID and WhatsApp OTP.",
        "Bus Owners must complete full KYC (Name, Aadhaar, Bank details, Permit, Insurance).",
        "Minimum age requirement: Students must be 16+, and bus owners must be of legal age."
      ]
    },
    {
      title: "Student Pass & Wallet",
      content: [
        "Passes are available only to registered students.",
        "Validity: 3 months, with renewal options available in the app.",
        "QR passes must be scanned by authorized conductors.",
        "Wallet Recharge: Students can recharge their Bargahi wallet via UPI/Netbanking.",
        "Wallet balance is automatically deducted when QR passes are used.",
        "Insufficient wallet balance will prevent QR pass usage.",
        "Refunds are only available in cases of technical issues or activation failures."
      ]
    },
    {
      title: "Concession Rules",
      content: [
        "Students receive a 50% concession on fares.",
        "The remaining 50% is settled with bus owners through Bargahi’s escrow system.",
        "Concessions apply only to valid QR pass scans.",
        "Misuse (fake QR, pass sharing) will result in immediate cancellation of concessions and suspension of accounts."
      ]
    },
    {
      title: "Bus Owner Rules",
      content: [
        "Owners must provide complete KYC details.",
        "Once verified, profiles cannot be edited directly; corrections require a support ticket.",
        "Weekly settlements are processed via escrow: 90% payout to owners, 10% commission to Bargahi.",
        "Permit and insurance expiry alerts are sent via portal and WhatsApp.",
        "Fraud or false information will result in account suspension."
      ]
    },
    {
      title: "Payments & Settlements",
      content: [
        "All payments are processed through escrow gateways.",
        "Settlements occur on a weekly basis.",
        "Owners must have verified bank accounts.",
        "In case of disputes, Bargahi’s decision will be final."
      ]
    },
    {
      title: "Privacy & Data Security",
      content: [
        "Aadhaar and bank details are stored in masked format (XXXX‑XXXX‑1234).",
        "All data is secured with SSL and AES encryption.",
        "Bargahi will never share personal data with third parties without consent."
      ]
    },
    {
      title: "Misuse & Fraud Prevention",
      content: [
        "Fake QR codes, duplicate accounts, or false information will lead to account suspension.",
        "Admins have the authority to block/unblock accounts and force release settlements.",
        "Fraud detection alerts will trigger immediate investigation and action."
      ]
    },
    {
      title: "Support",
      content: [
        "Queries and complaints can be raised via WhatsApp Support or Email: support@bargahi.com.",
        "Social Media channels: Facebook | Instagram | Twitter.",
        "Standard response time: 24–48 hours for general queries."
      ]
    },
    {
      title: "10. Legal Compliance",
      content: [
        "Bargahi complies with local transport authority rules and SEBI escrow regulations.",
        "All legal disputes fall under the jurisdiction of Satna, Madhya Pradesh, India.",
        "Office Address: Satna, Madhya Pradesh, India",
        "GST and other tax compliance remain the responsibility of bus owners."
      ]
    },
    {
      title: "Changes to Terms",
      content: [
        "Bargahi may update these Terms & Conditions periodically.",
        "Updates will be published on the website and app.",
        "Continued use of the platform implies acceptance of updated terms."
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
            Terms & Conditions
          </motion.h1>
          <p className="text-slate-300">Last updated: February 04, 2026</p>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
          <div className="space-y-12">
            {sections.map((section, idx) => (
              <section key={idx}>
                <h2 className="text-2xl font-bold mb-4 text-slate-900">{section.title}</h2>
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
              </section>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-slate-100 text-center">
            <p className="text-slate-500 mb-4">
              By accessing and using Bargahi, you agree to our Terms & Conditions and Privacy Policy.
            </p>
            <p className="font-bold text-slate-900">Bargahi – Trusted Student Travel Partner.</p>
            <p className="text-primary mt-2">support@bargahi.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
