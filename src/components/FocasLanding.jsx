// FocasLanding.jsx
import React, { useState, useEffect } from "react";
import { X, Play } from "lucide-react";
import SuccessStories from "./SuccessStories";
import Feedback from "./Feedback";

export default function FocasLanding() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showWhatsapp, setShowWhatsapp] = useState(false);
  const [formData, setFormData] = useState({
    student_name: "",
    whatsapp_number: "",
    email: "",
    previous_attempt: "",
    attempts: "",
    city: "",
    level: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowWhatsapp(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
const API_URL =
  "https://script.google.com/macros/s/AKfycbxPOM_KdCL5ju609kajS7DRtvgAwYe9i2c74hMRIrmkcU9CROZkcry01t1NonjUqin9cw/exec";

const handleSubmit = async (e) => {
  e.preventDefault();

  const {
    student_name,
    whatsapp_number,
    email,
    previous_attempt,
    attempts,
    city,
    level,
  } = formData;

  // ✅ Basic validations (optional but recommended)
  if (
    !student_name ||
    !whatsapp_number ||
    !email ||
    !previous_attempt ||
    !attempts ||
    !city ||
    !level
  ) {
    alert("All fields are required!");
    return;
  }

  if (!/^\d+$/.test(whatsapp_number)) {
    alert("WhatsApp number must contain only digits.");
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert("Invalid email address.");
    return;
  }

  setIsSubmitting(true);

  try {
    const body = new FormData();
    body.append("student_name", student_name);
    body.append("whatsapp_number", whatsapp_number);
    body.append("email", email);
    body.append("previous_attempt", previous_attempt);
    body.append("attempts", attempts);
    body.append("city", city);
    body.append("level", level);

    await fetch(API_URL, {
      method: "POST",
      mode: "no-cors",      // avoids CORS issues
      body,                 // no custom headers
    });

    // We can't read the response in no-cors mode, but Apps Script will receive it.

    setIsPopupOpen(false);
    setFormData({
      student_name: "",
      whatsapp_number: "",
      email: "",
      previous_attempt: "",
      attempts: "",
      city: "",
      level: "",
    });

    const redirectUrl = `https://focasedu.com/success?whatsapp_number=${encodeURIComponent(
      "91 " + whatsapp_number
    )}&level=${encodeURIComponent(level)}`;

    window.location.href = redirectUrl;
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};




  const benefits = [
    {
      icon: "https://focasedu.com/wp-content/themes/edumodo/images/images/Icon-Hand-On.webp",
      title: "Proven Track Record",
      description:
        "With a 70% pass rate, FOCAS has consistently helped students clear their CA exams.",
    },
    {
      icon: "https://focasedu.com/wp-content/themes/edumodo/images/images/Icon-Learning.webp",
      title: "Innovative Learning Approach",
      description:
        "The 'study as you learn' method ensures students master concepts and practice during the class itself.",
    },
    {
      icon: "https://focasedu.com/wp-content/themes/edumodo/images/images/Icon-Expert-Guidance.webp",
      title: "Expert Guidance",
      description:
        "Learn from top-notch faculty and experienced tutors who understand the unique challenges of CA preparation.",
    },
    {
      icon: "https://focasedu.com/wp-content/themes/edumodo/images/images/Icon-Creative.webp",
      title: "Holistic Support System",
      description:
        "From personalized mentorship to mock tests and feedback, FOCAS ensures you're fully equipped to succeed.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Header Logo */}
      <div className="flex justify-center pt-6 pb-4 px-4">
        <img
          src="https://focasedu.com/wp-content/uploads/2024/02/Focus-logo-tagline-01-1-1.png"
          alt="Logo"
          className="h-16 md:h-20 max-w-full"
        />
      </div>

      {/* Hero Section */}
      <section className="px-4 md:px-6 lg:px-8 py-8 md:py-12 bg-gray-100 rounded-lg mx-2 md:mx-4 lg:mx-8 mb-20 lg:mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-2">
            {/* Limited Seats Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-4 md:px-6 py-3 mb-6 md:mb-8">
              <h3 className="text-xs md:text-sm font-semibold text-blue-800">
                Limited Seats : 35 Students Only
              </h3>
              <img
                src="https://focasedu.com/wp-content/themes/edumodo/images/images/fire.webp"
                alt="Fire"
                className="h-3 md:h-4"
              />
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
              FOCAS{" "}
              <span className="text-blue-800">CA Intermediate</span>{" "}
              <span className="text-gray-700">
                Personalised Fastrack Classes for May 2025!
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-8 md:mb-10">
              FOCAS Personalised Fastrack Classes are designed for CA aspirants
              who want efficient preparation without compromising on quality.
              With a unique 1 tutor for every 10 students ratio, we ensure every
              student receives personalized attention and doubt resolution.
            </p>

            {/* Video Section */}
            <div className="mb-8 md:mb-12">
              <div className="flex items-center gap-3 md:gap-6 mb-8 md:mb-10 flex-wrap">
                <div className="flex gap-2">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-gray-300 flex-shrink-0">
                    <img
                      src="https://focasedu.com/wp-content/themes/edumodo/images/images/Mari%20Muthu.jpg"
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-gray-300 flex-shrink-0">
                    <img
                      src="https://focasedu.com/wp-content/themes/edumodo/images/images/Mohanapriyadharsini.jpg"
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-gray-300 flex-shrink-0">
                    <img
                      src="https://focasedu.com/wp-content/themes/edumodo/images/images/sri%20devi.jpeg"
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <img
                    src="https://focasedu.com/wp-content/themes/edumodo/images/images/five-stars.svg"
                    alt="Stars"
                    className="h-5 md:h-6 mb-1 md:mb-2"
                  />
                  <p className="text-xs md:text-sm">
                    <strong>4.9</strong> Ratings by Students ⭐
                  </p>
                </div>
              </div>

              {/* Video Player */}
              <div
                className="relative bg-black rounded-lg md:rounded-xl overflow-hidden h-52 sm:h-60 md:h-80 flex items-center justify-center group cursor-pointer"
                onClick={() => setIsVideoPlaying(true)}
              >
                <img
                  src="https://focasedu.com/wp-content/themes/edumodo/images/images/thumbnail.jpg"
                  alt="Thumbnail"
                  className="w-full h-full object-cover absolute inset-0"
                />
                <button className="relative z-10 bg-opacity-70 bg-black text-white rounded-full p-3 md:p-4 group-hover:scale-110 transition-transform">
                  <Play size={28} />
                </button>
              </div>

              {isVideoPlaying && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-3 sm:p-4">
                  <div className="bg-white rounded-lg max-w-4xl w-full">
                    <div className="flex justify-end p-3 md:p-4">
                      <button
                        onClick={() => setIsVideoPlaying(false)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <X size={24} />
                      </button>
                    </div>
                    <div className="px-3 pb-4 md:px-4 md:pb-6">
                      <video
                        src="https://focasedu.com/wp-content/uploads/2025/02/3-min-video.mp4"
                        controls
                        autoPlay
                        className="w-full h-auto max-h-[80vh] rounded-lg object-contain bg-black"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <img
                src="https://focasedu.com/wp-content/themes/edumodo/images/images/Kit-Certificate-Icon.svg"
                alt="Certificate"
                className="h-5 md:h-6"
              />
              <h3 className="text-base md:text-lg font-semibold">
                70% Students Passed
              </h3>
            </div>

            {/* Course Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="bg-blue-50 p-3 md:p-4 rounded-lg text-center">
                <h4 className="text-gray-400 text-xs md:text-sm">Mode</h4>
                <p className="font-semibold text-gray-800 text-sm md:text-base">
                  Online Live
                </p>
              </div>
              <div className="bg-blue-50 p-3 md:p-4 rounded-lg text-center">
                <h4 className="text-gray-400 text-xs md:text-sm">
                  Tutor Sessions - Class Strength
                </h4>
                <p className="font-semibold text-gray-800 text-sm md:text-base">
                  &lt; 10 Students per Tutor
                </p>
              </div>
              <div className="bg-blue-50 p-3 md:p-4 rounded-lg text-center">
                <h4 className="text-gray-400 text-xs md:text-sm">Language</h4>
                <p className="font-semibold text-gray-800 text-sm md:text-base">
                  Tamil + English
                </p>
              </div>
            </div>

            {/* Overview */}
            <div className="mb-6 md:mb-8">
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">
                One Goal One Group I/II
              </h3>
              <h5 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">
                Make this Your Last Attempt
              </h5>
              <p className="text-sm md:text-base text-gray-700 mb-4">
                <strong>FOCAS Personalised CA Coaching</strong> combines
                expert-led classes, hands-on practice, and a unique{" "}
                <strong>1 tutor for every 10 students</strong> approach to
                ensure personalized guidance and accountability. Our{" "}
                <strong>'Study as you Learn' method</strong> integrates concept
                clarity with real-time practice, making you exam-ready within
                the class duration. Whether you're mastering fundamentals or
                tackling advanced topics, FOCAS equips you with the skills,
                confidence, and strategies to succeed in your CA journey. Make
                this <strong>Your Last Attempt!</strong>
              </p>
            </div>

            {/* Benefits */}
            <div className="mb-6 md:mb-8">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-xl md:text-2xl font-bold">
                  Benefits for Students
                </h3>
                <img
                  src="https://focasedu.com/wp-content/themes/edumodo/images/images/Sparkles.webp"
                  alt="Sparkles"
                  className="h-6 md:h-7"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <ul className="space-y-2 text-sm md:text-base">
                  <li className="flex items-center gap-2">✓ Individual Attention</li>
                  <li className="flex items-center gap-2">✓ Goal-Oriented Plan</li>
                </ul>
                <ul className="space-y-2 text-sm md:text-base">
                  <li className="flex items-center gap-2">✓ Boosted Performance</li>
                  <li className="flex items-center gap-2">✓ Enhanced Readiness</li>
                </ul>
              </div>
            </div>

            {/* Why Choose FOCAS */}
            <div className="mb-6 md:mb-8">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                Why Choose FOCAS?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {benefits.map((benefit, idx) => (
                  <div key={idx}>
                    <img
                      src={benefit.icon}
                      alt={benefit.title}
                      className="h-10 md:h-12 mb-3 md:mb-4"
                    />
                    <h4 className="text-base md:text-lg font-bold mb-2 text-gray-800">
                      {benefit.title}
                    </h4>
                    <p className="text-sm md:text-base text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Carousel */}
            <Feedback />

            {/* Success Stories (Video Cards) */}
            <SuccessStories />

            {/* CTA Section */}
            <div className="bg-blue-600 text-white rounded-lg p-4 md:p-8 mb-4 md:mb-8">
              <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-6 leading-snug">
                No More Attempts – Only Success Stories with FOCAS Edu. <br />{" "}
                Join FOCAS to Make it Your Last Attempt in May 2025
              </h2>
              <button
                onClick={() => setIsPopupOpen(true)}
                className="w-full bg-white text-blue-600 font-bold py-2 md:py-3 px-4 md:px-6 rounded-lg hover:bg-gray-100 transition text-sm md:text-base"
              >
                Enroll Now
              </button>
            </div>
          </div>

          {/* Right Sidebar - Fixed Box (Hidden on Mobile) */}
          <div className="hidden lg:block">
            <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-1 mb-4 text-sm">
                <span className="w-2 h-2 bg-red-500 rounded-full" />
                <span className="text-red-600 font-semibold">Live Classes</span>
              </div>

              <h3 className="text-lg font-bold mb-4">
                Limited Spots : 35 Students ONLY
              </h3>
              <p className="text-sm mb-4">
                <strong>70%</strong>{" "}
                <span className="text-gray-500">Students Passed ⭐</span>
              </p>

              <button
                onClick={() => setIsPopupOpen(true)}
                className="w-full bg-blue-700 text-white font-bold py-2 px-4 rounded-lg mb-6 hover:bg-blue-800 transition"
              >
                Enroll Now
              </button>

              <h4 className="font-bold mb-3">Benefits for Students</h4>
              <ul className="space-y-2 text-sm">
                <li>✓ Individual Attention</li>
                <li>✓ Goal-Oriented Plan</li>
                <li>✓ Boosted Performance</li>
                <li>✓ Enhanced Readiness</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile CTA Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 shadow-lg z-40">
        <button
          onClick={() => setIsPopupOpen(true)}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition text-sm"
        >
          Enroll Now - Limited Spots
        </button>
      </div>

      {/* WhatsApp Button */}
      {showWhatsapp && (
        <a
          href="https://wa.me/+916383514285"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 bg-green-500 hover:bg-green-600 rounded-full p-3 md:p-4 shadow-lg transition-transform hover:scale-110 z-40"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
            className="w-6 h-6 md:w-8 md:h-8"
          />
        </a>
      )}

      {/* Popup Modal */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg p-6 md:p-8 w-full max-w-md mx-auto my-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl md:text-2xl font-bold">Enter details</h2>
              <button
                onClick={() => setIsPopupOpen(false)}
                className="text-gray-500 hover:text-gray-700 flex-shrink-0"
              >
                <X size={24} />
              </button>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-bold mb-2.5">
                  Student Name
                </label>
                <input
                  type="text"
                  name="student_name"
                  placeholder="Enter Name"
                  value={formData.student_name}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2.5">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  name="whatsapp_number"
                  placeholder="Enter WhatsApp Number"
                  value={formData.whatsapp_number}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2.5">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-3">
                  Is this your first time with CA INTERMEDIATE?
                </label>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="previous_attempt"
                      value="Yes"
                      checked={formData.previous_attempt === "Yes"}
                      onChange={handleInputChange}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="text-sm">Yes</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="previous_attempt"
                      value="No"
                      checked={formData.previous_attempt === "No"}
                      onChange={handleInputChange}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="text-sm">No</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2.5">
                  How many times have you taken the CA Foundation?
                </label>
                <input
                  type="number"
                  name="attempts"
                  min="0"
                  max="10"
                  placeholder="Enter number of attempts"
                  value={formData.attempts}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2.5">City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Enter City"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2.5">Level</label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                >
                  <option value="">Please select the level</option>
                  <option value="CA Foundation">CA Foundation</option>
                  <option value="CA Inter">CA Inter</option>
                  <option value="CA Final">CA Final</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 transition disabled:opacity-50 text-sm md:text-base mt-6"
              >
                {isSubmitting ? "Registering..." : "Register"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
