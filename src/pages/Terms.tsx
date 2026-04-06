import React from "react";
import { Card } from "../components/UI";

const Terms = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="p-10 md:p-16 prose dark:prose-invert max-w-none">
        <h1 className="text-3xl font-bold mb-8">Terms of Service & Privacy Policy</h1>
        
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            By accessing and using PakDropSpy, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">2. Use of Service</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            PakDropSpy provides AI-powered product research tools. You agree to use these tools for lawful purposes only and in accordance with these terms.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">3. Privacy Policy</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            We value your privacy. We collect minimal data required to provide our services, such as your email address and usage patterns.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-400">
            <li>We do not sell your personal data to third parties.</li>
            <li>We use industry-standard security measures to protect your information.</li>
            <li>You can request deletion of your data at any time.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">4. Disclaimer</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            While we strive for accuracy, PakDropSpy's insights are AI-generated and should be used as a guide. We do not guarantee business success or specific profit margins.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">5. Contact</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            If you have any questions about these terms, please contact us at support@pakdropspy.com.
          </p>
        </section>
      </Card>
    </div>
  );
};

export default Terms;
