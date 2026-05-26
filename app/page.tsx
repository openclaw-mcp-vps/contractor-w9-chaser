export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Legal &amp; Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Automatically Chase<br />
          <span className="text-[#58a6ff]">Missing Contractor W-9s</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          Stop manually following up. W9 Chaser sends automated email sequences to contractors who haven&apos;t submitted their W-9 forms, tracks completion, and generates compliance reports — so you stay audit-ready.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start for $12/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-[#8b949e]">
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Automated email sequences</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> W-9 upload tracking</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Compliance reports</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-2">
            <span className="text-5xl font-bold text-white">$12</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to stay W-9 compliant</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited contractors',
              'Automated 3-step email sequences',
              'W-9 file upload & storage',
              'Real-time completion dashboard',
              'Downloadable compliance reports',
              'Email open & click tracking',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
          <p className="mt-4 text-xs text-[#8b949e]">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the automated chasing work?</h3>
            <p className="text-sm text-[#8b949e]">You add your contractors and W9 Chaser sends a customizable 3-step email sequence — an initial request, a reminder, and a final notice — until each contractor submits their W-9 form. You can set the timing between each email.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Where are the W-9 files stored?</h3>
            <p className="text-sm text-[#8b949e]">Contractors upload their W-9 directly through a secure link in the email. Files are stored encrypted and accessible only to your account. You can download them individually or as a bulk export for your records.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I generate reports for tax season?</h3>
            <p className="text-sm text-[#8b949e]">Yes. W9 Chaser generates a compliance report showing which contractors have submitted W-9s, which are pending, and a full audit trail of all email communications — perfect for tax season or IRS inquiries.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} W9 Chaser. All rights reserved.
      </footer>
    </main>
  )
}
