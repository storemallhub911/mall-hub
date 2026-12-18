import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';

type PolicySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

const sections: PolicySection[] = [
  {
    title: '1. Introduction',
    paragraphs: [
      'Welcome to MallHub (“MallHub”, “we”, “our”, or “us”). MallHub is an AI-powered product discovery and opportunity platform that helps users discover, review, analyze, and track potential product opportunities using automated technologies and data analysis.',
      'This Privacy Policy explains what information may be collected when you visit or use the MallHub website, applications, and services, how that information may be used and shared, and the choices available to you.',
      'By using MallHub, you acknowledge the practices described in this Privacy Policy. If you do not agree with this Policy, please discontinue using the platform.',
    ],
  },
  {
    title: '2. Information We May Collect',
    paragraphs: ['Depending on how you use MallHub, we may collect the following categories of information:'],
    bullets: [
      'Account information: such as your name, username, email address, and other details you provide when creating or managing an account.',
      'Profile and preferences: information you choose to add to your account, including product interests, saved opportunities, and platform preferences.',
      'Platform activity: searches, product pages viewed, saved items, interactions with features, and settings or actions taken while using MallHub.',
      'Device and technical information: such as IP address, browser type, device type, operating system, language, and diagnostic or log information.',
      'Communications: information contained in messages, support requests, feedback, or other communications you send to us.',
      'Transaction-related information: records relating to subscriptions, deposits, withdrawals, or other platform transactions where those features are available. Payment card or wallet credentials may be handled by the relevant payment provider rather than stored directly by MallHub.',
      'Information you submit: files, images, receipts, or other material you choose to upload when using a platform feature.',
    ],
  },
  {
    title: '3. How We Use Information',
    paragraphs: ['We may use collected information for legitimate platform and operational purposes, including to:'],
    bullets: [
      'Create, authenticate, and manage user accounts.',
      'Provide, maintain, and improve MallHub features and services.',
      'Personalize product discovery, saved opportunities, alerts, and platform settings.',
      'Operate AI-assisted analysis, product research, and automated platform functions.',
      'Process and maintain records of requests, payments, deposits, withdrawals, or subscriptions where applicable.',
      'Respond to questions, support requests, and feedback.',
      'Monitor platform performance, troubleshoot errors, and protect the security and integrity of our systems.',
      'Detect, investigate, and help prevent fraud, misuse, unauthorized access, or other prohibited activity.',
      'Comply with applicable legal obligations and enforce our Terms & Conditions.',
    ],
  },
  {
    title: '4. AI, Automation and Product Data',
    paragraphs: [
      'MallHub may process product searches, preferences, platform interactions, and information from available data sources to generate product suggestions, comparisons, estimates, alerts, and other analytical results.',
      'Automated systems may use this information to identify patterns, rank opportunities, or provide features requested by users. AI-generated results can be incomplete or inaccurate and should be reviewed before you rely on them.',
      'We do not describe AI-generated product analysis as a guarantee of product availability, resale value, or profitability. Please review our Terms & Conditions for additional information about platform limitations.',
    ],
  },
  {
    title: '5. Cookies and Similar Technologies',
    paragraphs: [
      'MallHub may use cookies, local storage, and similar technologies to support essential website functions, remember preferences, maintain sessions, improve performance, and understand how the platform is used.',
      'You can control or delete cookies through your browser settings. If you block certain technologies, some parts of the website may not function as intended.',
    ],
  },
  {
    title: '6. When We May Share Information',
    paragraphs: ['We do not sell personal information as a standalone product. We may share information in limited circumstances, such as:'],
    bullets: [
      'Service providers: with hosting, database, analytics, security, customer support, communication, and payment providers that help operate MallHub.',
      'Third-party services you choose: when you use a feature that connects with or directs you to an external marketplace, payment service, or other third-party provider.',
      'Legal and safety purposes: where disclosure is reasonably necessary to comply with law, respond to valid legal requests, protect rights or safety, or investigate suspected fraud or security issues.',
      'Business changes: in connection with a proposed or completed merger, restructuring, financing, acquisition, or transfer of some or all of our business, subject to appropriate safeguards.',
      'With your direction: where you ask us or authorize us to share information.',
    ],
  },
  {
    title: '7. Third-Party Websites and Services',
    paragraphs: [
      'MallHub may contain links to or information from third-party marketplaces, retailers, payment providers, and other websites or services. Those third parties operate under their own privacy policies and terms.',
      'We do not control the privacy practices of independent third parties. Before providing information to them, you should review their applicable privacy notices and settings.',
    ],
  },
  {
    title: '8. Data Retention',
    paragraphs: [
      'We retain information for as long as reasonably necessary for the purposes described in this Policy, including to provide the platform, maintain account and transaction records, resolve disputes, enforce agreements, and meet legal or security requirements.',
      'Retention periods may vary depending on the type of information, the feature involved, and applicable legal obligations. When information is no longer required, we will take reasonable steps to delete it or otherwise handle it appropriately.',
    ],
  },
  {
    title: '9. Data Security',
    paragraphs: [
      'We use reasonable technical and organizational measures intended to protect information against unauthorized access, loss, misuse, alteration, or disclosure.',
      'No website, application, or electronic storage system can be guaranteed to be completely secure. You are responsible for keeping your login credentials confidential and notifying us if you believe your account has been accessed without permission.',
    ],
  },
  {
    title: '10. Your Choices and Privacy Rights',
    paragraphs: [
      'Depending on your location and applicable law, you may have rights to request access to, correction of, deletion of, or a copy of certain personal information, or to object to or restrict certain processing.',
      'You may also be able to update some account details through your MallHub account. To make a privacy-related request or ask a question, contact us using the details in the Contact section below. We may need to verify your identity before responding.',
      'Some information may need to be retained where required or permitted by law, or where it is necessary to maintain security, resolve disputes, or complete a transaction.',
    ],
  },
  {
    title: '11. International Data Processing',
    paragraphs: [
      'MallHub and its service providers may process or store information in countries other than the country where you live. Privacy and data protection laws may differ between locations.',
      'Where required, we will take steps intended to ensure that international transfers of personal information receive an appropriate level of protection under applicable law.',
    ],
  },
  {
    title: '12. Children’s Privacy',
    paragraphs: [
      'MallHub is not intended for children under the age at which they can legally consent to the processing of their personal information in their jurisdiction. We do not knowingly collect personal information from children in violation of applicable law.',
      'If you believe a child has provided personal information to us, please contact us so that we can review the matter and take appropriate steps.',
    ],
  },
  {
    title: '13. Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes to MallHub, our data practices, or applicable legal requirements.',
      'When we make changes, we will update the “Last Updated” date on this page. Where required by law, we will provide additional notice or request consent.',
    ],
  },
  {
    title: '14. Contact Information',
    paragraphs: [
      'If you have questions, concerns, or requests relating to this Privacy Policy or the handling of your information, please contact MallHub through the contact method made available on our website.',
    ],
    bullets: [
      'Company: Mall Hub',
      'Website: mallhubstore.com',
      'Business address: 14 Maple Street, Austin, TX 78701, USA',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-cream">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" aria-label="MallHub home">
            <Logo className="text-ink" markClassName="text-brand-600" />
          </Link>
          <Link
            href="/"
            className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition hover:border-brand-500 hover:text-brand-700"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8 rounded-2xl bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 px-6 py-9 text-white shadow-panel sm:px-10 sm:py-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-200">
            Legal information
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-base leading-7 text-brand-100">
            How MallHub collects, uses, and protects your information
          </p>
          <div className="mt-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-brand-50">
            Last Updated: December 18, 2026
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="h-fit rounded-xl border border-line bg-white p-5 lg:sticky lg:top-6">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
              On this page
            </h2>
            <nav className="space-y-2.5">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#section-${index + 1}`}
                  className="block text-sm leading-6 text-muted transition hover:text-brand-700"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="min-w-0 rounded-xl border border-line bg-white px-6 py-8 shadow-card sm:px-10 sm:py-11">
            <p className="mb-9 text-base leading-8 text-muted">
              Your privacy matters to us. Please read this Privacy Policy to understand how
              information is handled when you use MallHub.
            </p>

            <div className="space-y-10">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  id={`section-${index + 1}`}
                  className="scroll-mt-8 border-b border-line pb-9 last:border-0 last:pb-0"
                >
                  <h2 className="mb-4 text-xl font-semibold leading-8 tracking-tight text-ink sm:text-[22px]">
                    {section.title}
                  </h2>
                  <div className="space-y-4 text-[15px] leading-8 text-muted sm:text-base">
                    {section.paragraphs?.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                    {section.bullets && (
                      <ul className="list-disc space-y-3 pl-6 marker:text-brand-600">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="pl-1">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-brand-100 bg-brand-50 px-5 py-5 text-[15px] leading-8 text-brand-900">
              By using MallHub, you acknowledge that you have read this Privacy Policy. Your
              rights and our obligations remain subject to applicable privacy and data
              protection laws.
            </div>
          </article>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} MallHub. All rights reserved.</span>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/terms" className="transition hover:text-brand-700">
              Terms of Service
            </Link>
            <Link href="/privacy" className="text-brand-700">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-brand-700">
              Contact
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
