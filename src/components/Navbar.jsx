import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {

    const navLinkClass = ({ isActive }) =>
        `px-3 py-2 text-[17px] font-medium rounded-none
        transition duration-300
        focus:bg-transparent
        active:bg-transparent
        hover:bg-transparent
        ${
            isActive
                ? 'text-gray-500 hover:text-black'
                : 'text-gray-500 hover:text-black'
        }`;

    const navItems = (
        <>
            <li>
                <NavLink
                    to="/"
                    className={navLinkClass}
                >
                    Add User
                </NavLink>
            </li>

            <li>
                <NavLink
                    to="/all-users"
                    className={navLinkClass}
                >
                    All User
                </NavLink>
            </li>
        </>
    );

    return (
        <div className="bg-slate-100 shadow-sm">
            <div className="navbar max-w-7xl mx-auto justify-center relative">

                {/* Mobile Dropdown */}
                <div className="dropdown lg:hidden absolute left-4">

                    <div
                        tabIndex={0}
                        role="button"
                        className="btn btn-ghost"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16"
                            />
                        </svg>
                    </div>

                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-slate-100 rounded-box w-52"
                    >
                        {navItems}
                    </ul>
                </div>

                {/* Desktop Menu */}
                <div className="hidden lg:flex">
                    <ul className="menu menu-horizontal gap-4">
                        {navItems}
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default Navbar;