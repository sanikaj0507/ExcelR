import { useState, useEffect } from "react";

export default function Header() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header className="p-4 bg-gray-200 dark:bg-gray-800 flex justify-between items-center shadow-lg sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-teal-500 dark:text-teal-400">
        Sanika Jadhav
      </h1>

      <nav>
        <ul className="flex gap-6 text-lg">
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-teal-500 dark:hover:text-teal-400"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="ml-4 bg-teal-500 text-white px-3 py-1 rounded-lg hover:bg-teal-600"
      >
        {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
      </button>
    </header>
  );
}
