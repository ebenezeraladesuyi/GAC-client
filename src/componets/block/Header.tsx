import React from 'react'
import logo from "../../assets/images/logo/grace-logo.png";
import { HiMenuAlt3 } from "react-icons/hi";
import { MdClose } from "react-icons/md";
import { NavLink } from 'react-router-dom';

const Header = () => {

    const [dropdown, setDropdown] = React.useState(false)

    const showDropdown = () => {
        setDropdown(!dropdown)
    }

    // Close the mobile menu when a link is clicked
    const closeDropdown = () => setDropdown(false)

    const navItems = [
        { to: "/", label: "Home" },
        { to: "/aboutus", label: "About Us" },
        { to: "/sermons", label: "Messages" },
        { to: "/gallery", label: "Gallery" },
        { to: "/payonline", label: "Give Online" },
        { to: "/contact", label: "Contact Us" },
    ];

    return (
        <header className="w-full h-[75px] lg:h-[90px] fixed top-0 z-40 font-pop bg-white/90 backdrop-blur-md shadow-[0_2px_20px_rgba(6,62,96,0.08)] border-b border-[#063e60]/5">
            <div className="w-[90%] max-w-7xl h-full mx-auto flex justify-between items-center">

                {/* Logo */}
                <NavLink to='/' onClick={closeDropdown} className="flex items-center">
                    <div className="p-1 rounded-md w-[100px] md:w-[110px] transition-transform duration-300 hover:scale-105">
                        <img className="w-full" src={logo} alt="Grace Access Church logo" />
                    </div>
                </NavLink>

                {/* Desktop nav */}
                <nav className="hidden lg:flex items-center gap-6">
                    {navItems.map((item) => (
                        <NavLink key={item.to} to={item.to}>
                            {({ isActive }) => (
                                <span
                                    className={`relative cursor-pointer font-semibold text-[15px] transition-colors duration-300 ease-in-out
                                        ${isActive ? 'text-[#23a1db]' : 'text-[#063e60] hover:text-[#23a1db]'}
                                    `}
                                >
                                    {item.label}
                                    {/* Active / hover underline */}
                                    <span
                                        className={`absolute left-0 -bottom-1 h-[2px] bg-[#23a1db] rounded-full transition-all duration-300
                                            ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}
                                        `}
                                    />
                                </span>
                            )}
                        </NavLink>
                    ))}

                    <a href="https://www.taami.com.ng" target="_blank" rel="noopener noreferrer">
                        <span className='text-[#063e60] hover:text-[#23a1db] cursor-pointer font-semibold text-[15px] transition-all duration-300 ease-in-out'>
                            TAAMI
                        </span>
                    </a>

                    <NavLink to="/becomeamember">
                        <button className='px-5 py-2.5 bg-[#23a1db] hover:bg-[#063e60] text-white font-semibold text-[15px] rounded-full shadow-[0_6px_20px_rgba(35,161,219,0.3)] hover:shadow-[0_8px_28px_rgba(6,62,96,0.35)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 active:translate-y-0'>
                            Become A Member
                        </button>
                    </NavLink>
                </nav>

                {/* Mobile menu button */}
                <button
                    aria-label={dropdown ? "Close menu" : "Open menu"}
                    className="lg:hidden text-[24px] cursor-pointer text-[#23a1db] bg-white shadow-md p-1.5 rounded-md relative z-50 transition-transform duration-300 active:scale-95"
                    onClick={showDropdown}
                >
                    {dropdown ? <MdClose /> : <HiMenuAlt3 />}
                </button>
            </div>

            {/* Mobile drawer */}
            <div
                className={`lg:hidden fixed top-0 right-0 h-screen w-[80%] max-w-[320px] bg-gradient-to-b from-[#063e60] to-[#0a527c] shadow-2xl z-30 transition-transform duration-300 ease-in-out
                    ${dropdown ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
                {/* Close button inside drawer */}
                <button
                    aria-label="Close menu"
                    className="absolute right-4 top-5 text-[22px] text-[#23a1db] bg-white p-1.5 rounded-md shadow-md transition-transform duration-300 active:scale-95"
                    onClick={closeDropdown}
                >
                    <MdClose />
                </button>

                <div className="flex flex-col gap-5 pt-[90px] px-7 text-[15px]">
                    {navItems.map((item) => (
                        <NavLink key={item.to} to={item.to} onClick={closeDropdown}>
                            {({ isActive }) => (
                                <span
                                    className={`block cursor-pointer font-semibold transition-colors duration-300 ease-in-out border-l-2 pl-3
                                        ${isActive
                                            ? 'text-[#23a1db] border-[#23a1db]'
                                            : 'text-white hover:text-[#23a1db] border-transparent'}
                                    `}
                                >
                                    {item.label}
                                </span>
                            )}
                        </NavLink>
                    ))}

                    <a href="https://www.taami.com.ng" target="_blank" rel="noopener noreferrer" onClick={closeDropdown}>
                        <span className='block text-white hover:text-[#23a1db] cursor-pointer font-semibold transition-all duration-300 ease-in-out border-l-2 border-transparent pl-3'>
                            TAAMI
                        </span>
                    </a>

                    <NavLink to="/becomeamember" onClick={closeDropdown} className="mt-2">
                        <button className='w-full py-3 bg-[#23a1db] hover:bg-[#80c41c] text-white font-semibold rounded-full shadow-lg transition-all duration-300 ease-in-out active:scale-[0.98]'>
                            Become A Member
                        </button>
                    </NavLink>
                </div>
            </div>

            {/* Backdrop when drawer is open */}
            {dropdown && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-20"
                    onClick={closeDropdown}
                />
            )}
        </header>
    );
}

export default Header;