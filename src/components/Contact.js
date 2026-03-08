import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <section id="contact" className="py-20 bg-gray-900 text-white text-center">
        <h2 className="text-3xl font-bold text-green-400">Message Sent!</h2>
        <p className="text-gray-300 mt-4">I will get back to you soon.</p>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">Contact Me</h2>
      <div className="max-w-xl mx-auto px-6">

        <div className="mb-4">
          <label className="block mb-1 text-gray-300">Your Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600" />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-gray-300">Your Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@email.com" className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600" />
        </div>

        <div className="mb-6">
          <label className="block mb-1 text-gray-300">Message</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Write your message here..." className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600"></textarea>
        </div>

        <button onClick={() => setSubmitted(true)} className="w-full bg-blue-500 py-3 rounded-lg text-white font-semibold hover:bg-blue-600 transition">
          Send Message
        </button>

        <div className="flex justify-center gap-6 mt-10 text-gray-400">
          <a href="https://www.linkedin.com/in/muntazir-mehdi-94262b375/" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition">LinkedIn</a>
          <a href="mailto:mehdi.muntazir1975@gmail.com" className="hover:text-blue-400 transition">Email</a>
        </div>

      </div>
    </section>
  );
}

export default Contact;
