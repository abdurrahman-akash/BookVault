import { NavLink } from "react-router-dom"
import { Link } from "react-router-dom"

const Navbar = () => {
    const links = (
        <>
          <li><NavLink to="/" className={({ isActive }) => isActive ? "text-green-500 border border-green-500 px-4 py-2 rounded" : "text-gray-600 hover:text-green-500 px-4 py-2"}>Home</NavLink></li>
        <li><NavLink to="/listed-books" className={({ isActive }) => isActive ? "text-green-500 border border-green-500 px-4 py-2 rounded" : "text-gray-600 hover:text-green-500 px-4 py-2"}>Listed Books</NavLink></li>
        <li><NavLink to="/pages-to-read" className={({ isActive }) => isActive ? "text-green-500 border border-green-500 px-4 py-2 rounded" : "text-gray-600 hover:text-green-500 px-4 py-2"}>Pages to Read</NavLink></li>
        </>
    )
  return (
    <div>
      <div className="navbar bg-white py-6 px-4">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-black">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-gray-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <Link to="/" className="text-2xl font-bold text-black">Book Vault</Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 space-x-4">
        {links}
    </ul>
  </div>
  <div className="navbar-end space-x-3">
    <Link to="/sign-in" className="btn bg-green-500 hover:bg-green-600 text-white border-none px-6">Sign In</Link>
    <Link to="/sign-up" className="btn bg-cyan-400 hover:bg-cyan-500 text-white border-none px-6">Sign Up</Link>
  </div>
</div>
    </div>
  )
}

export default Navbar
