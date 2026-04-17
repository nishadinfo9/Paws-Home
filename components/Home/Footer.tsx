import React from "react";
import Logo from "./Logo";
import { LocationEdit, MailIcon, PhoneCall } from "lucide-react";

const Footer = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-20 px-10 bg-gray-100">
      <div className="max-w-4xl mx-auto flex flex-col items-start  gap-4">
        <Logo />
        <p className="text-sm">&copy; 2023 Our Shelter. All rights reserved.</p>
        <div className="">
          <a
            href="#"
            className="mx-2 hover:text-amber-500 transition-colors duration-300"
          >
            Facebook
          </a>
          <a
            href="#"
            className="mx-2 hover:text-amber-500 transition-colors duration-300"
          >
            Twitter
          </a>
          <a
            href="#"
            className="mx-2 hover:text-amber-500 transition-colors duration-300"
          >
            Instagram
          </a>
        </div>
      </div>
      <div>
        <p className="text-lg font-bold mb-2">Quick Links</p>
        <a
          href="/about"
          className="block hover:text-amber-500 transition-colors duration-300"
        >
          About Us
        </a>
        <a
          href="/services"
          className="block hover:text-amber-500 transition-colors duration-300"
        >
          Our Services
        </a>
        <a
          href="/contact"
          className="block hover:text-amber-500 transition-colors duration-300"
        >
          Contact Us
        </a>
      </div>
      <div>
        <p className="text-lg font-bold mb-2">Resources</p>
        <a
          href="/resources"
          className="block hover:text-amber-500 transition-colors duration-300"
        >
          Helpful Resources
        </a>
      </div>
      <div className="text-sm">
        <p className="text-lg font-bold mb-2">Contact Us</p>
        <div >
          <LocationEdit className="inline-block mr-2 " />
          1234 Main Street, Anytown, USA
        </div>
        <div className="mt-2">
          <PhoneCall className="inline-block mr-2" />
          Phone: (555) 123-4567
        </div>
        <div className="mt-2">
          <MailIcon className="inline-block mr-2" />
          Email: info@ourshelter.org
        </div>
      </div>
    </div>
  );
};

export default Footer;
