import React from "react";

const Contact = () => (
  <div className="max-w-2xl mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold mb-4 text-blue-700">Contact Us</h1>
    <p className="text-lg text-gray-700 mb-4">
      Have questions, feedback, or want to partner with us? Reach out below!
    </p>
    <form className="bg-white rounded shadow p-6">
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Name</label>
        <input className="w-full border px-3 py-2 rounded" type="text" placeholder="Your Name" required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Email</label>
        <input className="w-full border px-3 py-2 rounded" type="email" placeholder="you@email.com" required />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Message</label>
        <textarea className="w-full border px-3 py-2 rounded" rows="4" placeholder="How can we help?" required></textarea>
      </div>
      <button className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800" type="submit">Send</button>
    </form>
  </div>
);

export default Contact;
