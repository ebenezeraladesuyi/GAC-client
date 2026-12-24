// import React from 'react'

import RevealMap from "../../animation/RevealMap"
import React, { useState } from "react"
import { iSalvation } from "../../types/interface";
import axios from "axios";
import { toast } from "react-toastify";
import { url } from "../../utils/Api";
import { DatasIsaLoading } from "../isLoading/DataIsLoading";

const Beleieve = () => {

  const [show, setShow] = useState(false);

  const showForm = () => {
    setShow(!show)
  }

  const [formData, setFormData] = React.useState<iSalvation>({
    name: '',
    phoneNumber: '',
    email: '',
    prayer: ''
  });

  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${url}/salvation/createsalvationmail`, formData);
      console.log('message sent successfully:', response.data);
      setFormData({
        name: '',
        phoneNumber: '',
        email: '',
        prayer: ''
      });
      toast.success('Message Sent Successfully')
    } catch (err) {
      console.error('Error sending message:', err);
      toast.error('Error Sending Message. Please, Try Again.')
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const inputClass =
    "w-full h-[46px] bg-white border border-[#d3dde4] rounded-lg px-3.5 text-[13px] text-[#063e60] placeholder:text-[#8aa0ad] outline-none transition-all duration-300 focus:border-[#23a1db] focus:ring-4 focus:ring-[#23a1db]/10";

  return (
    <RevealMap>
      <section className="w-full min-h-[50vh] flex justify-center items-center bg-be bg-center bg-cover relative font-pop py-12 md:py-16 text-[#063e60]">

        {/* Soft white veil so text stays readable over the background image */}
        <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]" />

        <div className="w-[90%] max-w-6xl relative z-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">

          {/* Left: message */}
          <div className="flex flex-col gap-4 text-center md:text-left w-full md:w-[58%]">

            <span className="self-center md:self-start text-[11px] font-bold tracking-[3px] uppercase text-[#23a1db] bg-[#23a1db]/10 border border-[#23a1db]/25 rounded-full px-3 py-1">
              A New Beginning
            </span>

            <h1 className="text-[22px] md:text-[30px] lg:text-[36px] leading-[30px] md:leading-[42px] font-bold lg:w-[95%]">
              Ready to Begin A New Experience with Christ?
            </h1>

            <h2 className="text-[15px] lg:text-[17px] font-semibold text-[#23a1db]">
              Please, Say This Out Loud!
            </h2>

            <div className="relative bg-white/80 backdrop-blur-sm border border-[#e3edf3] rounded-xl p-5 md:p-6 shadow-[0_8px_30px_rgba(6,62,96,0.06)]">
              <span className="absolute left-0 top-5 bottom-5 w-[3px] bg-[#23a1db] rounded-full" />
              <div className="flex flex-col gap-3 pl-3">
                <p className="text-[13px] lg:text-[15px] leading-relaxed">
                  Lord Jesus, I come to you today confessing that I am a sinner. I believe that you died for my sin and you were raised for my justification; beacuse of what you did, my sins were paid for.
                </p>
                <p className="text-[13px] lg:text-[15px] leading-relaxed">
                  Right Now, come into my heart, be my Lord and Saviour. wash me with your blood from my sins, write my name in the book of life. From now on, I confess that Jesus is the Lord of my life, and I receive the grace to follow him for the rest of my life, in Jesus Name. Amen.
                </p>
              </div>
            </div>

            <p className="text-[12px] lg:text-[14px] bg-[#063e60] p-3.5 rounded-lg text-white leading-relaxed shadow-md">
              If you said this Prayer, we welcome you to the family of our Lord Jesus. Please click the "Call To Salvation" button. We would love to have your name, email, phone number.
            </p>
          </div>

          {/* Right: CTA + form */}
          <div className="flex flex-col gap-4 items-center w-full md:w-[38%]">

            <button
              onClick={showForm}
              className="group w-full md:w-auto px-6 py-3.5 bg-[#23a1db] text-white font-bold text-[15px] rounded-full shadow-[0_8px_26px_rgba(35,161,219,0.35)] transition-all duration-300 hover:bg-[#063e60] hover:shadow-[0_10px_32px_rgba(6,62,96,0.4)] hover:-translate-y-0.5 active:translate-y-0 outline-none border-none flex items-center justify-center gap-2"
            >
              {show ? "Hide Form" : "Call To Salvation"}
              <span className={`transition-transform duration-300 ${show ? "rotate-180" : ""}`}>▾</span>
            </button>

            {show && (
              <div className="w-full flex flex-col gap-3 bg-white/90 backdrop-blur-md border border-[#e3edf3] rounded-2xl p-5 shadow-[0_12px_40px_rgba(6,62,96,0.12)] animate-[fadeSlide_.4s_ease-out]">

                <p className="text-center text-[13px] text-[#063e60] font-medium">
                  Please, fill this form, and we will reach out to you.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="FullName"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    className={inputClass}
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="number"
                    className={inputClass}
                    placeholder="Phone Number"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    className={`${inputClass} h-[105px] py-2.5 resize-none`}
                    placeholder="Prayer Request"
                    name="prayer"
                    value={formData.prayer}
                    onChange={handleChange}
                    required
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
                </form>
              </div>
            )}
          </div>

        </div>

        {/* keyframe for form reveal */}
        <style>{`
          @keyframes fadeSlide {
            from { opacity: 0; transform: translateY(-8px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>
    </RevealMap>
  )
}

export default Beleieve