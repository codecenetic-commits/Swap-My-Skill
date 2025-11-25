'use client';

import Script from 'next/script';
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type LegalClientPageProps = {
  schema: any;
};

export function LegalClientPage({ schema }: LegalClientPageProps) {
  const [activeSection, setActiveSection] = useState("privacy");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActiveSection(hash);
        
        // Scroll to the section after a short delay to ensure DOM is ready
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    };

    // Check for hash on initial load
    handleHashChange();
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case "terms":
        return <TermsOfService />;
      case "cookie":
        return <CookiePolicy />;
      case "security":
        return <SecurityPolicy />;
      default:
        return <PrivacyPolicy />;
    }
  };

  return (
    <>
      <Script
        id="legal-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      <div className="min-h-screen bg-white dark:bg-black">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link 
                href="/" 
                className="flex items-center space-x-2 text-gray-900 dark:text-white"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="font-medium">Back to home</span>
              </Link>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                Legal
              </h1>
              <div className="w-20"></div> {/* Spacer for alignment */}
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Section Navigation */}
            <div className="flex flex-wrap gap-2 mb-12 p-1 bg-gray-100 dark:bg-gray-900 rounded-lg">
              <button
                onClick={() => {
                  setActiveSection("privacy");
                  window.location.hash = "";
                }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSection === "privacy"
                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
                aria-label="Privacy Policy"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => {
                  setActiveSection("terms");
                  window.location.hash = "terms";
                }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSection === "terms"
                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
                aria-label="Terms of Service"
              >
                Terms of Service
              </button>
              <button
                onClick={() => {
                  setActiveSection("cookie");
                  window.location.hash = "cookie";
                }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSection === "cookie"
                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
                aria-label="Cookie Policy"
              >
                Cookie Policy
              </button>
              <button
                onClick={() => {
                  setActiveSection("security");
                  window.location.hash = "security";
                }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSection === "security"
                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
                aria-label="Security Policy"
              >
                Security
              </button>
            </div>

            {/* Content Area */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6 md:p-8">
              {renderSection()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function PrivacyPolicy() {
  return (
    <div id="privacy" className="prose prose-gray dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Privacy Policy</h1>
      
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Introduction</h2>
          <p className="text-gray-600 dark:text-gray-400">
            At SwapMySkill (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform for skill exchange services.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Information We Collect</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Personal Information:</strong> Name, email address, phone number, profile picture, and skills offered/seeking</li>
            <li><strong>Usage Data:</strong> Information about how you interact with our platform</li>
            <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers</li>
            <li><strong>Communication Data:</strong> Messages exchanged through our platform</li>
            <li><strong>Payment Information:</strong> Processed securely through third-party providers</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li>To facilitate skill exchanges between users</li>
            <li>To personalize your experience on our platform</li>
            <li>To communicate with you about your account and transactions</li>
            <li>To improve our services and develop new features</li>
            <li>To detect and prevent fraudulent activity</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Data Sharing and Disclosure</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            We may share your information with:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Other Users:</strong> As necessary to facilitate skill exchanges</li>
            <li><strong>Service Providers:</strong> Third parties who assist in operating our platform</li>
            <li><strong>Legal Compliance:</strong> When required by law or to protect our rights</li>
            <li><strong>Business Transfers:</strong> In connection with a merger or acquisition</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Data Security</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We implement industry-standard security measures to protect your information. However, no method of transmission over the Internet is 100% secure.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Your Rights</h2>
          <p className="text-gray-600 dark:text-gray-400">
            You have the right to access, update, or delete your personal information. Contact us at privacy@swapmyskill.com for assistance.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Changes to This Policy</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We may update this policy periodically. We will notify you of significant changes by email or through our platform.
          </p>
        </section>
      </div>
    </div>
  );
}

function TermsOfService() {
  return (
    <div id="terms" className="prose prose-gray dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Terms of Service</h1>
      
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        <strong>Effective Date:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Acceptance of Terms</h2>
          <p className="text-gray-600 dark:text-gray-400">
            By accessing or using SwapMySkill (&quot;Platform&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;) and all applicable laws and regulations.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Description of Service</h2>
          <p className="text-gray-600 dark:text-gray-400">
            SwapMySkill is a platform that enables users to exchange skills and services directly without monetary transactions. We act as a facilitator and are not involved in the actual exchange of services.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">User Obligations</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li>Provide accurate and complete registration information</li>
            <li>Maintain the confidentiality of your account credentials</li>
            <li>Comply with all applicable laws and regulations</li>
            <li>Respect the rights and dignity of other users</li>
            <li>Honor commitments made through the platform</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Prohibited Activities</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-3">Users shall not:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li>Engage in fraudulent or deceptive practices</li>
            <li>Harass, abuse, or harm other users</li>
            <li>Distribute illegal or harmful content</li>
            <li>Violate intellectual property rights</li>
            <li>Attempt to gain unauthorized access to the platform</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Intellectual Property</h2>
          <p className="text-gray-600 dark:text-gray-400">
            The Platform and its content are protected by copyright, trademark, and other intellectual property laws. You retain ownership of content you submit, but grant us a license to operate the service.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Disclaimers</h2>
          <p className="text-gray-600 dark:text-gray-400">
            The Platform is provided &quot;as is&quot; without warranties of any kind. We do not guarantee the quality, safety, or legality of skills exchanged through our platform.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Limitation of Liability</h2>
          <p className="text-gray-600 dark:text-gray-400">
            To the fullest extent permitted by law, SwapMySkill shall not be liable for any indirect, incidental, or consequential damages arising from your use of the platform.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Termination</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We may suspend or terminate your account at any time for violation of these Terms or for any other reason at our discretion.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Governing Law</h2>
          <p className="text-gray-600 dark:text-gray-400">
            These Terms shall be governed by the laws of [Jurisdiction], without regard to its conflict of law provisions.
          </p>
        </section>
      </div>
    </div>
  );
}

function CookiePolicy() {
  return (
    <div id="cookie" className="prose prose-gray dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Cookie Policy</h1>
      
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        <strong>Effective Date:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">What Are Cookies?</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Cookies are small text files stored on your device when you visit websites. They help websites function properly and provide information to site owners.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">How We Use Cookies</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            We use cookies to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Essential Cookies:</strong> Enable core functionality like user authentication</li>
            <li><strong>Performance Cookies:</strong> Analyze how visitors interact with our platform</li>
            <li><strong>Functionality Cookies:</strong> Remember your preferences and settings</li>
            <li><strong>Advertising Cookies:</strong> Deliver relevant advertisements (where applicable)</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Third-Party Cookies</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We may allow third-party service providers to place cookies on your device for analytics, advertising, and other purposes. These providers have their own privacy policies.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Managing Cookies</h2>
          <p className="text-gray-600 dark:text-gray-400">
            You can control and manage cookies through your browser settings. Note that disabling cookies may affect your experience on our platform.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Updates to This Policy</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We may update this Cookie Policy from time to time. Check this page regularly for changes.
          </p>
        </section>
      </div>
    </div>
  );
}

function SecurityPolicy() {
  return (
    <div id="security" className="prose prose-gray dark:prose-invert max-w-none">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Security Policy</h1>
      
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        <strong>Last Reviewed:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Our Commitment</h2>
          <p className="text-gray-600 dark:text-gray-400">
            SwapMySkill is committed to protecting your personal information and maintaining the security of our platform. We implement robust security measures to safeguard your data.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Technical Security Measures</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Encryption:</strong> All data transmitted between your device and our servers is encrypted using TLS</li>
            <li><strong>Authentication:</strong> Multi-factor authentication options for user accounts</li>
            <li><strong>Access Controls:</strong> Strict access controls limiting employee access to user data</li>
            <li><strong>Firewalls:</strong> Advanced firewall protection for our infrastructure</li>
            <li><strong>Monitoring:</strong> Continuous monitoring for suspicious activity</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Data Protection</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li><strong>Storage:</strong> Data is stored in secure, access-controlled environments</li>
            <li><strong>Retention:</strong> Data is retained only as long as necessary for business purposes</li>
            <li><strong>Anonymization:</strong> Personal data is anonymized when possible for analytics</li>
            <li><strong>Backups:</strong> Regular backups to prevent data loss</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">User Responsibilities</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400">
            <li>Use strong, unique passwords for your account</li>
            <li>Enable two-factor authentication when available</li>
            <li>Keep your contact information up to date</li>
            <li>Report suspicious activity immediately</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Incident Response</h2>
          <p className="text-gray-600 dark:text-gray-400">
            In the event of a security incident, we will promptly investigate and notify affected users and authorities as required by law.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Vulnerability Reporting</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We welcome responsible disclosure of security vulnerabilities. Please report potential issues to security@swapmyskill.com.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Regular Audits</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We conduct regular security audits and penetration testing to identify and address potential vulnerabilities.
          </p>
        </section>
      </div>
    </div>
  );
}

export default LegalClientPage;
