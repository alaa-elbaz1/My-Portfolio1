import React, { useState } from "react";
import { Menu, X, Linkedin, Github, Mail } from "lucide-react";
    import { motion } from "framer-motion";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans bg-gray-50 text-gray-900 text-lg md:text-xl">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 md:px-16 py-6 shadow-md bg-white z-50">
        <h1 className="text-3xl md:text-5xl font-bold text-blue-600">
          Alaa El Baz
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-10 font-semibold text-2xl">
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#skills" className="hover:text-blue-600">Skills</a>
          <a href="#projects" className="hover:text-blue-600">Projects</a>
          <a href="#certificates" className="hover:text-blue-600">Certificates</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-blue-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={36} /> : <Menu size={36} />}
        </button>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white shadow-lg flex flex-col items-center py-6 space-y-6 md:hidden text-2xl font-semibold">
            <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-blue-600">About</a>
            <a href="#skills" onClick={() => setMenuOpen(false)} className="hover:text-blue-600">Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)} className="hover:text-blue-600">Projects</a>
            <a href="#certificates" onClick={() => setMenuOpen(false)} className="hover:text-blue-600">Certificates</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-blue-600">Contact</a>
          </div>
        )}
      </header>


{/* Hero Section */}
<section className="h-screen flex flex-col md:flex-row justify-center items-center px-8 md:px-16 pt-40 bg-gradient-to-r from-blue-100 to-blue-300">
  {/* النص */}
  <motion.div
    className="flex-1 text-right md:pr-12"
    initial={{ opacity: 0, x: -100 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1 }}
  >
    <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-snug">
      Hi, I'm <span className="text-blue-700">Alaa El Baz</span>
    </h2>
    <p className="text-2xl md:text-3xl font-medium mb-10">
      Data Analyst | Turning Data into Insights
    </p>
    <a
      href="#contact"
      className="px-12 py-6 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition text-2xl inline-block mb-6"
    >
      Contact Me
    </a>

    {/* أيقونات التواصل */}
    <div className="flex justify-center md:justify-end space-x-8 text-blue-600">
      <a
        href="mailto:alaaelbaz016@gmail.com"
        className="hover:text-blue-800 transition"
      >
        <Mail size={40} />
      </a>
      <a
        href="www.linkedin.com/in/alaa-el-baz-185329278"
        target="_blank"
        rel="noreferrer"
        className="hover:text-blue-800 transition"
      >
        <Linkedin size={40} />
      </a>
      <a
        href="https://github.com/alaa-elbaz1"
        target="_blank"
        rel="noreferrer"
        className="hover:text-blue-800 transition"
      >
        <Github size={40} />
      </a>
    </div>
  </motion.div>

  {/* الصورة */}
  <motion.div
    className="flex-1 flex justify-start mt-10 md:mt-0"
    initial={{ opacity: 0, x: 100 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1 }}
  >
    <img
      src="/images/profile 1.png"
      alt="Alaa El Baz"
      className="w-80 h-80 md:w-[450px] md:h-[450px] rounded-full shadow-2xl border-4 border-white object-cover"
    />
  </motion.div>
</section>

{/* about */}
<section
  id="about"
  className="px-12 py-24 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12"
>
  {/* النص */}
  <motion.div
    className="flex-1 text-center md:text-left"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
  >
    <h2 className="text-5xl font-bold mb-8 text-blue-600">About Me</h2>
    <p className="text-2xl leading-relaxed">
      I'm a passionate <span className="font-semibold">Data Analyst</span> who loves
      transforming data into actionable insights. Skilled in{" "}
      <b>Python</b>, <b>SQL</b>, <b>Excel</b>, <b>Power BI</b>, and <b>Tableau</b>.
    </p>
  </motion.div>

  {/* الصورة */}
  <motion.div
    className="flex-1 flex justify-center"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
  >
    <img
      src="/images/profile 1.png"  // غيريها بمسار الصورة بتاعتك
      alt="About Me"
      className="w-80 h-80 object-cover rounded-2xl shadow-lg"
    />
  </motion.div>
</section>




{/* Skills */}
<section id="skills" className="px-12 py-24 bg-gray-100 text-center">
  <h2 className="text-5xl font-bold mb-12 text-blue-600">Skills</h2>

  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-2xl">
    {[
      "Python (Pandas, NumPy)",
      "SQL & Databases",
      "Power BI & Tableau",
      "Excel (Advanced)",
      "Data Cleaning",
      "Statistics",
    ].map((skill, index) => (
      <motion.div
        key={index}
        className="p-8 bg-white rounded-xl shadow-md text-center font-medium hover:shadow-lg transition"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}  // البداية
        whileInView={{ opacity: 1, y: 0, scale: 1 }} // لما يظهر
        transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }} // تدريجي
        viewport={{ once: true }} // يحصل مرة واحدة فقط
      >
        {skill}
      </motion.div>
    ))}
  </div>
