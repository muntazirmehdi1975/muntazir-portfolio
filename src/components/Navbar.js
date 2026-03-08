import { useState, useEffect } from "react";

function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <nav className="fixed w-full bg-gray-900 text-white px-10 py-4 flex justify-between items-center z-50">
      <h1 className="text-xl font-bold text-blue-400">Muntazir.dev</h1>

      <div className="flex gap-6 items-center">
        <a href="#projects" className="hover:text-blue-400 transition">
          Projects
        </a>
        <a href="#contact" className="hover:text-blue-400 transition">
          Contact
        </a>
        <button
          onClick={() => setDark(!dark)}
          className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 transition"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;