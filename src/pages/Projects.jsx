import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, MapPin, Building2, Calendar, X } from "lucide-react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Al-Sadawi PV IPP",
      arabic: "مشروع السداوي للطاقة الشمسية",

      capacity: "2000 MW",
      location: "Saudi Arabia",
      epc: "Shanghai Electric (SEGC)",
      period: "June 2026 - Present",

      description:
        "Utility-scale solar PV project involving QA/QC engineering support, mechanical inspection, technical documentation and quality monitoring.",

      arabicDescription:
        "مشروع طاقة شمسية واسع النطاق يشمل خدمات ضمان الجودة والفحص الميكانيكي ومراجعة الوثائق الفنية ومتابعة تنفيذ الأعمال وفق أعلى المعايير الهندسية.",
    },

    {
      title: "Al-Khushaybi PV IPP",
      arabic: "مشروع الخشيبي للطاقة الشمسية",

      capacity: "1500 MW",
      location: "Saudi Arabia",
      epc: "L&T (Larsen & Toubro Limited)",
      period: "April 2025 - June 2026",

      description:
        "Large-scale photovoltaic project with quality inspection, construction monitoring and compliance verification.",

      arabicDescription:
        "مشروع طاقة شمسية كبير يتضمن أعمال الفحص الهندسي ومراقبة التنفيذ والتأكد من مطابقة الأعمال للمواصفات والمعايير.",
    },

    {
      title: "Al-Kahfa PV IPP",
      arabic: "مشروع الكهفة للطاقة الشمسية",

      capacity: "1425 MW",
      location: "Saudi Arabia",
      epc: "L&T (Larsen & Toubro Limited)",
      period: "April 2024 - April 2025",

      description:
        "Renewable energy project focused on solar PV installation quality control, inspection and engineering documentation.",

      arabicDescription:
        "مشروع للطاقة المتجددة يركز على مراقبة جودة تركيب أنظمة الطاقة الشمسية والفحص الفني وإدارة الوثائق الهندسية.",
    },

    {
      title: "Al-Shoaibah PV IPP",
      arabic: "مشروع الشعيبة للطاقة الشمسية",

      capacity: "2660 MW",
      location: "Saudi Arabia",
      epc: "China Energy Engineering Corporation (CEEC)",
      period: "April 2023 - April 2024",

      description:
        "Major solar PV development involving mechanical inspections, installation verification and quality assurance activities.",

      arabicDescription:
        "مشروع طاقة شمسية ضخم يشمل الفحوصات الميكانيكية والتحقق من أعمال التركيب وتنفيذ أنظمة ضمان الجودة.",
    },

    {
      title: "Infrastructure & Telecom Projects",
      arabic: "مشاريع البنية التحتية والاتصالات",

      capacity: "Multiple Projects",
      location: "Pakistan",
      epc: "Mobiserve Private Limited",
      period: "December 2020 - January 2023",

      description:
        "Quality control and technical support for telecom infrastructure projects including Engro, Jazz and Zong.",

      arabicDescription:
        "خدمات ضمان الجودة والدعم الفني لمشاريع البنية التحتية للاتصالات مثل إنغرو وجاز وزونغ.",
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
      {/* Background */}

      <div
        className="
absolute
-left-20
top-20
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
bottom-20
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
        {/* Heading */}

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
          transition={{
            duration: 0.8,
          }}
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
            Our Projects | مشاريعنا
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
            Renewable Energy Projects
          </h1>

          <p
            className="
mt-4
text-lg
text-gray-600
"
          >
            Delivering QA/QC and engineering support for large-scale solar PV
            projects.
          </p>

          <p
            className="
mt-2
text-gray-500
"
          >
            تنفيذ ودعم مشاريع الطاقة الشمسية الكبرى في المملكة العربية السعودية
          </p>
        </motion.div>

        {/* Cards */}

        <div
          className="
mt-14
grid
gap-8

sm:grid-cols-2

lg:grid-cols-3
"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="
rounded-3xl
border
border-gray-200
bg-white
p-7
shadow-lg
transition
hover:border-green-600
hover:shadow-2xl
"
            >
              <div
                className="
flex
h-14
w-14
items-center
justify-center
rounded-2xl
bg-green-100
text-green-700
"
              >
                <Sun size={30} />
              </div>

              <h2
                className="
mt-6
text-xl
font-bold
text-gray-900
"
              >
                {project.title}
              </h2>

              <p
                className="
mt-1
text-sm
font-medium
text-green-700
"
              >
                {project.arabic}
              </p>

              <div
                className="
mt-5
space-y-3
text-sm
text-gray-600
"
              >
                <p className="flex gap-2 items-center">
                  <Sun size={17} />

                  {project.capacity}
                </p>

                <p className="flex gap-2 items-center">
                  <MapPin size={17} />

                  {project.location}
                </p>

                <p className="flex gap-2 items-center">
                  <Building2 size={17} />

                  {project.epc}
                </p>

                <p className="flex gap-2 items-center">
                  <Calendar size={17} />

                  {project.period}
                </p>
              </div>

              <p
                className="
mt-5
leading-7
text-gray-600
"
              >
                {project.description}
              </p>

              <button
                onClick={() => setSelectedProject(project)}
                className="
mt-6
cursor-pointer
font-semibold
text-green-700
transition
hover:text-green-900
"
              >
                Learn More →
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* POPUP */}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
fixed
inset-0
z-50
flex
items-center
justify-center
bg-black/50
px-5
"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{
                scale: 0.8,
                y: 40,
              }}
              animate={{
                scale: 1,
                y: 0,
              }}
              exit={{
                scale: 0.8,
                y: 40,
              }}
              transition={{
                duration: 0.3,
              }}
              onClick={(e) => e.stopPropagation()}
              className="
relative
max-w-xl
rounded-3xl
bg-white
p-8
shadow-2xl
"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="
absolute
right-5
top-5
text-gray-500
hover:text-red-600
"
              >
                <X size={25} />
              </button>

              <h2
                className="
text-3xl
font-bold
text-gray-900
"
              >
                {selectedProject.title}
              </h2>

              <p
                className="
mt-2
font-semibold
text-green-700
"
              >
                {selectedProject.arabic}
              </p>

              <div
                className="
mt-5
space-y-2
text-gray-600
"
              >
                <p>Capacity: {selectedProject.capacity}</p>

                <p>Location: {selectedProject.location}</p>

                <p>EPC: {selectedProject.epc}</p>

                <p>Period: {selectedProject.period}</p>
              </div>

              <p
                className="
mt-5
leading-8
text-gray-600
"
              >
                {selectedProject.description}
              </p>

              <p
                dir="rtl"
                className="
mt-5
text-right
leading-8
text-gray-600
"
              >
                {selectedProject.arabicDescription}
              </p>

              <button
                onClick={() => setSelectedProject(null)}
                className="
mt-8
rounded-xl
bg-green-700
px-7
py-3
font-semibold
text-white
hover:bg-green-800
"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
