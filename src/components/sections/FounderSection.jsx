import { motion } from "framer-motion";
import founderImg from "../../assets/images/founder.webp";
import { Link } from "react-router-dom";

export default function FounderSection() {
  const highlights = [
    {
      english: "2000 MW+ Solar Experience",
      arabic: "خبرة تزيد عن 2000 ميجاواط",
    },
    {
      english: "QA/QC Engineering",
      arabic: "هندسة ضمان الجودة",
    },
    {
      english: "Saudi Arabia Projects",
      arabic: "مشاريع في المملكة العربية السعودية",
    },
    {
      english: "Utility Scale Solar PV",
      arabic: "مشاريع الطاقة الشمسية الكبرى",
    },
    {
      english: "Technical Documentation",
      arabic: "التوثيق الفني",
    },
    {
      english: "Site Inspection",
      arabic: "فحص المواقع",
    },
  ];

  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        {/* IMAGE */}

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
            z-20
            rounded-2xl
            bg-green-700
            px-5
            py-4
            text-white
            shadow-xl
          "
          >
            <h3 className="text-2xl font-bold">2000 MW+</h3>

            <p className="text-sm">
              Solar Experience
              <br />
              خبرة الطاقة الشمسية
            </p>
          </div>
        </motion.div>

        {/* CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span
            className="
            rounded-full
            bg-green-100
            px-4
            py-2
            text-sm
            font-semibold
            text-green-700
          "
          >
            Meet Our Founder | تعرف على المؤسس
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
            text-lg
            leading-8
            text-gray-600
          "
          >
            Experienced QA/QC Engineer specializing in Utility-Scale Solar PV,
            Renewable Energy Engineering and Technical Consultancy across Saudi
            Arabia, delivering quality, safety and engineering excellence on
            every project.
          </p>

          <p
            className="
            mt-5
            leading-8
            text-gray-500
          "
          >
            مهندس متخصص في ضمان الجودة لمشاريع الطاقة الشمسية والطاقة المتجددة،
            يمتلك خبرة واسعة في تنفيذ المشاريع الكبرى داخل المملكة العربية
            السعودية وفق أعلى المعايير الهندسية.
          </p>

          {/* HIGHLIGHTS */}

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {highlights.map((item) => (
              <motion.div
                key={item.english}
                whileHover={{
                  y: -4,
                }}
                className="
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  p-4
                  shadow-md
                  transition
                "
              >
                <div className="flex gap-3">
                  <div
                    className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-green-100
                    text-xl
                  "
                  >
                    ✓
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {item.english}
                    </h4>

                    <p className="text-sm text-gray-500">{item.arabic}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-between">
            <Link
              to="/services"
              className="
              flex
              flex-wrap
              items-center
              gap-1
                rounded-xl
                bg-green-700
                px-3
                py-3
                md:px-6
                md:py-3
                lg:px-8
                lg:py-4
                font-semibold
                text-white
                transition
                hover:bg-green-800
                duration-150 hover:scale-98
              "
            >
              Services
              <span>خدماتنا</span>
            </Link>

            <Link
              to="/contact"
              className="
                flex
                flex-wrap
                items-center
                gap-1
                rounded-xl
                border-2
                border-green-700
                px-2
                py-3
                md:px-6
                md:py-3
                lg:px-8
                lg:py-4

                font-semibold
                text-green-700
                transition
                hover:bg-green-700
                hover:text-white
                duration-150 hover:scale-98
              "
            >
              Contact Now
              <span>تواصل</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
