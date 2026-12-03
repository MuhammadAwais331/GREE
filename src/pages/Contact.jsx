import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all required fields");

      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      className="
relative
overflow-hidden
bg-white
py-16
"
    >
      {/* Background Effects */}

      <div
        className="
absolute
-left-20
top-20
h-80
w-80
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
h-80
w-80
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
px-5
py-2
text-lg
font-semibold
text-green-700
"
          >
            Contact Us | تواصل معنا
          </span>

          <h1
            className="
mt-7
text-4xl
font-bold
text-gray-900

md:text-5xl
"
          >
            Let's Build Renewable Energy Solutions
          </h1>

          <p
            className="
mt-5
text-lg
leading-8
text-gray-600
"
          >
            Contact GREE for Solar EPC, QA/QC Engineering and Renewable Energy
            Services.
          </p>

          <p
            className="
mt-2
text-gray-500
"
          >
            تواصل مع شركة GREE لخدمات الطاقة الشمسية والهندسة وضمان الجودة
          </p>
        </motion.div>

        <div
          className="
mt-16
grid
gap-10

lg:grid-cols-2
"
        >
          {/* LEFT CONTACT INFORMATION */}

          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
rounded-3xl
border
border-gray-200
bg-white
p-8
shadow-xl
"
          >
            <h2
              className="
text-3xl
font-bold
text-gray-900
"
            >
              GREE Office
            </h2>

            <p
              className="
mt-2
text-gray-500
"
            >
              Gulf Renewable Energy Engineering
              <br />
              شركة الخليج لهندسة الطاقة المتجددة
            </p>

            <div
              className="
mt-8
space-y-6
"
            >
              {/* Phone */}

              <div
                className="
flex
items-center
gap-4
"
              >
                <div
                  className="
rounded-xl
bg-green-100
p-3
text-green-700
"
                >
                  <Phone size={25} />
                </div>

                <div>
                  <h3
                    className="
font-semibold
text-gray-900
"
                  >
                    Phone | الهاتف
                  </h3>

                  <p
                    className="
text-gray-600
"
                  >
                    0582975676
                  </p>
                </div>
              </div>

              {/* Email */}

              <div
                className="
flex
items-center
gap-4
"
              >
                <div
                  className="
rounded-xl
bg-green-100
p-3
text-green-700
"
                >
                  <Mail size={25} />
                </div>

                <div>
                  <h3
                    className="
font-semibold
text-gray-900
"
                  >
                    Email | البريد الإلكتروني
                  </h3>

                  <p
                    className="
text-gray-600
break-all
"
                  >
                    engr.mushtaq9@gmail.com
                  </p>
                </div>
              </div>

              {/* Location */}

              <div
                className="
flex
items-center
gap-4
"
              >
                <div
                  className="
rounded-xl
bg-green-100
p-3
text-green-700
"
                >
                  <MapPin size={25} />
                </div>

                <div>
                  <h3
                    className="
font-semibold
text-gray-900
"
                  >
                    Location | الموقع
                  </h3>

                  <p
                    className="
text-gray-600
"
                  >
                    Hafr Al Batin, KSA
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}

            <div
              className="
mt-10
flex
justify-between
flex-wrap
"
            >
              <a
                href="tel:+966582975676"
                className="
flex
items-center
gap-3
rounded-xl
bg-green-700
lg:px-6
lg:py-3
md:px-4
md:py-2
px-2
py-1
text-sm
md:text-md
lg:text-lg
font-semibold
text-white
transition
hover:bg-green-800
hover:scale-98
"
              >
                <Phone size={20} />

                <div>
                  <p>Call Now</p>

                  <p
                    className="
text-xs
md:text-sm
"
                  >
                    اتصل الآن
                  </p>
                </div>
              </a>

              <a
                href="mailto:engr.mushtaq9@gmail.com"
                className="
flex
items-center
gap-3
rounded-xl
border-2
border-green-700
lg:px-6
lg:py-3
md:px-4
md:py-2
px-3
py-1
text-sm
md:text-md
lg:text-lg
font-semibold
text-green-700
transition
hover:bg-green-700
hover:text-white
hover:scale-98
"
              >
                <Mail size={20} />

                <div>
                  <p>Email</p>

                  <p
                    className="
text-xs
md:text-sm
"
                  >
                    البريد
                  </p>
                </div>
              </a>
            </div>
          </motion.div>
          {/* RIGHT CONTACT FORM */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
rounded-3xl
border
border-gray-200
bg-white
p-8
shadow-xl
"
          >
            <h2
              className="
text-3xl
font-bold
text-gray-900
"
            >
              Send Message
            </h2>

            <p
              className="
mt-2
text-gray-500
"
            >
              Project inquiry / استفسار عن المشروع
            </p>

            {/* Name */}

            <label
              className="
mt-8
block
font-semibold
text-gray-800
"
            >
              Full Name / Company Name
              <span
                className="
block
text-sm
font-normal
text-gray-500
"
              >
                الاسم الكامل / اسم الشركة
              </span>
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name or company"
              className="
mt-3
w-full
rounded-xl
border
border-gray-300
px-5
py-4
outline-none
transition
focus:border-green-600
focus:ring-2
focus:ring-green-100
"
            />

            {/* Email */}

            <label
              className="
mt-6
block
font-semibold
text-gray-800
"
            >
              Business Email
              <span
                className="
block
text-sm
font-normal
text-gray-500
"
              >
                البريد الإلكتروني
              </span>
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="
mt-3
w-full
rounded-xl
border
border-gray-300
px-5
py-4
outline-none
transition
focus:border-green-600
focus:ring-2
focus:ring-green-100
"
            />

            {/* Message */}

            <label
              className="
mt-6
block
font-semibold
text-gray-800
"
            >
              Project Details
              <span
                className="
block
text-sm
font-normal
text-gray-500
"
              >
                تفاصيل المشروع
              </span>
            </label>

            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project requirements..."
              className="
mt-3
w-full
rounded-xl
border
border-gray-300
px-5
py-4
outline-none
transition
focus:border-green-600
focus:ring-2
focus:ring-green-100
"
            />

            <button
              type="submit"
              className="
mt-7
flex
items-center
justify-center
gap-3
rounded-xl
bg-green-700
w-full
lg:px-8
lg:py-4
md:px-6
md:py-3
px-4
py-2
font-semibold
text-white
transition
hover:bg-green-800
hover:scale-98
"
            >
              <Send size={20} />

              <div>
                <p>Send Message</p>

                <p
                  className="
text-xs
"
                >
                  إرسال الرسالة
                </p>
              </div>
            </button>

            {submitted && (
              <p
                className="
mt-5
font-semibold
text-green-700
"
              >
                Thank you! We will contact you soon.
                <br />
                شكراً لك! سنتواصل معك قريباً.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
