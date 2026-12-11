import { IoIosCall } from "react-icons/io";
import { MdAttachEmail } from "react-icons/md";
import { FaSquareGithub, FaLinkedin, FaLocationDot } from "react-icons/fa6";
import { BsFillPersonVcardFill } from "react-icons/bs";

const coreSkills = [
  "JavaScript",
  "React.js",
  "Vite",
  "React Router",
  "Tailwind CSS",
  "HTML5",
];
const learningSkills = ["Python", "SQL", "PostgreSQL"];

const strengths = [
  "Analytical Thinking",
  "Problem Solving",
  "Time Management",
  "Team Collaboration",
  "Quick Learning",
];

const educationItems = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "IGNOU",
    meta: "Completed",
  },
  {
    degree: "Senior Secondary (Class XII) — CBSE Board",
    institution: "CBSE",
    meta: "Completed",
  },
  {
    degree: "Secondary (Class X) — CBSE Board",
    institution: "CBSE",
    meta: "Completed",
  },
];

const App = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-6 px-3 print:min-h-0 print:bg-white print:p-0 font-sans text-slate-800">
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 8mm;
          }
          html, body {
            width: 194mm;
            height: 281mm;
            margin: 0;
            padding: 0;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>

      {/* Single-Page A4 Container: 210mm x 297mm on screen, 194mm x 281mm inside 8mm print margins */}
      <main className="mx-auto flex flex-col w-full max-w-[210mm] min-h-[297mm] bg-white shadow-sm ring-1 ring-slate-200 rounded-lg overflow-hidden print:w-[194mm] print:max-w-[194mm] print:h-[281mm] print:min-h-[281mm] print:max-h-[281mm] print:shadow-none print:ring-0 print:rounded-none">
        {/* Header: Split Executive Layout */}
        <header className="border-b-2 border-slate-200 bg-slate-50/70 px-6 py-4 print:px-5 print:py-3.5 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between print:flex-row print:items-center print:justify-between gap-4">
            {/* Left: Name, Title & Location Stacked */}
            <div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-1.5 rounded-full bg-sky-600 shrink-0" />
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
                  Sourabh
                </h1>
              </div>

              <div className="mt-1.5 pl-4.5 flex flex-col items-start gap-1.5">
                <p className="text-base font-semibold tracking-wide text-sky-700">
                  Frontend / Web Developer
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100/80 px-2.5 py-0.5 text-xs font-medium text-sky-800 ring-1 ring-sky-200/70">
                  <FaLocationDot size={11} className="text-sky-600 shrink-0" />
                  New Delhi, India
                </span>
              </div>
            </div>

            {/* Right: Uniformly Styled Contact & Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-[13px] font-medium text-slate-700 border-t sm:border-t-0 sm:border-l print:border-t-0 print:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-6 print:pt-0 print:pl-6">
              {/* 1. Number */}
              <a
                href="tel:+917836980550"
                className="inline-flex items-center gap-2 hover:text-sky-700 transition-colors"
              >
                <IoIosCall size={15} className="text-sky-600 shrink-0" />
                <span>+91 7836980550</span>
              </a>

              {/* 2. LinkedIn */}
              <a
                href="https://www.linkedin.com/in/sourabh-bhandari-b71b78299"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 underline hover:text-sky-700 transition-colors"
              >
                <FaLinkedin size={15} className="text-sky-600 shrink-0" />
                <span>LinkedIn</span>
              </a>

              {/* 3. Portfolio */}
              <a
                href="https://portfolio-orcin-iota-bfsx2il3c4.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 underline hover:text-sky-700 transition-colors"
              >
                <BsFillPersonVcardFill
                  size={14}
                  className="text-sky-600 shrink-0"
                />
                <span>Portfolio</span>
              </a>

              {/* 4. GitHub */}
              <a
                href="https://github.com/Sourabh037"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 underline hover:text-sky-700 transition-colors"
              >
                <FaSquareGithub size={15} className="text-sky-600 shrink-0" />
                <span>Sourabh</span>
              </a>

              {/* 5. Email */}
              <a
                href="mailto:bhandarisourabh2003@gmail.com"
                className="inline-flex items-center gap-2 text-blue-600 underline hover:text-sky-700 transition-colors sm:col-span-2 print:col-span-2"
              >
                <MdAttachEmail size={15} className="text-sky-600 shrink-0" />
                <span>bhandarisourabh2003@gmail.com</span>
              </a>
            </div>
          </div>
        </header>

        {/* Full-Height Stretched Two-Column Body: Left 8 cols / Right 4 cols */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 print:grid-cols-12 items-stretch">
          {/* Left Column: Exact Profile-to-Experience Gap + ~80%+ Height Experience */}
          <div className="sm:col-span-8 print:col-span-8 flex flex-col p-6 print:p-5 gap-5">
            {/* Reference Gap: mb-2.5 heading + gap-5 column gap */}
            <section
              aria-labelledby="summary-heading"
              className="shrink-0 break-inside-avoid"
            >
              <div className="border-b-2 border-slate-200 pb-1.5 mb-2.5">
                <h2
                  id="summary-heading"
                  className="text-base font-bold uppercase tracking-wide text-slate-900"
                >
                  Profile
                </h2>
              </div>

              <p className="text-[13.5px] sm:text-[14px] leading-[1.48] text-slate-600">
                Frontend Developer with a BCA degree from IGNOU and hands-on
                experience building responsive, component-driven web
                applications using React.js, Vite, React Router, and Tailwind
                CSS. Focused on writing clean, maintainable code and delivering
                structured user workflows while expanding skills in Python and
                SQL.
              </p>
            </section>

            {/* Experience: Covers ~80%+ of left column and stays strictly on 1 A4 page */}
            <section
              aria-labelledby="experience-heading"
              className="flex-1 flex flex-col break-inside-avoid"
            >
              <div className="border-b-2 border-slate-200 pb-1.5 mb-2.5">
                <h2
                  id="experience-heading"
                  className="text-base font-bold uppercase tracking-wide text-slate-900"
                >
                  Experience
                </h2>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/50 p-4 print:p-3.5">
                {/* Role Header */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/80 pb-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Frontend Developer Intern
                    </h3>
                    <p className="text-[13px] font-semibold text-sky-700 mt-0.5">
                      NICHEVISION TECHNOLOGIES SOLUTIONS
                    </p>
                  </div>
                  <span className="rounded-md bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                    2 Months
                  </span>
                </div>

                {/* 3-Line Role Overview Above Deliverables */}
                <p className="text-[13.5px] sm:text-[14px] leading-[1.46] text-slate-700">
                  Working as a Frontend Developer Intern, assisting the team
                  with frontend development and website structuring tasks.
                  Completed two assignments involving a React-based License
                  Management System and a WordPress website structure.
                </p>

                {/* Project 1: Main Work */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h4 className="text-[13px] font-bold uppercase tracking-wide text-slate-900">
                      License Management System
                    </h4>
                    <span className="text-xs font-semibold text-sky-700">
                      React.js · Tailwind CSS 4 · JavaScript
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-[13.5px] sm:text-[14px] leading-[1.45] text-slate-600 list-disc pl-4 marker:text-sky-600">
                    <li>
                      Architected a centralized license lifecycle dashboard
                      managing client registration, temporary draft saving,
                      validation, license generation, active expiry tracking,
                      and record revalidation workflows.
                    </li>
                    <li>
                      Built interactive KPI summary cards (total clients,
                      active, expiring within 30 days, pending validation, and
                      expired), multi-section client search, and conditional
                      record-locking rules using React state.
                    </li>
                    <li>
                      Designed a structured multi-step UI featuring sidebar
                      navigation, login/profile screens, and history tracking to
                      enforce clean state transitions across every workflow stage.
                    </li>
                  </ul>
                </div>

                {/* Project 2: WordPress Website & Enquiry System */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h4 className="text-[13px] font-bold uppercase tracking-wide text-slate-900">
                      WordPress Website &amp; Enquiry System
                    </h4>
                    <span className="text-xs font-semibold text-sky-700">
                      WordPress · Astra · WooCommerce · Code Snippets
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-[13.5px] sm:text-[14px] leading-[1.45] text-slate-600 list-disc pl-4 marker:text-sky-600">
                    <li>
                      Developed a structured product showcase website using
                      WordPress, Astra theme, and WooCommerce, with custom
                      code managed through Code Snippets.
                    </li>
                    <li>
                      Implemented a product enquiry workflow with product
                      selection and email submission, sending customer details
                      along with selected product information.
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Skills, Strengths & Education */}
          <aside className="sm:col-span-4 print:col-span-4 flex flex-col justify-between border-t sm:border-t-0 sm:border-l print:border-t-0 print:border-l border-slate-200 bg-slate-50/60 p-6 print:p-5">
            <div className="flex flex-col justify-between space-y-6">
              {/* Skills */}
              <section
                aria-labelledby="skills-heading"
                className="break-inside-avoid"
              >
                <h2
                  id="skills-heading"
                  className="text-base font-bold uppercase tracking-wide text-slate-900 border-b-2 border-slate-200 pb-1.5 mb-3"
                >
                  Skills
                </h2>

                <div className="space-y-3.5">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                      Core Stack
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {coreSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-sky-50 px-2.5 py-1 text-[13px] font-medium text-sky-800 ring-1 ring-sky-200/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                      Learning
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {learningSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-white px-2.5 py-1 text-[13px] font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Strengths */}
              <section
                aria-labelledby="strengths-heading"
                className="break-inside-avoid"
              >
                <h2
                  id="strengths-heading"
                  className="text-base font-bold uppercase tracking-wide text-slate-900 border-b-2 border-slate-200 pb-1.5 mb-3"
                >
                  Strengths
                </h2>

                <ul className="space-y-2 text-[13px] text-slate-700">
                  {strengths.map((strength) => (
                    <li
                      key={strength}
                      className="flex items-center gap-2.5 rounded-md bg-white/80 px-3 py-1.5 font-medium ring-1 ring-slate-200/80"
                    >
                      <span className="h-2 w-2 rounded-full bg-sky-600 shrink-0" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Education */}
              <section
                aria-labelledby="education-heading"
                className="break-inside-avoid"
              >
                <h2
                  id="education-heading"
                  className="text-base font-bold uppercase tracking-wide text-slate-900 border-b-2 border-slate-200 pb-1.5 mb-3"
                >
                  Education
                </h2>

                <ul className="space-y-2.5 text-[13px]">
                  {educationItems.map((item) => (
                    <li
                      key={item.degree}
                      className="break-inside-avoid rounded-md bg-white/80 px-3 py-2 ring-1 ring-slate-200/80"
                    >
                      <p className="font-semibold text-slate-800 leading-snug text-[13px]">
                        {item.degree}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {item.institution} · {item.meta}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="pt-3 border-t border-slate-200/80 text-[13px] font-medium text-slate-500">
              Open to Frontend &amp; Web Dev roles
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default App;