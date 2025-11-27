export default function ReviewsPage() {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-100 to-white text-slate-900">
        {/* Header */}
        <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            {/* Logo / Brand */}
            <a href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white text-lg font-semibold">
                FJ
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-tight text-slate-900">
                  FinancedByJett
                </span>
                <span className="text-xs text-slate-500">
                  Fast transparent mortgages with low costs and no surprises
                </span>
              </div>
            </a>
  
            {/* Nav */}
            <nav className="hidden items-center gap-6 text-[13px] font-medium text-slate-700 md:flex">
              <a href="/" className="hover:text-blue-700">
                Home
              </a>
              <a href="/reviews" className="hover:text-blue-700">
                Reviews
              </a>
              <a href="/#loan-programs" className="hover:text-blue-700">
                Loan Programs
              </a>
              <a href="/#faq" className="hover:text-blue-700">
                FAQs
              </a>
              <a href="/upload-loan-estimate" className="hover:text-blue-700">
                Upload LE
              </a>
              <a
                href="/pre-approval"
                className="rounded-full bg-blue-500 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600"
              >
                Get Pre Approved
              </a>
            </nav>
  
            {/* Mobile menu placeholder */}
            <button className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 md:hidden">
              Menu
            </button>
          </div>
        </header>

  
        {/* Hero */}
        <section className="px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
              Arizona client stories
            </p>
  
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Real people. Real numbers. Real transparency.
            </h1>
  
            <p className="mt-4 text-sm text-slate-600 md:text-base">
              Buyers, homeowners and investors across Arizona use FinancedByJett for
              extremely competitive interest rates, minimal closing costs and elite
              customer service. Here are examples of what that looks like in real life.
            </p>
  
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-700">
              <div className="flex items-center gap-1">
                <span>⭐</span>
                <span>⭐</span>
                <span>⭐</span>
                <span>⭐</span>
                <span>⭐</span>
              </div>
              <span>Clients mention communication and clarity again and again</span>
            </div>
          </div>
        </section>
  
        {/* Reviews list */}
        <section className="px-4 pb-12">
          <div className="mx-auto max-w-3xl space-y-4">
            {/* Review 1 */}
            <article className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-900">
                First time buyer in Mesa
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                FHA purchase, Arizona
              </p>
              <p className="mt-3 text-xs text-slate-700">
                Jett slowed everything down and walked us through each number so we
                actually understood our payment and closing costs. He compared our
                original bank quote with a wholesale option and showed us the difference
                in a way that was easy to follow. Communication was fast and there were
                no surprises at closing.
              </p>
            </article>
  
            {/* Review 2 */}
            <article className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-900">
                Homeowners refinancing in Phoenix
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Conventional refinance, Arizona
              </p>
              <p className="mt-3 text-xs text-slate-700">
                We had talked to another lender but were not confident about the fees
                and long term impact. Jett laid out what we had, then showed us a
                wholesale option side by side. We could see the payment change, the
                costs and the break even point very clearly. We never felt pressured
                and the process was smooth.
              </p>
            </article>
  
            {/* Review 3 */}
            <article className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-900">
                VA buyer in Tucson
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                VA purchase, Arizona
              </p>
              <p className="mt-3 text-xs text-slate-700">
                As a veteran I needed someone who respected my benefits and my time.
                Jett helped us understand the VA funding fee, the payment and how the
                loan would look long term. The rate and costs were extremely
                competitive and he kept us updated all the way through underwriting and
                closing.
              </p>
            </article>
  
            {/* Review 4 */}
            <article className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-900">
                Investor in the East Valley
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                DSCR and rental property focus
              </p>
              <p className="mt-3 text-xs text-slate-700">
                I am building a portfolio and wanted someone who understands both
                numbers and strategy. Jett compared different investor loan options and
                showed me how they would affect cash flow and long term cost. It felt
                like a partnership instead of a sales pitch.
              </p>
            </article>
          </div>
        </section>
  
        {/* Summary and CTA */}
        <section
          id="cta"
          className="border-t border-slate-200 bg-slate-50 px-4 py-12"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              Want the same clarity on your mortgage
            </h2>
            <p className="mt-2 text-sm text-slate-600 md:text-base">
              If you already have a loan estimate, I can review it and compare it with
              competitive wholesale options. If your current quote is already strong,
              I will tell you. If I can improve it, you will see exactly how.
            </p>
  
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/upload-loan-estimate"
                className="rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
              >
                Upload Loan Estimate
              </a>
              <a
                href="/"
                className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                Go back to Home
              </a>
            </div>
  
            <p className="mt-3 text-[11px] text-slate-500">
              No obligation. No spam. Just straight answers on your numbers.
            </p>
          </div>
        </section>
  
        {/* Footer */}
        <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
          <div className="mx-auto max-w-4xl px-4 py-8 md:py-10">
            <div className="space-y-3 text-center">
              <p className="text-sm font-semibold text-white">
                FinancedByJett
              </p>
              <p className="text-xs text-slate-400">
                Fast transparent mortgages with low costs and no surprises.
              </p>
              <p className="text-xs text-slate-400">
                Phone: 602 622 0238 • Email: Bryden@BarrettFinancial.com
              </p>
              <p className="text-xs text-slate-500">
                Loan Originator NMLS 2641829 • Barrett Financial Group NMLS 181106
              </p>
            </div>
            <div className="mt-4 border-t border-slate-800 pt-3 text-center text-[11px] text-slate-500">
              Copyright © {new Date().getFullYear()} FinancedByJett. Equal Housing
              Lender. Information is for educational purposes only and is not a
              commitment to lend.
            </div>
          </div>
        </footer>
      </main>
    );
  }
  