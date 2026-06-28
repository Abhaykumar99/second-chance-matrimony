export default function TermsPage() {
  const sections = [
    { title: "Acceptance of Terms", content: "By accessing or using Second Chance Matrimony, you agree to be bound by these Terms and Conditions. If you disagree, please do not use our platform." },
    { title: "Eligibility", content: "You must be at least 18 years old and legally eligible to marry in your jurisdiction to use this platform." },
    { title: "User Responsibilities", content: "You are responsible for the accuracy of your profile information. Providing false information is strictly prohibited and may result in account termination." },
    { title: "Prohibited Conduct", content: "Harassment, spam, fraud, impersonation, and any form of inappropriate behavior are strictly prohibited on our platform." },
    { title: "Privacy", content: "Our Privacy Policy governs how we collect and use your data. By using our platform, you consent to our Privacy Policy." },
    { title: "Termination", content: "We reserve the right to suspend or terminate accounts that violate our terms or engage in prohibited conduct." },
  ];
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card p-8 lg:p-12">
          <h1 className="font-display font-bold text-4xl text-gray-900 mb-2">Terms &amp; Conditions</h1>
          <p className="text-gray-500 mb-8">Last updated: May 1, 2024</p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Please read these Terms and Conditions carefully before using Second Chance Matrimony.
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
