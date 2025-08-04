import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Bannerfoot = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-6 md:flex md:justify-between md:items-start">
        {/* Left - School Info */}
        <div className="mb-6 md:mb-0 md:w-1/3">
          <h2 className="text-2xl font-bold text-yellow-400">Freedom international</h2>
          <p className="mt-2 text-sm text-gray-300">
            Preparing students to thrive in a dynamic world of learning.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-yellow-400"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-400"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-400"><FaInstagram /></a>
          </div>
        </div>

        {/* Center - Navigation */}
        <div className="mb-6 md:mb-0 md:w-1/3">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-yellow-400">About Us</a></li>
            <li><a href="#" className="hover:text-yellow-400">Admissions</a></li>
            <li><a href="#" className="hover:text-yellow-400">Academics</a></li>
            <li><a href="#" className="hover:text-yellow-400">Contact</a></li>
          </ul>
        </div>

        {/* Right - Contact */}
        <div className="md:w-1/3">
          <h3 className="text-lg font-semibold mb-3">Contact Info</h3>
          <p className="text-sm">123 Learning Lane<br />Abuja, Nigeria</p>
          <p className="text-sm mt-2">Phone: +234 070 631 53466</p>
          <p className="text-sm">Email: info@freedominternational.com</p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Freedom International. All rights reserved.
      </div>
    </footer>
  );
};

export default Bannerfoot;

