
import React, { useEffect } from 'react';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-10 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b pb-4">Privacy Policy</h1>
        
        <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Information Collected</h2>
            <p>
              Adaptica Tech Solutions collects information that you provide directly to us through our website contact forms, email communications, and business interactions. This may include your name, work email address, company name, phone number, and any other details provided during technical consultations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Data Usage</h2>
            <p>
              The information collected is used solely for professional purposes:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>To provide technical consultation and support services.</li>
              <li>To respond to your inquiries and project requests.</li>
              <li>To improve our industrial solutions and custom web applications.</li>
              <li>To maintain our business relationship and project communications.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Data Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal identification information to third parties. We may share information with trusted service providers who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Security Measures</h2>
            <p>
              We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information and data stored on our systems.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">User Rights</h2>
            <p>
              You have the right to access, correct, or request the deletion of your personal data held by Adaptica Tech Solutions. You may contact us at any time to update your preferences or request information about the data we maintain regarding your professional profile.
            </p>
          </section>

          <section className="bg-slate-50 p-6 rounded-xl">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at:</p>
            <a href="mailto:adapticatechsolutions@gmail.com" className="text-blue-600 font-semibold hover:underline">
              adapticatechsolutions@gmail.com
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
