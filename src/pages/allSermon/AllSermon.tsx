// import React from 'react'

import { IoCloudDownloadOutline } from "react-icons/io5"
// import { FaPlay, FaPause } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { IoIosPerson } from "react-icons/io";
import { useEffect, useState } from "react";
import axios from "axios";
import { url } from "../../utils/Api";
import { iAudio } from "../../types/interface";
import { FaMusic } from "react-icons/fa";
import { LuDownloadCloud } from "react-icons/lu";
import { DatasIsaLoading } from "../isLoading/DataIsLoading";
// import { AiFillAudio } from "react-icons/ai";
import { PiFileAudio } from "react-icons/pi";
import { toast } from "react-toastify";

const AllSermon = () => {

  const [audio, setAudio] = useState<iAudio[]>([]);
  const [loading, setLoading] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // get all audios
  useEffect(() => {
    async function fetchAudios() {
      setLoading(true)
      try {
        const response = await axios.get(`${url}/audio/allaudios`);
        // Safely fall back to an empty array if the API shape changes
        setAudio(response.data?.data ?? []);
      } catch (error) {
        console.error("Error getting audios:", error);
        setAudio([]);
      }
      setLoading(false)
    }
    fetchAudios();
  }, []);

  // download one audio
  const downloadAudio = async (audioId: string, title: string, author: string) => {
    try {
      toast.success("Downloading...")
      setDownloadingId(audioId)

      const response = await axios.get(`${url}/audio/getoneaudio/${audioId}`, {
        responseType: 'blob',
      });
      const audioData = response.data;
      const filenameHeader = response.headers['content-disposition'];
      let filename = `${title} - ${author}.mp3`;

      if (filenameHeader) {
        const filenameMatch = filenameHeader.match(/filename="(.+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }

      const blob = new Blob([audioData], { type: 'audio/mpeg' });
      const urll = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = urll;
      link.download = filename;
      link.click();

      toast.success("Download successful")
    } catch (error) {
      console.error('Error downloading audio:', error);
      toast.error("Error while Downloading. Please, try again")
    } finally {
      setDownloadingId(null)
    }
  };

  // Guarantee an array even if state was somehow set to undefined
  const audios = Array.isArray(audio) ? audio : [];
  const featured = audios.slice(0, 1);
  const rest = audios.slice(1);

  return (
    <section className="w-full bg-[#f6fafd] flex flex-col items-center font-pop">

      {/* ── Featured latest sermon hero ── */}
      <div className="w-full min-h-[70vh] md:min-h-[65vh] bg-black text-white bg-hero-bg bg-center bg-cover relative flex items-end justify-center pb-10 md:pb-14">
        {/* Layered overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.35)_100%)]" />

        {/* Hero loading state */}
        {loading && (
          <div className="relative z-10 w-full flex flex-col items-center justify-center gap-4 py-16">
            <DatasIsaLoading />
            <p className="text-[13px] md:text-[15px] text-white/70 font-medium">
              Loading latest message...
            </p>
          </div>
        )}

        {/* Hero empty state (API returned nothing) */}
        {!loading && featured.length === 0 && (
          <div className="relative z-10 w-[90%] max-w-6xl flex flex-col items-center justify-center gap-3 py-16 text-center">
            <span className="text-[#23a1db] text-[40px]"><PiFileAudio /></span>
            <h3 className="font-bold text-[20px] md:text-[26px]">No messages yet</h3>
            <p className="text-[13px] md:text-[15px] text-white/70">
              Check back soon — new messages will appear here.
            </p>
          </div>
        )}

        {/* Featured sermon */}
        {!loading && featured.map((aud) => (
          <div key={aud?._id} className="relative z-10 w-[90%] max-w-6xl flex flex-col items-center md:items-start gap-5">

            {/* Eyebrow */}
            <span className="text-[11px] md:text-[12px] font-bold tracking-[3px] uppercase text-[#23a1db] bg-[#23a1db]/10 border border-[#23a1db]/30 rounded-full px-4 py-1.5 backdrop-blur-sm">
              Latest Message
            </span>

            {/* Title */}
            <h1 className="font-bold text-[24px] md:text-[34px] lg:text-[44px] leading-tight flex items-center gap-3 text-center md:text-left">
              <span className="text-[#23a1db] shrink-0"><PiFileAudio /></span>
              <span>{aud?.title}</span>
            </h1>

            {/* Author */}
            <h2 className="text-[16px] md:text-[20px] lg:text-[22px] flex items-center gap-2 text-[#d5ebf6] border-b border-white/25 px-2 pb-1.5">
              <IoIosPerson />
              <span>{aud?.author}</span>
            </h2>

            {/* Location + download row */}
            <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between w-full mt-2">
              <h6 className="flex items-center text-[13px] md:text-[16px] gap-2 text-[#b9d8ea]">
                <span className="text-[#23a1db]"><IoLocationOutline /></span>
                Grace Access Church
              </h6>

              <button
                onClick={() => downloadAudio(aud?._id, aud?.title, aud?.author)}
                disabled={downloadingId === aud?._id}
                className="group flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#23a1db] text-white font-semibold text-[14px] md:text-[16px] shadow-[0_8px_26px_rgba(35,161,219,0.4)] transition-all duration-300 hover:bg-white hover:text-[#063e60] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-wait"
              >
                <span className="text-[18px] transition-transform duration-300 group-hover:translate-y-0.5">
                  <IoCloudDownloadOutline />
                </span>
                Download
              </button>
            </div>

            {/* (commented-out audio player omitted — preserve yours if needed) */}
          </div>
        ))}
      </div>

      {/* ── All sermons list + schedule card ── */}
      <div className="w-[90%] max-w-6xl py-12 md:py-16 flex flex-col lg:flex-row gap-10 relative">

        {/* List */}
        <div className="w-full lg:w-[68%]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[#23a1db] font-bold tracking-[3px] text-[11px] md:text-[12px] uppercase mb-1">
                Archive
              </p>
              <h3 className="text-[#063e60] text-[22px] md:text-[28px] font-bold">
                All Messages
              </h3>
            </div>
            <span className="text-[12px] text-[#5a7a8c] font-medium">
              {rest.length > 0 ? `${rest.length} messages` : ""}
            </span>
          </div>

          {loading ? (
            <div className="w-full flex flex-col justify-center items-center gap-3 py-10">
              <DatasIsaLoading />
              <p className="text-[13px] text-[#5a7a8c] font-medium">Loading messages...</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {rest.map((aud, index) => (
                <div
                  key={aud?._id}
                  className="group w-full flex items-center gap-3 bg-white rounded-xl shadow-[0_4px_20px_rgba(6,62,96,0.06)] border border-[#063e60]/5 p-3 transition-all duration-300 hover:shadow-[0_8px_28px_rgba(35,161,219,0.18)] hover:-translate-y-0.5"
                >
                  {/* Music icon tile */}
                  <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#23a1db] to-[#063e60] text-white text-[16px] shadow-md transition-transform duration-300 group-hover:scale-105">
                    <FaMusic />
                  </div>

                  {/* Title + author */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[#063e60] font-semibold text-[13px] md:text-[15px] truncate">
                      {aud?.title}
                    </p>
                    <p className="text-[#5a7a8c] text-[11px] md:text-[12px] truncate">
                      {aud?.author}
                    </p>
                  </div>

                  {/* Index badge */}
                  <span className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-[#f6fafd] text-[#23a1db] text-[11px] font-bold">
                    {String(index + 2).padStart(2, "0")}
                  </span>

                  {/* Download button */}
                  <button
                    aria-label={`Download ${aud?.title}`}
                    onClick={() => downloadAudio(aud?._id, aud?.title, aud?.author)}
                    disabled={downloadingId === aud?._id}
                    className="w-11 h-11 shrink-0 flex items-center justify-center rounded-lg bg-[#f6fafd] text-[#063e60] text-[17px] transition-all duration-300 hover:bg-[#23a1db] hover:text-white active:scale-95 disabled:opacity-60 disabled:cursor-wait"
                  >
                    <LuDownloadCloud />
                  </button>
                </div>
              ))}

              {/* Empty state for the archive list */}
              {rest.length === 0 && (
                <p className="text-center text-[13px] text-[#5a7a8c] py-8">
                  No older messages available yet.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Schedule card */}
        <aside className="w-full lg:w-[32%]">
          <div className="lg:sticky lg:top-[100px] rounded-2xl bg-gradient-to-br from-[#063e60] to-[#0b1a24] text-white p-6 md:p-7 shadow-[0_12px_40px_rgba(6,62,96,0.3)] relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#23a1db]/20 blur-2xl" />

            <h5 className="relative font-bold text-[19px] md:text-[22px] leading-snug mb-5">
              Do Not Miss Our Next Service!!
            </h5>

            <div className="relative flex flex-col gap-4">
              <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                <span className="w-2 h-2 rounded-full bg-[#23a1db] mt-2 shrink-0" />
                <div>
                  <p className="text-[13px] text-white/70">Sunday Service</p>
                  <p className="text-[15px] font-bold text-[#b6f4d1]">08:00am (First Service)</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-white/10 pb-3">
                <span className="w-2 h-2 rounded-full bg-[#23a1db] mt-2 shrink-0" />
                <div>
                  <p className="text-[13px] text-white/70">Sunday Service</p>
                  <p className="text-[15px] font-bold text-[#b6f4d1]">10:00am (Second Service)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#23a1db] mt-2 shrink-0" />
                <div>
                  <p className="text-[13px] text-white/70">Wednesday: Midweek Service</p>
                  <p className="text-[15px] font-bold text-[#b6f4d1]">5:00pm</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

      </div>

    </section>
  );
}

export default AllSermon;