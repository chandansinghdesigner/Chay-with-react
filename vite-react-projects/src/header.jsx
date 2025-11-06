function Header() {
  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex items-center justify-between shadow-md">
      <a href="/" className="text-2xl font-semibold hover:text-gray-300">
        Chai Logo
      </a>

      <ul className="flex space-x-6">
        <li>
          <a href="/" className="hover:text-green-400 transition-colors">
            Home
          </a>
        </li>
        <li>
          <a href="/events" className="hover:text-green-400 transition-colors">
            Events
          </a>
        </li>
        <li>
          <a href="/orders" className="hover:text-green-400 transition-colors">
            Orders
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Header;
