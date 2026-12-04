import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import tabLogo from "../../assets/images/tabLogo.webp";
import floatingIMG1 from "../../assets/images/floatingIMG1.webp";
import floatingIMG2 from "../../assets/images/floatingIMG2.webp";
import floatingIMG3 from "../../assets/images/floatingIMG3.webp";
import floatingIMG4 from "../../assets/images/floatingIMG4.webp";

export default function Hero() {
  const floatingCards = [
    {
      title: "Technical Audit",
      arabic: "التدقيق الفني",
      photo: floatingIMG1,
      icon: "🌍",
    },
    {
      title: "QA/QC",
      arabic: "ضمان الجودة",
      icon: "✅",
      photo: floatingIMG2,
    },
    {
      title: "Site Inspection",
      arabic: "فحص ومعاينة المواقع",
      icon: "🔍",
      photo: floatingIMG3,
    },
    {
      title: "Solar Testing",
      arabic: "اختبارات أنظمة الطاقة الشمسية",
      icon: "⚡",
      photo: floatingIMG4,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-green-50 to-white">
      {/* Background */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-green-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-yellow-100 blur-3xl" />

      <div
        className="
        mx-auto
        grid
        max-w-7xl
        items-center
        gap-5
        px-5
        py-5
        lg:max-h-[90vh]
        lg:grid-cols-2
        md:grid-cols-2
        lg:gap-8
        lg:px-6
        lg:py-5
        "
      >
        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span
            className="
          inline-block
          rounded-full
          bg-green-100
          px-2
          py-1
          text-[10px]
          font-semibold
          text-green-700

          lg:text-sm
          "
          >
            Gulf Renewable Energy Engineering
          </span>

          <h1
            className="
          mt-3
          text-xl
          font-bold
          leading-tight
          text-gray-900
          lg:text-5xl
          "
          >
            Engineering Excellence
            <span className="block text-green-700">for Renewable Energy</span>
          </h1>

          <h2
            className="
            mt-3
            text-lg
            w-full
            align-s
            font-bold
            text-gray-700
            lg:text-2xl
          "
          >
            الهندسة باحترافية للطاقة المتجددة
          </h2>

          <p
            className="
          mt-6
          max-w-xl
          text-base
          leading-7
          text-gray-600

          sm:text-lg
          "
          >
            Delivering professional Renewable Energy Engineering, QA/QC, Solar
            EPC and Technical Consultancy across Saudi Arabia & GCC Countries.
          </p>

          <div
            className="
          mt-8
          flex
          flex-col
          gap-4

          lg:flex-row
          md:flex-row
          "
          >
            <Link
              to="/contact"
              className="
            rounded-xl
            bg-green-700
            px-12
            py-2
            text-center
            font-semibold
            text-white
            transition
            hover:bg-green-800
            duration-150 hover:scale-98
            "
            >
              Contact Us
              <span className="block text-sm">تواصل معنا</span>
            </Link>

            <Link
              to="/projects"
              className="
            rounded-xl
            border-2
            border-green-700
            px-6
            py-2
            text-center
            font-semibold
            text-green-700
            transition
            hover:bg-green-700
            hover:text-white
            duration-150 hover:scale-98
            "
            >
              Our Projects
              <span className="block text-sm">مشاريعنا</span>
            </Link>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="
        relative
        mx-auto

        h-[330px]
        w-full
        max-w-[330px]

        sm:h-[420px]
        sm:max-w-[420px]

        lg:h-[550px]
        lg:max-w-none
        "
        >
          {floatingCards.map((card, index) => (
            <motion.div
              key={card.title}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4 + index,
                repeat: Infinity,
              }}
              style={{}}
              className={`
          absolute
          
          w-[130px]

          rounded-2xl
          border
          border-white/50
          bg-white/80
          p-3
          shadow-xl
          backdrop-blur-lg
          overflow-hidden
          sm:w-[160px]
          lg:w-52
          lg:p-5


          ${index === 0 ? "top-8 left-0 md:top-3 md:left-2 lg:top-10 lg:left-5" : ""}


          ${index === 1 ? "top-8 right-0 md:top-10 md:right-0 lg:top-24 lg:right-0" : ""}


          ${index === 2 ? "bottom-5 left-0 md:bottom-18 md:left-3 lg:bottom-28 lg:left-6" : ""}


          ${index === 3 ? "bottom-5 right-0 md:bottom-8 md:right-0 lg:bottom-18 lg:right-8" : ""}

          `}
            >
              <img
                src={card.photo}
                alt="photo"
                className="absolute inset-0 h-full w-full object-cover z-0"
              />

              <div className="relative z-20">
                <div className="text-xl md:text-3xl lg:text-4xl">
                  {card.icon}
                </div>

                <h3
                  className="
            mt-2
            text-sm
            font-bold
            text-white
            lg:text-base
            "
                >
                  {card.title}
                </h3>

                <p
                  className="
            mt-1
            text-xs
            text-white
            lg:text-sm
            "
                >
                  {card.arabic}
                </p>
              </div>
            </motion.div>
          ))}

          {/* CENTER LOGO */}

          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="
        absolute
        left-1/2
        top-1/2
        flex
        h-24
        w-24
        -translate-x-1/2
        -translate-y-1/2
        items-center
        justify-center
        rounded-full
        text-4xl
        font-bold
        md:h-32
        md:w-32
        md:text-5xl
        lg:h-48
        lg:w-48
        lg:text-6xl
        "
          >
            <img src={tabLogo} alt="logo" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
