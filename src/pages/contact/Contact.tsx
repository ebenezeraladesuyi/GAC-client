import React from 'react'

import conImg from "../../assets/images/contact/contact.png";
import axios from 'axios';
import { url } from '../../utils/Api';
import { DatasIsaLoading } from '../isLoading/DataIsLoading';
import { iContact } from '../../types/interface';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaFacebookF, FaInstagram, FaTelegram } from "react-icons/fa";
import { FiYoutube } from 'react-icons/fi';

const Contact = () => {

  const [formData, setFormData] = React.useState<iContact>({
    reason: '',
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit2 = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${url}/contact/createcontactmail`, formData);
      console.log('message sent successfully:', response.data);
      setFormData({ reason: '', name: '', email: '', message: '' });
      setError(null);
      toast.success('Message Sent Successfully')
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Failed to send mail. Please try again.');
      toast.error('Error Sending Message. Please, Try Again.')
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const inputClass =
    "w-full h-[46px] px-4 rounded-lg outline-none text-[13px] lg:text-[14px] border border-[#d3dde4] bg-white text-[#063e60] placeholder:text-[#8aa0ad] transition-all duration-300 focus:border-[#23a1db] focus:ring-4 focus:ring-[#23a1db]/10";

  const socials = [
    { href: "https://facebook.com/graceaccesschurch", icon: <FaFacebookF />, label: "Facebook" },
    { href: "https://instagram.com/graceaccesschurch", icon: <FaInstagram />, label: "Instagram" },
    { href: "https://t.me/graceaccesschurch", icon: <FaTelegram />, label: "Telegram" },
    { href: "https://youtube.com/@graceaccesschurch?si=iZoTlTdGib-JW_9g", icon: <FiYoutube />, label: "YouTube" },
  ];

  return (
    <section className="w-full min-h-screen flex flex-col justify-center items-center font-pop py-14 md:py-20 mt-[70px] bg-[#f6fafd] relative overflow-hidden">

      {/* Soft decorative blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#23a1db]/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#063e60]/10 blur-3xl" />

      <div className="w-[90%] max-w-6xl z-10 flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Left: image in a styled panel */}
        <div className="hidden md:flex w-full md:w-[50%] relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#063e60] to-[#0b1a24] shadow-[0_12px_40px_rgba(6,62,96,0.25)] p-6 items-center justify-center min-h-[420px]">
          <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#23a1db]/25 blur-3xl" />
          <img
            className="w-[80%] relative z-10 drop-shadow-2xl"
            src={conImg}
            alt="Contact Grace Access Church"
          />
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit2}
          className="w-full md:w-[46%] flex flex-col gap-4 bg-white rounded-2xl p-6 md:p-8 shadow-[0_12px_40px_rgba(6,62,96,0.08)] border border-[#063e60]/5"
        >
          <div>
            <p className="text-[#23a1db] font-bold tracking-[3px] text-[11px] uppercase mb-1">
              Get In Touch
            </p>
            <h5 className="text-[22px] font-bold md:text-[27px] text-[#063e60]">
              CONTACT US
            </h5>
            <div className="w-14 h-[3px] bg-[#23a1db] rounded-full mt-3" />
          </div>

          <select
            className={inputClass}
            name="reason"
            value={formData.reason}
            onChange={handleChange}
          >
            <option value="">-- Select --</option>
            <option value="Testimony">Testimony</option>
            <option value="Prayer Request">Prayer Request</option>
          </select>

          <input
            className={inputClass}
            type="text"
            placeholder="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            className={inputClass}
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            className={`${inputClass} h-[130px] py-3 resize-none`}
            placeholder="Enter your message"
            name="message"
            value={formData.message}
            onChange={handleChange}
          />

          {loading ? (
            <div className='w-full flex justify-center items-center py-2'>
              <DatasIsaLoading />
            </div>
          ) : (
            <button
              type="submit"
              className="w-full h-[46px] bg-[#23a1db] hover:bg-[#063e60] text-white rounded-lg font-bold text-[14px] shadow-[0_6px_20px_rgba(35,161,219,0.3)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              Submit
            </button>
          )}

          {error && <p className='text-[11px] text-red-500 text-center'>{error}</p>}
        </form>
      </div>

      {/* Socials — visible on all screens, centered below */}
      <div className="relative z-10 mt-10 flex flex-col items-center gap-3">
        <div className="flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 flex justify-center items-center rounded-full bg-white border border-[#063e60]/10 text-[#063e60] text-[16px] shadow-sm transition-all duration-300 hover:bg-[#23a1db] hover:text-white hover:border-[#23a1db] hover:-translate-y-1"
            >
              {s.icon}
            </a>
          ))}
        </div>
        <span className="font-semibold text-[13px] text-[#5a7a8c]">@graceaccesschurch</span>
      </div>
    </section>
  );
}

export default Contact;