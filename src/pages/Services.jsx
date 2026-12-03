import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  ClipboardCheck,
  HardHat,
  FileText,
  Settings,
  Globe2,
  X,
} from "lucide-react";

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: "Solar EPC",
      arabic: "هندسة الطاقة الشمسية",
      description:
        "Professional solar engineering solutions for utility-scale and commercial renewable energy projects.",
      arabicDescription:
        "حلول هندسية متكاملة لمشاريع الطاقة الشمسية الكبرى والتجارية تشمل الدعم الفني والهندسي ومتابعة تنفيذ المشاريع.",
      icon: Sun,
    },

    {
      title: "QA / QC Engineering",
      arabic: "ضمان الجودة",
      description:
        "Quality assurance, inspection, testing and compliance support according to engineering standards.",
      arabicDescription:
        "خدمات ضمان الجودة والفحص والاختبارات والتأكد من مطابقة المشاريع للمعايير والمواصفات الهندسية.",
      icon: ClipboardCheck,
    },

    {
      title: "Site Inspection",
      arabic: "فحص مواقع المشاريع",
      description:
        "Technical site inspections and construction monitoring for renewable energy projects.",
      arabicDescription:
        "فحص المواقع ومراقبة أعمال التنفيذ والتأكد من جودة الأعمال في مشاريع الطاقة المتجددة.",
      icon: HardHat,
    },

    {
      title: "Technical Documentation",
      arabic: "التوثيق الفني",
      description:
        "Professional reports, quality documents, method statements and project records.",
      arabicDescription:
        "إعداد التقارير الفنية ووثائق الجودة وخطط العمل وسجلات المشاريع بطريقة احترافية.",
      icon: FileText,
    },

    {
      title: "Engineering Consultancy",
      arabic: "الاستشارات الهندسية",
      description:
        "Renewable energy consultancy services supporting EPC contractors and project teams.",
      arabicDescription:
        "استشارات هندسية متخصصة لدعم شركات المقاولات وفرق المشاريع في مجال الطاقة المتجددة.",
      icon: Settings,
    },

    {
      title: "Renewable Energy Solutions",
      arabic: "حلول الطاقة المتجددة",
      description:
        "Advanced renewable energy solutions for Saudi Arabia and GCC markets.",
      arabicDescription:
        "حلول متقدمة للطاقة المتجددة تخدم المملكة العربية السعودية ودول الخليج.",
      icon: Globe2,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-10">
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
            Our Services | خدماتنا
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
            Renewable Energy Engineering Solutions
          </h1>

          <p
            className="
mt-4
text-lg
text-gray-600
"
          >
            Professional engineering services for Saudi Arabia and GCC renewable
            energy projects.
          </p>

          <p
            className="
mt-2
text-gray-500
"
          >
            حلول هندسية متقدمة لمشاريع الطاقة المتجددة في المملكة والخليج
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
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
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
group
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

transition

group-hover:bg-green-700
group-hover:text-white

"
                >
                  <Icon size={30} />
                </div>

                <h3
                  className="
mt-6
text-xl
font-bold
text-gray-900
"
                >
                  {service.title}
                </h3>

                <p
                  className="
mt-1
text-sm
font-medium
text-green-700
"
                >
                  {service.arabic}
                </p>

                <p
                  className="
mt-4
leading-7
text-gray-600
"
                >
                  {service.description}
                </p>

                <button
                  onClick={() => setSelectedService(service)}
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
            );
          })}
        </div>
      </div>

      {/* POPUP */}

      <AnimatePresence>
        {selectedService && (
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
            onClick={() => setSelectedService(null)}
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
                onClick={() => setSelectedService(null)}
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
                {selectedService.title}
              </h2>

              <p
                className="
mt-2
font-semibold
text-green-700
"
              >
                {selectedService.arabic}
              </p>

              <p
                className="
mt-5
leading-8
text-gray-600
"
              >
                {selectedService.description}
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
                {selectedService.arabicDescription}
              </p>

              <button
                onClick={() => setSelectedService(null)}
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
