
import { useState } from "react";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaArrowRight,
    FaFacebookF,
    FaInstagram,
    FaWhatsapp,
    FaHeadset
} from "react-icons/fa";
import { toast } from "react-hot-toast";

// ==========================================
// SAMPLE CONTACT DETAILS
// Change these details according to your shop
// ==========================================

const contactDetails = [
    {
        icon: <FaPhoneAlt />,
        title: "Call Us",
        value: "+94 77 123 4567", // Change phone number
        link: "tel:+94771234567",
        description: "We're happy to help you."
    },
    {
        icon: <FaEnvelope />,
        title: "Email Us",
        value: "info@ucomputers.lk", // Change email
        link: "mailto:info@ucomputers.lk",
        description: "Send us your questions anytime."
    },
    {
        icon: <FaMapMarkerAlt />,
        title: "Visit Our Store",
        value: "Colombo, Sri Lanka", // Change shop address
        link: "https://www.google.com/maps/search/?api=1&query=Colombo+Sri+Lanka",
        description: "Visit us for a better experience."
    },
    {
        icon: <FaClock />,
        title: "Opening Hours",
        value: "Mon - Sat: 9 AM - 6 PM", // Change opening hours
        link: null,
        description: "Sunday: Closed"
    }
];

// ==========================================
// MAIN CONTACT US COMPONENT
// ==========================================