</section>
{/* Education Section */}
<section
  id="education"
  className="px-12 py-24 bg-gray-50 max-w-6xl mx-auto"
>
  <motion.h2
    className="text-5xl font-bold mb-12 text-blue-600 text-center"
    initial={{ opacity: 0, y: -50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    Education
  </motion.h2>

  <motion.div
    className="p-8 border-4 border-blue-600 rounded-2xl shadow-lg text-center"
    initial={{ opacity: 0, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    <h3 className="text-3xl font-semibold mb-4 text-blue-700">
      Bachelor's Degree in Computer Science
    </h3>
    <p className="text-2xl mb-2">
      <span className="font-semibold">University:</span> Cairo University
    </p>
    <p className="text-2xl mb-2">
      <span className="font-semibold">Graduation Year:</span> 2024
    </p>
    <p className="text-2xl leading-relaxed">
      Focused on <b>Data Analysis</b>, <b>Machine Learning</b>, and
      <b> Business Intelligence</b>. Built several projects using Python,
      SQL, and visualization tools.
    </p>
  </motion.div>
</section>

{/* Testimonials Section */}
<section
  id="testimonials"
  className="px-12 py-24 bg-gray-100 max-w-6xl mx-auto"
>
  <motion.h2
    className="text-5xl font-bold mb-12 text-blue-600 text-center"
    initial={{ opacity: 0, y: -50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
  >
    Testimonials
  </motion.h2>

  <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    {[
      {
        name: "Ahmed Khaled",
        role: "Project Manager",
        feedback:
          "Alaa is an outstanding Data Analyst with a keen eye for detail. She transformed raw data into powerful insights that boosted our business decisions.",
        img: "/images/OIP.webp",
      },
      {
        name: "Sara Mahmoud",
        role: "Business Analyst",
        feedback:
          "Her work on Power BI dashboards was truly impressive. She made data visualization so simple and impactful.",
        img: "/images/OIP1.jpg",
      },
      {
        name: "Omar Ali",
        role: "Team Lead",
        feedback:
          "Dedicated, professional, and always delivering on time. Highly recommend working with Alaa.",
        img: "/images/OIP 2.webp",
      },
    ].map((testimonial, index) => (
      <motion.div
        key={index}
        className="p-8 border-2 border-blue-500 rounded-2xl shadow-lg bg-white text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: index * 0.3 }}
      >
        <img
          src={testimonial.img}
          alt={testimonial.name}
          className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-blue-300 object-cover"
        />
        <p className="text-xl italic mb-6">"{testimonial.feedback}"</p>
        <h4 className="text-2xl font-bold text-blue-700">{testimonial.name}</h4>
        <span className="text-lg text-gray-600">{testimonial.role}</span>
      </motion.div>
    ))}
  </div>
</section>



      {/* Projects */}
      {/* <section id="projects" className="px-12 py-24 text-center">
        <h2 className="text-5xl font-bold mb-12 text-blue-600">Projects</h2>
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto text-2xl">
          <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-3xl font-bold mb-4">Sales Dashboard</h3>
            <p>
              Interactive dashboard analyzing sales trends and customer behavior
              using Power BI.
            </p>
          </div>
          <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-3xl font-bold mb-4">Data Cleaning Automation</h3>
            <p>Python scripts automating raw data preprocessing and reporting.</p>
          </div>
        </div>
      </section> */}

      {/* Certificates */}
      {/* <section id="certificates" className="px-12 py-24 bg-gray-100 text-center">
        <h2 className="text-5xl font-bold mb-12 text-blue-600">Certificates</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <img
              src="/images/python.PNG"
              alt="Certificate "
              className="rounded-lg shadow-md w-full h-80 object-cover"
            />
            <p className="mt-4 text-center font-medium text-2xl">
              Python Programming Basics
            </p>
          </div>
         
        </div>
      </section> */}

      {/* Contact */}
      <section id="contact" className="px-12 py-24 text-center">
        <h2 className="text-5xl font-bold mb-12 text-blue-600">Contact Me</h2>

        {/* Social Icons */}
        <div className="flex justify-center space-x-10 mb-10 text-blue-600">
          <a href="mailto:alaaelbaz016@gmail.com">
            <Mail size={40} />
          </a>
          <a
            href="www.linkedin.com/in/alaa-el-baz-185329278"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={40} />
          </a>
          <a
            href="https://github.com/alaa-elbaz1"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={40} />
          </a>
        </div>

        {/* Contact Form */}
        <form className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 border rounded-lg text-xl"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 border rounded-lg text-xl"
          />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-4 border rounded-lg text-xl"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-lg text-2xl hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-blue-600 text-white font-medium text-2xl">
        © {new Date().getFullYear()} Alaa El Baz | Data Analyst
      </footer>
    </div>
  );
}
