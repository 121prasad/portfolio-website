import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />

      {/* HERO */}
<section className="min-h-screen flex items-center px-6 bg-gradient-to-b from-black via-gray-950 to-black">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT SIDE */}
    <div>
      <h1 className="text-5xl md:text-6xl font-bold leading-tight">
        Hi, I'm{" "}
        <span className="text-blue-500 whitespace-nowrap">
          Prasad Tikkal
        </span>
      </h1>

      <h2 className="text-2xl md:text-3xl mt-6 font-semibold text-gray-300">
        Data Analyst & Power BI Developer
      </h2>

     <p className="mt-6 text-gray-400 text-base leading-relaxed max-w-2xl text-justify">
  I am a Power BI Developer and Data Analyst specializing in transforming complex data into meaningful insights through interactive and visually compelling dashboards. I leverage Power BI to design data-driven solutions that enhance decision-making and business performance. Alongside analytics, I develop scalable and efficient web applications focused on performance, usability, and impact.
</p>

<p className="mt-4 text-base font-medium text-gray-200 max-w-2xl">
  I believe that thinking like a business owner transforms data analysis into strategic, value-driven decisions.
</p>
     

      {/* BUTTONS */}
      <div className="mt-10 flex gap-5 flex-wrap">

        {/* PRIMARY */}
        <a
          href="#projects"
          className="px-7 py-3 rounded-lg font-semibold 
          bg-gradient-to-r from-blue-600 to-blue-500 
          hover:from-blue-500 hover:to-blue-400
          transition duration-300 shadow-lg hover:shadow-blue-500/40"
        >
          View Projects
        </a>

        {/* SECONDARY */}
        <a
          href="#contact"
          className="px-7 py-3 rounded-lg font-semibold 
          border border-blue-500 text-blue-400
          hover:bg-blue-500 hover:text-white
          transition duration-300"
        >
          Contact Me
        </a>

        {/* TERTIARY */}
        <a
          href="/resume.pdf"
          className="px-7 py-3 rounded-lg font-semibold 
          bg-gray-800 text-gray-300
          hover:bg-gray-700 hover:text-white
          transition duration-300"
        >
          Download Resume →
        </a>

      </div>
    </div>

    {/* RIGHT SIDE - PHOTO */}
<div className="flex justify-center relative">
  {/* Glow effect */}
  <div className="absolute w-80 h-80 bg-blue-500 rounded-full 
                  filter blur-3xl opacity-40 animate-pulse"></div>

  {/* Main Image */}
  <Image
    src="/images/prasad.png"
    alt="Prasad Tikkal"
    width={320}
    height={320}
    className="rounded-full border-4 border-gray-800 shadow-2xl relative z-10 hover:scale-105 transition duration-500"
  />
</div>

  </div>
</section>

      {/* ABOUT */}
<section id="about" className="py-28 px-6 bg-gradient-to-b from-black to-gray-900">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
    
    {/* LEFT SIDE */}
    <div>
      <h2 className="text-4xl md:text-5xl font-bold mb-8">
        About <span className="text-blue-500">Me</span>
      </h2>

      <p className="text-gray-400 text-lg leading-relaxed mb-6">
        I am a data-driven professional passionate about transforming raw data into 
        strategic business insights. My expertise lies in data analytics and business intelligence — helping organizations make informed decisions.
      </p>

      <p className="text-gray-400 text-lg leading-relaxed mb-6">
        Currently working in the microfinance sector as an data analyst, I analyze loan portfolios, 
        track performance metrics, and build dashboards that uncover trends, 
        risk indicators, and growth opportunities.
      </p>

      <p className="text-gray-400 text-lg leading-relaxed">
        My mission is to transform data into actionable intelligence that fuels innovation, improves efficiency, and accelerates sustainable business success.
      </p>
    </div>

    {/* RIGHT SIDE - HIGHLIGHT CARDS */}
    <div className="grid gap-6">
      <div className="bg-black p-6 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
        <h3 className="text-xl font-semibold mb-2">📊 Data-Driven Mindset</h3>
        <p className="text-gray-400">
          Strong foundation in Power Bi, data cleaning,ETL, and statistical analysis.
        </p>
      </div>

      <div className="bg-black p-6 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
        <h3 className="text-xl font-semibold mb-2">📈 Business Intelligence</h3>
        <p className="text-gray-400">
          Experienced in Power BI, DAX, star schema modeling, and dashboard storytelling.
        </p>
      </div>

      <div className="bg-black p-6 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
        <h3 className="text-xl font-semibold mb-2">🚀 Problem Solver</h3>
        <p className="text-gray-400">
          Focused on turning complex datasets into clear, actionable insights.
        </p>
      </div>
    </div>

  </div>
