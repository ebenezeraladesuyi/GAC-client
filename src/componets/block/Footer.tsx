// import React from 'react'

import logo from "../../assets/images/logo/GAC-logo.png";
import { FaFacebookF, FaInstagram, FaTelegram } from "react-icons/fa";
import { MdAttachEmail } from "react-icons/md";
// import mixlr from "../../assets/images/logo/mixlr.png";
import { FiYoutube } from "react-icons/fi";

const Footer = () => {
  const socialLinks = [
    { href: "https://facebook.com/graceaccesschurch", icon: <FaFacebookF />, label: "Facebook" },
    { href: "https://instagram.com/graceaccesschurch", icon: <FaInstagram />, label: "Instagram" },
    { href: "https://youtube.com/@graceaccesschurch?si=iZoTlTdGib-JW_9g", icon: <FiYoutube />, label: "YouTube" },
    { href: "mailto:graceaccesschurch@gmail.com", icon: <MdAttachEmail />, label: "Email" },
    { href: "https://t.me/graceaccesschurch", icon: <FaTelegram />, label: "Telegram" },
  ];

  return (
    <footer className="w-full bg-gradient-to-b from-[#0b1a24] to-[#063e60] text-white font-pop">

      <div className="w-[90%] max-w-6xl mx-auto py-14 flex flex-col md:flex-row gap-10 md:gap-8">

        {/* Column 1: Logo + address/contact */}
        <div className="flex flex-col gap-5 w-full md:w-[45%]">

          <div className="w-[140px] md:w-[160px] bg-white rounded-xl p-3 shadow-lg">
            <img className="w-full" src={logo} alt="Grace Access Church logo" />
          </div>

          <div className="flex flex-col gap-2 text-[13px] md:text-[14px] leading-relaxed text-white/80">
            <p>
              <span className="text-[#23a1db] font-semibold">Address: </span>
              Vitafoam Building, between Mojere Market &amp; Matrix Filling Station, Adebayo, Ado-Ekiti, Ekiti State.
            </p>
            <p>
              <span className="text-[#23a1db] font-semibold">Phone: </span>
              <a href="tel:+2349038121579" className="hover:text-[#23a1db] transition-colors">+234 (0) 903 812 1579</a>
              {" || "}
              <a href="tel:+2347037997127" className="hover:text-[#23a1db] transition-colors">+234 (0) 703 799 7127</a>
            </p>
            <p>
              <span className="text-[#23a1db] font-semibold">Email: </span>
              <a href="mailto:graceaccesschurch@gmail.com" className="hover:text-[#23a1db] transition-colors">graceaccesschurch@gmail.com</a>
            </p>
          </div>

          <div className="flex gap-3 items-center mt-1">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/10 text-white text-[15px] transition-all duration-300 hover:bg-[#23a1db] hover:border-[#23a1db] hover:-translate-y-1"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Service Schedule */}
        <div className="w-full md:w-[30%] flex flex-col gap-4">
          <h6 className="text-[16px] md:text-[18px] font-bold text-[#23a1db] tracking-wide">
            Service Schedule
          </h6>

          <div className="flex flex-col gap-3 text-[13px] md:text-[14px] text-white/80">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
              <span>Sunday Service</span>
              <span className="text-[#23a1db] font-semibold whitespace-nowrap">8am</span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
              <span>Sunday Service</span>
              <span className="text-[#23a1db] font-semibold whitespace-nowrap">10am</span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2">
              <span>Mid-Week Service (Wednesdays)</span>
              <span className="text-[#23a1db] font-semibold whitespace-nowrap">5:00pm</span>
            </div>
          </div>
        </div>

        {/* Column 3: Quick note / CTA (optional spacer kept clean) */}
        <div className="w-full md:w-[25%] flex flex-col gap-4">
          <h6 className="text-[16px] md:text-[18px] font-bold text-[#23a1db] tracking-wide">
            Grace Access Church
          </h6>
          <p className="text-[13px] md:text-[14px] text-white/70 leading-relaxed">
            A family of believers growing together in grace, faith, and fellowship.
            Join us for worship and experience God's presence.
          </p>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="w-full border-t border-white/10 bg-black/20">
        <div className="w-[90%] max-w-6xl mx-auto py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <h5 className="text-[12px] md:text-[13px] text-white/70 text-center md:text-left">
            Copyright &#169; 2024 Grace Access Church
          </h5>
          <span className="text-[11px] md:text-[12px] text-white/40">
            All rights reserved.
          </span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;