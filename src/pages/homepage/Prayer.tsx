// import React from 'react'

import { NavLink } from "react-router-dom"
import PrayerCard from "../../componets/static/PrayerCard"
import RevealMap from "../../animation/RevealMap"

const Prayer = () => {
  const cards = [
    {
      bg: "bg-prayer7",
      content: "Share your Testimony with us",
      buttonContent: "Share With Us",
      to: "/contact",
      step: "01",
      tag: "Testimony",
    },
    {
      bg: "bg-prayer6",
      content: "Want to send a Prayer Request?",
      buttonContent: "Send Prayer Request",
      to: "/contact",
      step: "02",
      tag: "Prayer",
    },
    {
      bg: "bg-prayer5",
      content: "Want To Be A Member?",
      buttonContent: "Start Here",
      to: "/becomeamember",
      step: "03",
      tag: "Membership",
    },
  ];

  return (
    <section className="w-full py-14 md:py-20 bg-[#f4eeee] flex justify-center items-center font-pop relative overflow-hidden">

      {/* Ambient glow accents */}
      <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-[#23a1db]/10 blur-3xl" />
      <div className="absolute -bottom-32 left-0 w-96 h-96 rounded-full bg-[#23a1db]/5 blur-3xl" />

      <div className="w-[90%] max-w-6xl relative z-10">

        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[#23a1db] font-bold tracking-[4px] text-[12px] md:text-[13px] mb-2">
              WE'RE HERE FOR YOU
            </p>
            {/* <h3 className="text-white text-[26px] md:text-[34px] font-bold leading-tight">
              How can we <span className="text-[#23a1db]">pray with you?</span>
            </h3> */}
          </div>
          <div className="hidden md:block h-[2px] flex-1 bg-gradient-to-r from-[#23a1db]/50 to-transparent ml-8 mb-3" />
        </div>

        {/* Stacked feature rows */}
        <div className="flex flex-col gap-5">
          {cards.map((card) => (
            <RevealMap key={card.content} className="w-full">
              <NavLink to={card.to} className="block group">
                <div className="relative w-full rounded-2xl overflow-hidden bg-[#10222e] border border-white/5 shadow-lg transition-all duration-500 hover:border-[#23a1db]/40 hover:shadow-[0_12px_40px_rgba(35,161,219,0.18)]">

                  <div className="flex flex-col md:flex-row">

                    {/* Left: image panel */}
                    <div className={`${card.bg} relative w-full md:w-[38%] h-[180px] md:h-auto min-h-[200px] bg-center bg-cover`}>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#10222e] hidden md:block" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#10222e] to-transparent md:hidden" />

                      {/* Step number */}
                      <span className="absolute top-4 left-4 text-[42px] md:text-[54px] font-black leading-none text-white/15 group-hover:text-[#23a1db]/40 transition-colors duration-500">
                        {card.step}
                      </span>
                    </div>

                    {/* Right: content panel */}
                    <div className="flex-1 flex flex-col justify-center gap-4 p-6 md:p-8">

                      {/* Tag pill */}
                      <span className="self-start text-[11px] font-bold tracking-[2px] uppercase text-[#23a1db] bg-[#23a1db]/10 border border-[#23a1db]/25 rounded-full px-3 py-1">
                        {card.tag}
                      </span>

                      {/* Content + CTA via PrayerCard */}
                      <div className="transition-transform duration-500 group-hover:translate-x-1">
                        <PrayerCard
                          content={card.content}
                          buttonContent={card.buttonContent}
                        />
                      </div>

                    </div>
                  </div>

                  {/* Left accent bar that grows on hover */}
                  <span className="absolute left-0 top-0 h-full w-[3px] bg-[#23a1db] scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-500" />
                </div>
              </NavLink>
            </RevealMap>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Prayer;