</section>


      {/* SKILLS */}
<section id="skills" className="py-24 px-6 bg-gray-900">
  <div className="max-w-6xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold">
        Core <span className="text-blue-500">Capabilities</span>
      </h2>
      <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
        Bridging data intelligence and technology to build scalable, performance-driven solutions with a strategic mindset.
      </p>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-10">

      {/* Data & BI */}
      <div className="bg-black p-8 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
        <h3 className="text-2xl font-semibold mb-6 text-white">
          Data & Business Intelligence
        </h3>
        <ul className="text-gray-400 space-y-3">
          <li>▹ Power BI Dashboard Development</li>
          <li>▹ DAX & Advanced Measures</li>
          <li>▹ Data Modeling & Star Schema</li>
          <li>▹ KPI Design & Performance Tracking</li>
          <li>▹ Insight-Driven Decision Support</li>
        </ul>
      </div>

      {/* Web Development */}
      <div className="bg-black p-8 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
        <h3 className="text-2xl font-semibold mb-6 text-white">
          Web Development
        </h3>
        <ul className="text-gray-400 space-y-3">
          <li>▹ Next.js Applications</li>
          <li>▹ React Development</li>
          <li>▹ Tailwind CSS</li>
          <li>▹ Supabase Integration</li>
          <li>▹ Scalable Frontend Architecture</li>
        </ul>
      </div>

      {/* Leadership */}
      <div className="bg-black p-8 rounded-2xl border border-gray-800 hover:border-blue-500 transition">
        <h3 className="text-2xl font-semibold mb-6 text-white">
          Strategy & Leadership
        </h3>
        <ul className="text-gray-400 space-y-3">
          <li>▹ Business-Oriented Thinking</li>
          <li>▹ Strategic Problem Solving</li>
          <li>▹ Performance Optimization</li>
          <li>▹ Ownership & Execution Mindset</li>
        </ul>
      </div>

    </div>
  </div>
</section>
      {/* PROJECTS */}
<section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
  <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
    {[
      {
        title: "Loan Portfolio Analytics Dashboard",
        desc: "Designed a comprehensive Power BI dashboard to analyze loan disbursement trends, portfolio growth, overdue ratios, and branch-level performance. Implemented DAX measures, KPI indicators, and drill-through reports to support strategic financial decision-making.",
      },
      {
        title: "Amazon Sales Dashboard",
        desc: "Built an interactive Power BI dashboard to analyze Amazon product sales across categories and time periods. Developed visuals to track revenue, top-selling products, and sales trends using slicers, drill-downs, and DAX measures for dynamic insights.",
      },
      {
        title: "EV Sales Dashboard",
        desc: "Developed an advanced Power BI dashboard analyzing electric vehicle sales across states and manufacturers. Integrated multiple datasets to track sales growth, regional adoption rates, and manufacturer performance using drill-through and DAX calculations.",
      },
    ].map((project, index) => (
      <div
  key={index}
  className="bg-gray-900 p-8 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition duration-300"
>
  <h3 className="text-2xl font-semibold min-h-[72px]">
    {project.title}
  </h3>

  <p className="text-gray-400 mt-4 text-sm leading-relaxed text-justify">
    {project.desc}
  </p>

  <button className="mt-6 text-blue-500 hover:text-blue-400 transition font-medium">
    View Details →
  </button>
</div>
    ))}
  </div>
</section>

      {/* LEADERSHIP & COMMUNITY */}
