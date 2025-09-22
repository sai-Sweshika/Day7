import React, { useContext } from 'react'
import { ThemeContext } from '../ThemeContext'


const ThemeToggle = () => {
const { theme, toggleTheme } = useContext(ThemeContext)


return (
<button onClick={toggleTheme} aria-label="Toggle theme" className="btn">
{theme === 'light' ? 'Light' : 'Dark'}
</button>
)
}


export default React.memo(ThemeToggle)