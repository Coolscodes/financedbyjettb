export default function Home() {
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


      {/* HERO */}
      <section className="px-4 py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
            Arizona wholesale mortgage broker
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Fast, transparent mortgages with low costs and no surprises.
          </h1>

          <p className="mt-4 text-sm text-slate-600 md:text-base">
            I am a wholesale mortgage broker for all of Arizona. I shop more than
            120 lenders and cap my compensation at a{" "}
            <span className="font-semibold">$3,500 MAX</span>. My fee is paid by
            the lender, not you. The focus stays on your rate, your payment and
            your cash to close, not a huge commission.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/upload-loan-estimate"
              className="rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
            >
              Upload Loan Estimate
            </a>
            <a
              href="#get-started"
              className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Get Pre Approved
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600">
            <span className="rounded-full border border-slate-300 bg-white px-3 py-1">
              120 plus wholesale lenders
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

      {/* SAVINGS CARD */}
      <section className="px-4 pb-10">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
              How pricing can change with a capped broker
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              Example on a $500,000 loan amount
            </p>

            <div className="mt-4 space-y-3 text-xs text-slate-700">
              <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="font-semibold text-slate-900">Typical retail lender</p>
                <p className="mt-1 text-slate-600">
                  Often 2 to 3 percent of the loan amount in compensation
                </p>
                <p className="mt-2 font-semibold text-rose-600">
                  $10,000 to $15,000 in built in cost
                </p>
              </div>
              <div className="flex flex-col items-center rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3">
                <p className="font-semibold text-slate-900">FinancedByJett</p>
                <p className="mt-1 text-slate-600">
                  Lender paid broker compensation capped at a $3,500 MAX
                </p>
                <p className="mt-2 font-semibold text-blue-700">
                  About $3,500 in broker comp
                </p>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-slate-500">
              This is an example, not a quote. Actual pricing depends on your full
              application and current market conditions. This is not a commitment
              to lend.
            </p>
          </div>
        </div>
      </section>

      {/* WHO I HELP */}
      <section className="px-4 pb-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Who I help in Arizona
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            I work with serious buyers, homeowners and investors who want clear
            numbers, fast answers and elite service across Arizona.
          </p>

          <div className="mt-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">
                First time and repeat buyers
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                You will see payment, down payment and closing costs broken down in
                plain language. No confusing jargon. No surprises at the closing
                table.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">
                Homeowners looking to refinance
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                I compare your current loan with competitive wholesale options so you
                can see if changing the rate or term actually helps your long term
                plan.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">
                Investors and house hackers
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                I help you think through payment, rent, cash flow and long term cost
                so your financing supports your investment strategy instead of
                fighting it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY A WHOLESALE BROKER */}
      <section className="border-t border-slate-200 bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Why FinancedByJett instead of a random bank or call center
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            I am not tied to one bank. I am tied to your outcome. That means
            competitive wholesale pricing, a $3,500 MAX comp cap, and one person
            who owns your file from day one to closing.
          </p>

          <div className="mt-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Extremely competitive interest rates
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                With access to more than 120 wholesale lenders, I can look for
                aggressive pricing that fits your scenario instead of forcing you
                into one retail rate sheet.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Minimal closing costs when possible
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                My compensation is capped at a $3,500 MAX and paid by the lender.
                That makes it easier to structure deals with cleaner fees and less
                fluff on your closing disclosure.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Elite service and communication
              </h3>
              <p className="mt-2 text-xs text-slate-600">
                You are not a ticket number. You get direct access to me by phone,
                text and email. I keep your agent in the loop and solve problems
                before they become delays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Simple, aggressive, transparent process
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            I keep the steps simple so we can move fast and keep you informed the
            entire way.
          </p>

          <div className="mt-7 space-y-4">
            {[
              {
                step: "1",
                title: "Connect",
                text: "You fill out a short form or reach out and we talk through your goals, budget and timeline."
              },
              {
                step: "2",
                title: "Price and compare",
                text: "I shop competitive wholesale lenders and show you a clear side by side view of your options."
              },
              {
                step: "3",
                title: "Lock and move",
                text: "We lock in the option that fits best and push your file through underwriting with tight communication."
              },
              {
                step: "4",
                title: "Close and review",
                text: "You close on your home or refinance and I stay available as your long term mortgage contact in Arizona."
              }
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
              >
                <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-xs font-semibold text-white">
                  {item.step}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOAN PROGRAMS */}
      <section
        id="loan-programs"
        className="border-t border-slate-200 bg-white px-4 py-12"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Loan programs I work with across Arizona
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            I offer a full menu of FHA, Conventional, VA, Jumbo, DSCR, purchase and
            refinance options so you are not boxed into one product.
          </p>

          <div className="mt-7 space-y-4">
            {[
              {
                title: "Conventional loans",
                text: "Great for well qualified buyers who want strong pricing and clean terms."
              },
              {
                title: "FHA loans",
                text: "Flexible credit and low down payment options that can help many first time buyers."
              },
              {
                title: "VA loans",
                text: "Zero down options for eligible veterans and service members with clear guidance on fees."
              },
              {
                title: "Jumbo loans",
                text: "Financing for higher priced homes with competitive wholesale structures."
              },
              {
                title: "DSCR and investor loans",
                text: "Financing options for rentals and investors where the property income matters most."
              },
              {
                title: "Refinance options",
                text: "Rate and term or cash out options so you can see if adjusting your loan makes sense."
              }
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS PREVIEW */}
      <section className="border-t border-slate-200 bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Arizona clients trust FinancedByJett
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Real buyers and homeowners who wanted sharp pricing, minimal closing
            costs and a responsive loan officer.
          </p>

          <div className="mt-7 space-y-4">
            {[
              {
                name: "First time buyer in Mesa",
                text: "Jett walked us through every number and helped us compare offers. The wholesale option he found cut our costs and the communication was on point the whole way.",
                tag: "Purchase"
              },
              {
                name: "Family refinance in Phoenix",
                text: "We were unsure if a refinance was worth it. Jett laid out the math clearly and we ended up with a payment and structure that matched our long term plan.",
                tag: "Refinance"
              },
              {
                name: "Veteran buyer in Tucson",
                text: "As a VA buyer I wanted someone who knew the program and respected my time. Jett delivered a competitive VA option and kept us informed from start to finish.",
                tag: "VA purchase"
              }
            ].map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-center shadow-sm"
              >
                <p className="text-xs font-semibold text-slate-900">
                  {review.name}
                </p>
                <p className="mt-2 text-xs text-slate-700">{review.text}</p>
                <p className="mt-3 text-[11px] font-medium text-blue-700">
                  {review.tag}
                </p>
              </div>
            ))}
          </div>

          <a
            href="/reviews"
            className="mt-6 inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            View more client stories
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="border-t border-slate-200 bg-white px-4 py-12"
      >
        <div className="mx-auto max-w-3xl text-center md:text-left">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl text-center">
            Frequently asked questions
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base text-center">
            Straight answers about how I work, how I get paid and how I help you
            compare options.
          </p>

          <div className="mt-6 space-y-3">
            {[
              {
                q: "How does your $3,500 MAX compensation work",
                a: "Retail lenders often earn 2 to 3 percent of the loan amount in compensation. On a $500,000 loan that can be $10,000 to $15,000. As a wholesale broker my compensation is capped at a $3,500 MAX and it is paid by the lender, not by you."
              },
              {
                q: "Do you really compare multiple lenders for me",
                a: "Yes. I work with many wholesale lenders that all price loans differently. I look for strong pricing and a structure that matches your goals instead of forcing you into a single bank product."
              },
              {
                q: "Can you review a loan estimate I already have",
                a: "Yes. Upload your current loan estimate and I will build a simple side by side comparison. If your current offer is already strong I will tell you that. If I can improve it you will see how and why."
              },
              {
                q: "Does this pull my credit",
                a: "I can review a loan estimate without pulling your credit. If you choose to move forward with a full pre approval, we complete an application and run credit at that time."
              }
            ].map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="text-sm font-medium text-slate-900">
                    {item.q}
                  </span>
                  <span className="text-lg text-slate-400 group-open:rotate-90">
                    →
                  </span>
                </summary>
                <p className="mt-2 text-xs text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* GET STARTED CTA */}
      <section
        id="get-started"
        className="border-t border-slate-200 bg-slate-50 px-4 py-12"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Ready to see how strong your numbers can get
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Upload your loan estimate or start a new pre approval. I will come back
            with clear, transparent numbers so you can make a confident decision.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/upload-loan-estimate"
              className="rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
            >
              Upload Loan Estimate
            </a>
            <a
              href="#get-started"
              className="rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Get Pre Approved
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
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
            <p className="text-[11px] text-slate-500">
              Serving all of Arizona including Queen Creek, San Tan Valley, Phoenix,
              Scottsdale, Tempe, Mesa, Chandler, Gilbert, Ahwatukee, Glendale,
              Peoria, Surprise, Goodyear, Avondale, Tucson, Casa Grande, Flagstaff,
              Fountain Hills, Cave Creek and Maricopa.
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
