/* eslint-disable @typescript-eslint/no-explicit-any */
// import React from 'react';
// import { useMutation } from "@tanstack/react-query";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useForm } from "react-hook-form";
// import { DatasIsaLoading } from "../isLoading/DataIsLoading";
// import * as yup from "yup";
// import { UseAppDispatch } from "../../global/Sttore";
// import { User } from "../../global/ReduxState";
// import Swal from "sweetalert2";
// import { userSubscribe } from '../../utils/Api';
// import { useNavigate } from 'react-router-dom';

const Subscribe = () => {

  // (toggle state removed — the form is always shown)

  return (
    <section
      id="subscribe"
      className="w-full py-14 md:py-20 bg-gradient-to-br from-[#063e60] via-[#0a4f78] to-[#0b1a24] flex justify-center items-center relative overflow-hidden font-pop"
    >
      {/* Decorative glows */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#23a1db]/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#23a1db]/10 blur-3xl" />

      <div className="w-[90%] max-w-3xl relative z-10 flex flex-col items-center text-center gap-5">

        {/* Eyebrow */}
        <span className="text-[11px] md:text-[12px] font-bold tracking-[3px] uppercase text-[#23a1db] bg-[#23a1db]/10 border border-[#23a1db]/25 rounded-full px-4 py-1.5">
          Stay Connected
        </span>

        {/* Headline */}
        <h2 className="text-white text-[24px] md:text-[34px] font-bold leading-tight">
          DO YOU WANT REGULAR UPDATES FROM US?
        </h2>

        <p className="text-[#8fc7e6] text-[15px] md:text-[18px] font-semibold">
          Subscribe to Our Newsletter
        </p>

        {/* Form — always visible */}
        <div className="w-full mt-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 md:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
          <form
            // onSubmit={submit}
            className="flex flex-col gap-4 items-stretch"
            action=""
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="FullName"
                className="w-full h-[48px] text-[14px] bg-white border border-transparent rounded-lg px-4 text-[#063e60] placeholder:text-[#8aa0ad] outline-none transition-all duration-300 focus:border-[#23a1db] focus:ring-4 focus:ring-[#23a1db]/20"
                // {...register("fullName")}
              />
              {/* <p className="text-[8px]">{errors?.fullName && errors?.fullName.message}</p> */}

              <input
                type="email"
                placeholder="Email"
                className="w-full h-[48px] text-[14px] bg-white border border-transparent rounded-lg px-4 text-[#063e60] placeholder:text-[#8aa0ad] outline-none transition-all duration-300 focus:border-[#23a1db] focus:ring-4 focus:ring-[#23a1db]/20"
                // {...register("email")}
              />
              {/* <p className="text-[8px]">{errors?.email && errors?.email.message}</p> */}
            </div>

            {/* {posting.isPending ? */}
              {/* (<div className="w-[100px] flex justify-center items-center">
                  <DatasIsaLoading />
              </div>) */}
            {/* : */}

              <button
                type="submit"
                className="self-center md:self-start px-8 h-[48px] text-[14px] font-bold bg-[#23a1db] text-white rounded-full shadow-[0_8px_26px_rgba(35,161,219,0.4)] transition-all duration-300 hover:bg-white hover:text-[#063e60] hover:-translate-y-0.5 active:translate-y-0 outline-none border-none"
              >
                Submit
              </button>
            {/* } */}
          </form>
        </div>

        {/* Consent note */}
        <p className="text-[11px] md:text-[12px] text-white/70 leading-relaxed max-w-2xl mt-2">
          By subscribing to Grace Access Church Newsletter, you consent to receiving recurring automated messages (i.e. service reminders, upcoming events etc.) via your emial.
        </p>

      </div>
    </section>
  );
}

export default Subscribe;