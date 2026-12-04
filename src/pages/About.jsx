import { motion } from "framer-motion";
import {
  Award,
  FileCheck,
  GraduationCap,
  BriefcaseBusiness,
  ShieldCheck,
  Download,
} from "lucide-react";

import founderImg from "../assets/images/founder.webp";
import cvFile from "../assets/documents/Mushtaq-Ahmad-CV.pdf";

export default function About() {
  const experiences = [
    {
      company: "Shanghai Electric (SEGC)",
      project: "2000MW Al-Sadawi PV IPP",
      period: "June 2026 - Present",
      epc: "Shanghai Electric (SEGC)",
    },

    {
      company: "Arctech Solar",
      project: "1500MW Al-Khushaybi PV IPP",
      period: "April 2025 - June 2026",
      epc: "L&T (Larsen & Toubro Limited)",
    },

    {
      company: "Environmental Energy",
      project: "1425MW Al-Kahfa PV IPP",
      period: "April 2024 - April 2025",
      epc: "L&T (Larsen & Toubro Limited)",
    },

    {
      company: "Royal Tech",
      project: "2660MW Al-Shoaibah PV IPP",
      period: "April 2023 - April 2024",
      epc: "China Energy Engineering Corporation",
    },

    {
      company: "Mobiserve Private Limited",
      project: "Engro Infrashare, Jazz & Zong Projects",
      period: "December 2020 - January 2023",
      epc: "Mobiserve Pakistan",
    },
  ];

  const expertise = [
    {
      title: "QA/QC Engineering",
      arabic: "هندسة ضمان الجودة",
      icon: ShieldCheck,
    },

    {
      title: "Solar Project Inspection",
      arabic: "فحص مشاريع الطاقة الشمسية",
      icon: FileCheck,
    },

    {
      title: "Technical Documentation",
      arabic: "التوثيق الفني",
      icon: Award,
    },

    {
      title: "Renewable Energy",
      arabic: "الطاقة المتجددة",
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <section
      className="
relative
overflow-hidden
bg-white
py-10
"
    >
      {/* BACKGROUND */}

      <div
        className="
absolute
-left-20
top-40
h-72
w-72
rounded-full
bg-green-200
blur-3xl
"
      />

      <div
        className="
absolute
-right-20
bottom-40
h-72
w-72
rounded-full
bg-yellow-200
blur-3xl
"
      />

      <div
        className="
relative
mx-auto
max-w-7xl
px-6
"
      >
        {/* HEADING */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{ duration: 0.8 }}
          className="
mx-auto
max-w-3xl
text-center
"
        >
          <span
            className="
rounded-full
bg-green-100
px-4
py-2
text-lg
font-semibold
text-green-700
"
          >
            About GREE | عن الشركة
          </span>

          <h1
            className="
mt-6
text-3xl
font-bold
text-gray-900

md:text-4xl

lg:text-5xl
"
          >
            Gulf Renewable Energy Engineering
          </h1>

          <p
            className="
mt-4
text-lg
text-gray-600
"
          >
            Engineering excellence in solar energy, QA/QC services and renewable
            energy solutions for Saudi Arabia and GCC markets.
          </p>

          <p
            className="
mt-2
text-gray-500
"
          >
            حلول هندسية متقدمة في الطاقة الشمسية والطاقة المتجددة للمملكة
            والخليج
          </p>
        </motion.div>

        {/* FOUNDER */}

        <section
          className="
mt-20
grid
items-center
gap-12
lg:grid-cols-2
md:grid-cols-2
"
        >
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative mx-auto"
          >
            <div
              className="
                      absolute
                      -left-5
                      -top-5
                      h-full
                      w-full
                      rounded-3xl
                      border-2
                      border-green-600
                    "
            />

            <img
              src={founderImg}
              alt="Mushtaq Ahmad"
              className="
                        relative
                        z-10
                        w-full
                        max-w-md
                        rounded-3xl
                        object-cover
                        shadow-2xl
                      "
            />

            <div
              className="
                      absolute
                      -bottom-6
                      right-5
                      text-center
                      z-20
                      rounded-2xl
                      bg-green-700
                      px-2
                      py-2
                      lg:px-5
                      lg:py-4
                      md:px-4
                      md:py-3
                      text-white
                      shadow-xl
                    "
            >
              <h3 className="text-2xl font-bold">
                CEO of GREE
                <br />
                الرئيس التنفيذي
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="
rounded-full
bg-green-100
px-4
py-2
font-semibold
text-green-700
"
            >
              Founder Profile | ملف المؤسس
            </span>

            <h2
              className="
mt-6
text-4xl
font-bold
text-gray-900
"
            >
              Mushtaq Ahmad
            </h2>

            <h3
              className="
mt-3
text-xl
font-semibold
text-green-700
"
            >
              Founder & Lead QA/QC Engineer
            </h3>

            <p
              className="
mt-6
leading-8
text-gray-600
"
            >
              A dedicated QA/QC Engineer with more than six years of experience
              in utility-scale solar PV projects. Experienced in quality
              management systems, inspections, documentation control, mechanical
              installation supervision and EPC project execution.
            </p>

            <p
              className="
mt-4
leading-8
text-gray-500
"
            >
              مهندس ضمان جودة متخصص في مشاريع الطاقة الشمسية الكبرى، يمتلك خبرة
              واسعة في الفحص الفني وإدارة الجودة وتنفيذ المشاريع الهندسية في
              المملكة العربية السعودية.
            </p>

            <div
              className="
mt-8
flex
flex-wrap
justify-between
"
            >
              <a
                href={cvFile}
                target="_blank"
                className="
flex
items-center
gap-2
rounded-xl
bg-green-700
px-6
py-3
font-semibold
text-white
hover:bg-green-800
transition
"
              >
                View CV
              </a>

              <a
                href={cvFile}
                download
                className="
flex
items-center
gap-2
rounded-xl
border-2
border-green-700
px-6
py-3
font-semibold
text-green-700
hover:bg-green-700
hover:text-white
transition
"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE */}

        <section
          className="
mt-24
"
        >
          <div
            className="
text-center
"
          >
            <h2
              className="
text-4xl
font-bold
text-gray-900
"
            >
              Professional Experience
            </h2>

            <p
              className="
mt-2
text-gray-500
"
            >
              الخبرة المهنية
            </p>
          </div>

          <div
            className="
mt-12
grid
gap-8

md:grid-cols-2

lg:grid-cols-2
"
          >
            {experiences.map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1, duration: 0.8,
                }}
                className="
rounded-3xl
border
border-gray-200
bg-white
p-7
shadow-lg
hover:shadow-2xl
transition
"
              >
                <h3
                  className="
text-xl
font-bold
text-green-700
"
                >
                  {item.company}
                </h3>

                <p
                  className="
mt-3
font-semibold
text-gray-900
"
                >
                  {item.project}
                </p>

                <p
                  className="
mt-2
text-gray-600
"
                >
                  {item.period}
                </p>

                <p
                  className="
mt-3
text-sm
text-gray-500
"
                >
                  EPC: {item.epc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXPERTISE */}

        <section
          className="
mt-24
pb-20
"
        >
          <h2
            className="
text-center
text-4xl
font-bold
text-gray-900
"
          >
            Core Expertise
          </h2>

          <div
            className="
mt-10
grid
gap-6

sm:grid-cols-2

lg:grid-cols-4
"
          >
            {expertise.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="
rounded-2xl
border
border-gray-200
bg-white
p-6
shadow-md
"
                >
                  <div
                    className="
flex
h-12
w-12
items-center
justify-center
rounded-xl
bg-green-100
text-green-700
"
                  >
                    <Icon size={25} />
                  </div>

                  <h3
                    className="
mt-5
font-bold
text-gray-900
"
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
mt-1
text-sm
text-gray-500
"
                  >
                    {item.arabic}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
}
