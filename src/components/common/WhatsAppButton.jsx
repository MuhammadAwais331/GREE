import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/966582975676"
      target="_blank"
      rel="noopener noreferrer"
      animate={{
        scale: [1, 1.12, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
      group
      fixed
      bottom-6
      right-6
      z-50

      flex
      h-16
      w-16
      items-center
      justify-center

      rounded-full

      bg-[#25D366]

      text-white

      shadow-2xl

      transition

      hover:scale-110
      "
    >
      <FaWhatsapp size={38} />

      {/* Tooltip */}

      <div
        className="
      absolute
      right-20

      hidden
      whitespace-nowrap

      rounded-xl

      bg-white

      px-4
      py-3

      text-sm

      text-gray-800

      shadow-xl

      group-hover:block
      "
      >
        <p className="font-bold">WhatsApp Us</p>

        <p className="text-gray-500">تواصل عبر واتساب</p>
      </div>
    </motion.a>
  );
}
