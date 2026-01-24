import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">
        Skyreti EduCore
      </Link>

      <ul className="flex gap-6 items-center">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/solutions">Solutions</Link>

        {/* Company Dropdown */}
        <li className="relative group cursor-pointer">
          <span>Company ▾</span>
          <div className="absolute hidden group-hover:block bg-white shadow-lg rounded mt-2 w-56 z-50">
            <Link to="/about" className="block px-4 py-2 hover:bg-gray-100">About Us</Link>
            <Link to="/founder" className="block px-4 py-2 hover:bg-gray-100">Founder</Link>
            <Link to="/team" className="block px-4 py-2 hover:bg-gray-100">Our Team</Link>
            <Link to="/values" className="block px-4 py-2 hover:bg-gray-100">Our Values</Link>
            <Link to="/journey" className="block px-4 py-2 hover:bg-gray-100">Our Journey</Link>
            <Link to="/careers" className="block px-4 py-2 hover:bg-gray-100">Careers</Link>
            <Link to="/why-us" className="block px-4 py-2 hover:bg-gray-100">Why Choose Us</Link>
          </div>
        </li>

        <Link to="/blog">Blog</Link>

        {/* ✅ Contact scrolls to Home Contact Section */}
        <Link to="/#contact" className="font-medium">
          Contact
        </Link>

        <Link to="/admin" className="font-semibold">
          Admin
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;
