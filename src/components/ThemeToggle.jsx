const ThemeToggle = () => {
  const toggleTheme = (e) => {
    if (e.target.checked) {
      document.documentElement.setAttribute("data-theme", "corporate");
    } else {
      document.documentElement.setAttribute("data-theme", "business");
    }
  };

  return (
    <label className="swap swap-rotate">

      <input type="checkbox" onChange={toggleTheme} />

      {/* sun icon */}
      <svg className="swap-on fill-current w-6 h-6" viewBox="0 0 24 24">
        <path d="M5.64 17l-.71.71a1 1 0 101.41 1.41l.71-.71A1 1 0 105.64 17zM12 5a1 1 0 100-2 1 1 0 000 2zM19 11h2a1 1 0 100-2h-2a1 1 0 100 2z" />
      </svg>

      {/* moon icon */}
      <svg className="swap-off fill-current w-6 h-6" viewBox="0 0 24 24">
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
      </svg>

    </label>
  );
};

export default ThemeToggle;