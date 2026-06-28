export default function PrivacyPage() {
  const sections = [
    { title: "Information We Collect", content: "We collect information you provide directly, such as your name, email, date of birth, and profile details. We also collect usage data to improve our services." },
    { title: "How We Use Your Information", content: "Your information is used to operate the platform, match you with compatible profiles, send you relevant notifications, and improve our services. We never sell your data." },
    { title: "Data Security", content: "We use industry-standard encryption and security measures to protect your personal data. All data is stored on secure servers with restricted access." },
    { title: "Your Rights", content: "You have the right to access, update, or delete your personal data at any time. You can also opt out of marketing communications." },
    { title: "Cookies", content: "We use cookies to improve your experience. You can control cookie settings through your browser preferences." },
    { title: "Contact Us", content: "For privacy-related concerns, contact us at privacy@scmatrimony.com or +91 98765 43210." },
  ];
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card p-8 lg:p-12">
          <h1 className="font-display font-bold text-4xl text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-500 mb-8">Last updated: May 1, 2024</p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            At Second Chance Matrimony, we are committed to protecting your privacy and ensuring the security of your personal information.
          </p>
          <div className="space-y-8">
            {sections.map((s, i) => (
              <div key={i}>
                <h2 className="font-display font-bold text-xl text-gray-900 mb-3">{i + 1}. {s.title}</h2>
                <p className="text-gray-600 leading-relaxed">{s.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
