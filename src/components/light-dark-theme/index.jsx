
import useLocalStorage from "./uselocalstorage";

import './style.css'
function index() {
  const [theme, setTheme] = useLocalStorage("theme", "light");// since USElocalstorage return value  ie theme = light or dark and updatedvalue ==== setTheme SO NOW updatedvalue and setTheme is same ........

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <div className={theme}>
      <h1>{theme} mode</h1>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default index;
