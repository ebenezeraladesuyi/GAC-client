/* eslint-disable @typescript-eslint/no-explicit-any */
// import React from 'react'

import phone from "../../assets/images/sermons/iPhone-2.png";
import { FaMusic, 
            // FaPlay 
        } from "react-icons/fa";
import { LuDownloadCloud } from "react-icons/lu";
import { iAudio } from "../../types/interface";
import { useEffect, useState } from "react";
import axios from "axios";
import { url } from "../../utils/Api";
import { FaArrowRightLong } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import { DatasIsaLoading } from "../isLoading/DataIsLoading";
import { toast } from "react-toastify";

const Sermons = () => {

    const [audio, setAudio] = useState<iAudio[]>([]);
    const [loading, setLoading] = useState(false);
    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    // get all audios
    useEffect(() => {
        async function fetchAudios() {
            setLoading(true)
            try {
                const response = await axios.get(`${url}/audio/allaudios`);
                setAudio(response.data.data);
                console.log(response.data)
                setLoading(false)
            } catch (error) {
                console.error("Error getting audios:", error);
                setLoading(false)
            }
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

            toast.success("Downloaded successfully")
        } catch (error) {
            console.error('Error downloading audio:', error);
            toast.error("Error while downloading. Please, try again")
        } finally {
            setDownloadingId(null)
        }
    };

    return (
        <section className="w-full py-14 lg:py-20 bg-[#f6fafd] flex justify-center items-center font-pop relative overflow-hidden">

            {/* Soft decorative blobs for depth */}
            <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#23a1db]/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#063e60]/10 blur-3xl" />

            <div className="w-[90%] max-w-6xl flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-6 relative z-10">

                {/* Phone mockup with glow */}
                <div className="w-full lg:w-[45%] flex justify-center lg:justify-start relative">
                    <div className="absolute inset-0 m-auto w-[70%] h-[70%] bg-[#23a1db]/20 blur-3xl rounded-full" />
                    <img
                        src={phone}
                        className="w-[75%] md:w-[60%] lg:w-full relative z-10 drop-shadow-2xl animate-[float_4s_ease-in-out_infinite]"
                        alt="Sermons on mobile"
                    />
                </div>

                {/* Content */}
                <div className="w-full lg:w-[55%]">
                    <p className="text-[#23a1db] font-bold tracking-[4px] text-[12px] md:text-[14px] mb-2">
                        LISTEN ANYWHERE
                    </p>
                    <h6 className="text-[#063e60] text-[26px] md:text-[32px] lg:text-[36px] leading-[34px] md:leading-[42px] font-bold">
                        DOWNLOAD &amp; LISTEN TO OUR MESSAGES
                    </h6>
                    <div className="w-16 h-[3px] bg-[#23a1db] rounded-full mt-4 mb-8" />

                    {loading ? (
                        <div className="py-10">
                            <DatasIsaLoading />
                        </div>
                    ) : (
                        <>
                            <div className="flex flex-col gap-3">
                                {audio && audio.slice(0, 5).map((aud, index) => (
                                    <div
                                        key={aud?._id}
                                        className="group w-full flex items-center gap-3 bg-white rounded-xl shadow-[0_4px_20px_rgba(6,62,96,0.06)] border border-[#063e60]/5 p-3 transition-all duration-300 hover:shadow-[0_8px_28px_rgba(35,161,219,0.18)] hover:-translate-y-0.5"
                                    >
                                        {/* Number / music icon */}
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

                                        {/* Subtle index badge */}
                                        <span className="hidden md:flex items-center justify-center w-7 h-7 rounded-full bg-[#f6fafd] text-[#23a1db] text-[11px] font-bold">
                                            {String(index + 1).padStart(2, "0")}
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
                            </div>

                            <NavLink to='/sermons'>
                                <button className="mt-7 group p-3 pl-4 pr-5 rounded-full bg-[#063e60] text-white text-[13px] md:text-[14px] font-bold flex items-center gap-2 shadow-[0_6px_20px_rgba(6,62,96,0.25)] transition-all duration-300 hover:bg-[#23a1db] hover:shadow-[0_8px_26px_rgba(35,161,219,0.4)] hover:-translate-y-0.5 active:translate-y-0 outline-none">
                                    See Older Messages
                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        <FaArrowRightLong />
                                    </span>
                                </button>
                            </NavLink>
                        </>
                    )}
                </div>
            </div>

            {/* Float keyframes */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-12px); }
                }
            `}</style>
        </section>
    );
}

export default Sermons;