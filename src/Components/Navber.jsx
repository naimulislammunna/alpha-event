import { Link, NavLink } from "react-router-dom";

const Navber = () => {

    const NavItems = <>
        <NavLink to='/'><button className=" text-base font-semibold hover:border-b-2 hover:border-white">Home</button></NavLink>
        <NavLink to='/events'><button className=" text-base font-semibold hover:border-b-2 hover:border-white">Events</button></NavLink>
        <NavLink to='/about'><button className=" text-base font-semibold hover:border-b-2 hover:border-white">My Booking</button></NavLink>
        <NavLink to='/contact'><button className=" text-base font-semibold hover:border-b-2 hover:border-white">Add Event</button></NavLink>
    </>

    return (
        <div className="bg-black text-white flex ">
            <div className="navbar container flex justify-between">
                <div>
                    {/* <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden p-0">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                            {NavItems}
                        </ul>
                    </div> */}
                    <div className="flex ml-5 lg:ml-0 text-center">
                        <Link to='/'>
                            <a className="logo text-2xl text-primary ">Alpha<span className="text-white logo">Event</span></a>
                            <p className="text-white text-sm text-center font-semibold">Event Solution</p>
                        </Link>
                    </div>
                </div>


                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 flex items-center gap-4">
                        {NavItems}
                    </ul>
                </div>
                <div>
                    Profile
                </div>
                {/* <div className="flex-none">
                    {
                        user?.displayName || <Link to='/register'>
                            <button className="button">Register</button>
                        </Link>
                    }

                    {user?.email && <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full">
                                <img
                                    alt="Tailwind CSS Navbar component"
                                    src={user?.photoURL} />

                            </div>
                        </div>
                        
                    </div>}
                </div> */}
            </div>
        </div>
    );
};

export default Navber;