export default function ContactUs() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    // Update form input values
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    // Handle contact form submission
    async function handleSubmit(e) {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            toast.error("Please fill in all fields.");
            return;
        }

        try {
            setLoading(true);

            // DEMO SUBMISSION:
            // Connect your backend API here later.
            // Example:
            // await api.post("/contact", formData);

            await new Promise((resolve) => setTimeout(resolve, 1000));

            toast.success("Thank you! Your message has been received.");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (error) {
            console.error("Contact Form Error:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#f5f5f5] text-[#424242]">

            {/* ================= HERO SECTION ================= */}

            <section className="relative overflow-hidden bg-[#424242] px-5 py-16 sm:py-20">

                {/* Decorative background circles */}
                <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#4642d7]/30 blur-3xl"></div>
                <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#4642d7]/20 blur-3xl"></div>

                <div className="relative mx-auto max-w-6xl text-center">

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                        <FaHeadset className="text-[#a9a6ff]" />
                        We're Here to Help
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Get in <span className="text-[#9995ff]">Touch</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                        Have a question about our products or need assistance?
                        We'd love to hear from you. Our team is always ready
                        to help you find the right solution.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <a
                            href="#contact-form"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#4642d7] px-6 py-3 font-semibold text-white shadow-lg shadow-[#4642d7]/20 transition hover:-translate-y-1 hover:bg-[#3935bd]"
                        >
                            Send Us a Message
                            <FaArrowRight className="text-sm" />
                        </a>
                    </div>

                </div>
            </section>


            {/* ================= CONTACT INFORMATION ================= */}

            <section className="mx-auto max-w-6xl px-5 py-14 sm:py-16">

                <div className="mb-9 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#4642d7]">
                        Contact Information
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-[#424242] sm:text-3xl">
                        We'd Love to Hear From You
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
                        Reach out to us through any of the following channels.
                        We're always happy to assist you.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {contactDetails.map((item, index) => (
                        <div
                            key={index}
                            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#4642d7]/30 hover:shadow-xl hover:shadow-[#4642d7]/5"
                        >

                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4642d7]/10 text-xl text-[#4642d7] transition group-hover:bg-[#4642d7] group-hover:text-white">
                                {item.icon}
                            </div>

                            <h3 className="text-lg font-bold text-[#424242]">
                                {item.title}
                            </h3>

                            {item.link ? (
                                <a
                                    href={item.link}
                                    target={item.link.startsWith("https") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    className="mt-2 block break-words text-sm font-semibold text-[#4642d7] hover:underline"
                                >
                                    {item.value}
                                </a>
                            ) : (
                                <p className="mt-2 text-sm font-semibold text-[#4642d7]">
                                    {item.value}
                                </p>
                            )}

                            <p className="mt-2 text-xs leading-5 text-gray-500">
                                {item.description}
                            </p>

                        </div>
                    ))}

                </div>
            </section>


            {/* ================= CONTACT FORM ================= */}

            <section
                id="contact-form"
                className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16"
            >

                <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-gray-200/60 lg:grid-cols-5">

                    {/* Left information panel */}

                    <div className="relative overflow-hidden bg-[#424242] p-8 text-white sm:p-10 lg:col-span-2">

                        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#4642d7]/30 blur-2xl"></div>

                        <div className="relative">

                            <span className="text-sm font-bold uppercase tracking-widest text-[#aaa7ff]">
                                Contact Support
                            </span>

                            <h2 className="mt-4 text-3xl font-bold leading-tight">
                                Let's Start a
                                <span className="block text-[#9995ff]">
                                    Conversation.
                                </span>
                            </h2>

                            <p className="mt-5 text-sm leading-7 text-gray-300">
                                Whether you need product information, technical
                                support, or help with an order, just send us a
                                message. We'll be happy to assist you.
                            </p>

                            <div className="mt-10 space-y-6">

                                <div className="flex items-center gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#aaa7ff]">
                                        <FaHeadset />
                                    </div>

                                    <div>
                                        <p className="font-semibold">
                                            Customer Support
                                        </p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            We're ready to help you.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#aaa7ff]">
                                        <FaEnvelope />
                                    </div>

                                    <div>
                                        <p className="font-semibold">
                                            Quick Response
                                        </p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            Your questions matter to us.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* Social media links - Replace sample URLs */}

                            <div className="mt-12 border-t border-white/10 pt-7">

                                <p className="mb-4 text-sm font-semibold">
                                    Follow Us
                                </p>

                                <div className="flex gap-3">

                                    <a
                                        href="https://facebook.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Facebook"
                                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-[#4642d7]"
                                    >
                                        <FaFacebookF />
                                    </a>

                                    <a
                                        href="https://instagram.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram"
                                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-[#4642d7]"
                                    >
                                        <FaInstagram />
                                    </a>

                                    <a
                                        href="https://whatsapp.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="WhatsApp"
                                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-[#4642d7]"
                                    >
                                        <FaWhatsapp />
                                    </a>

                                </div>
                            </div>

                        </div>
                    </div>


                    {/* Right contact form */}

                    <div className="p-6 sm:p-10 lg:col-span-3">

                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-[#424242]">
                                Send Us a Message
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Fill out the form below and we'll get back to you.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Name and Email */}

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#424242]">
                                        Your Name *
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        maxLength={80}
                                        autoComplete="name"
                                        className="w-full rounded-xl border border-gray-200 bg-[#f9f9fb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#4642d7] focus:bg-white focus:ring-4 focus:ring-[#4642d7]/10"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#424242]">
                                        Email Address *
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="example@email.com"
                                        required
                                        maxLength={254}
                                        autoComplete="email"
                                        className="w-full rounded-xl border border-gray-200 bg-[#f9f9fb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#4642d7] focus:bg-white focus:ring-4 focus:ring-[#4642d7]/10"
                                    />
                                </div>

                            </div>


                            {/* Subject */}

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#424242]">
                                    Subject *
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is your message about?"
                                    required
                                    maxLength={120}
                                    className="w-full rounded-xl border border-gray-200 bg-[#f9f9fb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#4642d7] focus:bg-white focus:ring-4 focus:ring-[#4642d7]/10"
                                />
                            </div>


                            {/* Message */}

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#424242]">
                                    Your Message *
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows="6"
                                    required
                                    maxLength={2000}
                                    className="w-full resize-none rounded-xl border border-gray-200 bg-[#f9f9fb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#4642d7] focus:bg-white focus:ring-4 focus:ring-[#4642d7]/10"
                                />

                                <p className="mt-2 text-right text-xs text-gray-400">
                                    {formData.message.length}/2000 characters
                                </p>
                            </div>


                            {/* Submit Button */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#4642d7] px-6 py-4 font-semibold text-white shadow-lg shadow-[#4642d7]/20 transition hover:-translate-y-1 hover:bg-[#3935bd] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                            >
                                {loading ? "Sending Message..." : "Send Message"}

                                {!loading && <FaArrowRight />}
                            </button>

                            <p className="text-center text-xs text-gray-400">
                                Thank you for choosing U-COMPUTERS.
                                We're always happy to help.
                            </p>

                        </form>

                    </div>

                </div>
            </section>


            {/* ================= BOTTOM CTA ================= */}

            <section className="px-5 pb-16">
                <div className="mx-auto max-w-6xl rounded-2xl bg-[#4642d7] px-6 py-10 text-center text-white sm:px-10">

                    <h2 className="text-2xl font-bold sm:text-3xl">
                        Need Help Choosing the Right Product?
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/80">
                        Our team is ready to help you find the perfect
                        technology for your needs.
                    </p>

                    <a
                        href="/products"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#4642d7] transition hover:-translate-y-1 hover:bg-gray-100"
                    >
                        Explore Our Products
                        <FaArrowRight className="text-sm" />
                    </a>

                </div>
            </section>

        </div>
    );
}