<section className="py-24 px-6 bg-black">
  <div className="max-w-6xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold mb-6">
        Leadership & <span className="text-blue-500">Community Impact</span>
      </h2>

      <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
        Beyond analytics, I actively contribute to social development initiatives.
        As an NSS Coordinator, I have led volunteer programs, organized social awareness
        campaigns, and managed community-driven events — strengthening my leadership,
        communication, and organizational skills.
      </p>
    </div>

    {/* Image + Content */}
    <div className="grid md:grid-cols-2 gap-12 items-center mb-16">

      {/* NSS Image */}
      <div className="relative group">
        <img
          src="/nss.jpg"
          alt="NSS Activity"
          className="rounded-2xl shadow-2xl object-cover w-full h-[400px] group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-black/30 rounded-2xl"></div>
      </div>

      {/* Highlight Statement */}
      <div>
        <h3 className="text-2xl font-semibold mb-4 text-white">
          National Service Scheme (NSS)
        </h3>
        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          Through NSS initiatives, I engaged with communities, conducted awareness
          programs, and inspired students through leadership and public speaking.
          These experiences strengthened my ability to manage teams, execute structured
          initiatives, and drive meaningful impact.
        </p>

        <p className="text-blue-400 font-medium">
          I believe that thinking like a leader means taking responsibility for creating positive change.
        </p>
      </div>

    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-8 text-left">

      <div className="bg-gray-900 p-6 rounded-2xl hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition duration-300">
        <h3 className="text-xl font-semibold mb-3">🎯 Leadership</h3>
        <p className="text-gray-400">
          Coordinated volunteers and managed event execution with structured planning and accountability.
        </p>
      </div>

      <div className="bg-gray-900 p-6 rounded-2xl hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition duration-300">
        <h3 className="text-xl font-semibold mb-3">🤝 Team Management</h3>
        <p className="text-gray-400">
          Collaborated with diverse teams to successfully implement community-driven initiatives.
        </p>
      </div>

      <div className="bg-gray-900 p-6 rounded-2xl hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition duration-300">
        <h3 className="text-xl font-semibold mb-3">🌍 Social Responsibility</h3>
        <p className="text-gray-400">
          Organized awareness campaigns and outreach programs focused on education and social development.
        </p>
      </div>

    </div>

  </div>
</section>

      {/* CONTACT */}
<section id="contact" className="py-28 px-6 bg-gradient-to-b from-black to-gray-900">
  <div className="max-w-5xl mx-auto text-center">

    <h2 className="text-4xl md:text-5xl font-bold mb-6">
      Let’s Build Something Impactful 🚀
    </h2>

    <p className="text-gray-400 text-lg mb-14 max-w-2xl mx-auto">
      I am open to Data Analyst, Business Intelligence, and Power BI Developer 
      opportunities. If you're looking for someone who can transform data into 
      strategic insights, let’s connect.
    </p>

    {/* CONTACT CARDS */}
    <div className="grid md:grid-cols-3 gap-8 mb-14">

      {/* EMAIL */}
      <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-700 transition duration-300">
        <h3 className="text-xl font-semibold mb-3 text-blue-500">Email</h3>
        <p className="text-gray-300 break-all">
          prasadtikkal2982003@gmail.com
        </p>
      </div>

      {/* PHONE */}
      <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-700 transition duration-300">
        <h3 className="text-xl font-semibold mb-3 text-blue-500">Phone</h3>
        <p className="text-gray-300">
          +91 9271576088
        </p>
      </div>

      {/* LINKEDIN */}
      <div className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-700 transition duration-300">
        <h3 className="text-xl font-semibold mb-3 text-blue-500">LinkedIn</h3>
        <a
          href="https://www.linkedin.com/in/prasad-tikkal"
          target="_blank"
          className="text-gray-300 hover:text-blue-400 transition"
        >
          linkedin.com/in/prasad-tikkal
        </a>
      </div>

    </div>

    {/* CTA BUTTON */}
    <a
      href="mailto:prasadtikkal2982003@gmail.com"
      className="inline-block px-10 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-lg transition shadow-lg hover:shadow-blue-500/30"
    >
      Send Me an Email
    </a>

  </div>
</section>

      <footer className="py-6 text-center text-gray-500 text-sm bg-black">
        © 2026 Prasad | Data Analyst Portfolio
      </footer>
    </main>
  );
}