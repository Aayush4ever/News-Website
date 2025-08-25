export default function ThemeToggle({ theme, setTheme }) {
    const toggle = () => setTheme(theme === 'dark' ? 'light' : 'dark')
  
    return (
      <button
        onClick={toggle}
        className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
      >
        {theme === 'dark' ? '🌙 Dark Mode' : '🌞 Light Mode'}
      </button>
    )
  }