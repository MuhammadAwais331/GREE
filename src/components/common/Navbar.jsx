import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, scale } from "framer-motion";
import navLogo from "../../assets/images/logo.webp"

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    {
      english: "Home",
      arabic: "الرئيسية",
      path: "/",
    },
    {
      english: "About",
      arabic: "من نحن",
      path: "/about",
    },
    {
      english: "Services",
      arabic: "الخدمات",
      path: "/services",
    },
    {
      english: "Projects",
      arabic: "المشاريع",
      path: "/projects",
    },
    {
      english: "Contact",
      arabic: "تواصل معنا",
      path: "/contact",
    },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="
      sticky
      top-0
      z-50
      bg-white/90
      backdrop-blur-md
      shadow-sm
      "
    >
      <nav
        className="
        mx-auto
        flex
        max-w-7xl
        items-center
        justify-between
        px-3
        py-2
        sm:px-6
        lg:px-6
        lg:pr-12
        "
      >
        {/* Logo */}

        <Link to="/" className="flex items-center gap-3 lg:gap-5">
          <div
            className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            
            
           
            "
          >
            <img src={navLogo} alt="logo" />
          </div>

          <div className="leading-tight">
            <h1
              className="
              text-[12px]
              lg:text-lg
              font-bold
              text-gray-700
              "
            >
              Gulf Renewable Energy Engineering
            </h1>

            <p
              className="
              max-w-[170px]
              text-[11px]
              font-medium
              text-gray-600
              "
            >
              هندسة الطاقة المتجددة الخليجية
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}

        <div
          className="
          hidden
          items-center
          gap-15

          lg:flex
          "
        >
          {navLinks.map((link) => (
            <NavLink 
            key={link.path}
            to={link.path}
            >
              <div
                className={"transition-transform duration-100 hover:scale-105"}
              >
                <span>{link.english}</span>

                <span
                  className="
   block
   text-xs
   text-gray-500
   "
                >
                  {link.arabic}
                </span>
              </div>
            </NavLink>
          ))}
        </div>

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="
          lg:hidden
          text-gray-900
          "
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </nav>

      {/* Mobile Menu */}

      {open && (
        <motion.div
          initial={{
            opacity: 0,
            height: 0,
          }}
          animate={{
            opacity: 1,
            height: "auto",
          }}
          transition={{duration: 0.1}}
          className="
            border-t
            bg-white
            px-6
            py-6
            lg:hidden
            "
        >
          <div
            className="
              flex
              flex-col
              gap-2
              "
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="
        flex
        justify-between
        items-center
        bg-green-100
        px-2
        py-3
        rounded-lg
        font-semibold
        text-gray-800
        hover:text-green-800
      "
              >
                <span>{link.english}</span>

                <span
                  className="
        text-sm
        text-gray-800
        font-semibold
      "
                >
                  {link.arabic}
                </span>
              </NavLink>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
