export default function UploadLoanEstimatePage() {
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
              Upload your loan estimate
            </p>
  
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              See how your current quote stacks up against competitive wholesale pricing.
            </h1>
  
            <p className="mt-4 text-sm text-slate-600 md:text-base">
              If a lender already gave you a loan estimate, you are not locked in. Upload
              it here and I will build a side by side comparison using aggressive
              wholesale options with a $3,500 MAX broker comp. You will see the numbers
              clearly so you can decide what is best.
            </p>
  
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-700">
              <span className="rounded-full border border-slate-300 bg-white px-3 py-1">
                Arizona mortgage broker
              </span>
              <span className="rounded-full border border-slate-300 bg-white px-3 py-1">
                $3,500 MAX broker compensation
              </span>
              <span className="rounded-full border border-slate-300 bg-white px-3 py-1">
                Extremely competitive interest rates
              </span>
            </div>
          </div>
        </section>
  
        {/* Info card */}
        <section className="px-4 pb-6">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                What to upload
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-600">
                <li>A recent loan estimate from your lender</li>
                <li>Or a closing disclosure if you are looking at a refinance</li>
                <li>Make sure the rate, APR, loan amount and fees are visible</li>
              </ul>
              <p className="mt-3 text-[11px] text-slate-500">
                I use your documents only to review your options and build the
                comparison. Nothing is sold or added to marketing lists.
              </p>
            </div>
          </div>
        </section>
  
        {/* Form */}
        <section className="px-4 pb-12">
          <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
            <form className="space-y-6">
              {/* Contact info */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Full name
                  </label>
                  <input
                    type="text"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    placeholder="John Smith"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Email
                    </label>
                    <input
                      type="email"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="602 622 0238"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    How should I follow up
                  </label>
                  <select className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                    <option>Phone call</option>
                    <option>Text message</option>
                    <option>Email</option>
                  </select>
                </div>
              </div>
  
              {/* Loan info */}
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Are you buying or refinancing
                    </label>
                    <select className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                      <option>Purchase</option>
                      <option>Refinance</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Approximate loan amount
                    </label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="$400,000"
                    />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Property city in Arizona
                    </label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      placeholder="Phoenix, Mesa, Gilbert and so on"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Property type
                    </label>
                    <select className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                      <option>Single family home</option>
                      <option>Condo or townhouse</option>
                      <option>Multi unit</option>
                      <option>Investment property</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>
  
              {/* File upload */}
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Upload your loan estimate or closing disclosure
                </label>
                <p className="mt-1 text-[11px] text-slate-500">
                  You can upload a PDF or clear photo. If needed you can upload more than
                  one file.
                </p>
                <div className="mt-2 flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center">
                  <div>
                    <p className="text-xs font-medium text-slate-700">
                      Drag and drop or tap to upload
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Accepted types: PDF, JPG, PNG
                    </p>
                    <input
                      type="file"
                      multiple
                      className="mt-3 block w-full cursor-pointer text-[11px] text-slate-700"
                    />
                  </div>
                </div>
              </div>
  
              {/* Notes */}
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Anything specific you want me to look at
                </label>
                <textarea
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  rows={3}
                  placeholder="Example: beat this rate, lower my payment, help me reduce cash to close, shorten my term, compare two quotes and so on."
                />
              </div>
  
              {/* Submit */}
              <div className="space-y-2 text-center">
                <button
                  type="submit"
                  className="w-full rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  Send my estimate for review
                </button>
                <p className="text-[11px] text-slate-500">
                  This form does not pull your credit. If you decide to move forward
                  with a full application, we will complete that step together.
                </p>
              </div>
            </form>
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
  