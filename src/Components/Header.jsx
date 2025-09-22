import React, { useContext } from 'react'
import { ThemeContext } from '../ThemeContext'
import ThemeToggle from './ThemeToggle'

const Header = React.memo(() => {
const { theme } = useContext(ThemeContext)


return (
<header className="header">
<h1>Theme Switcher App</h1>
<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
<span style={{ fontSize: 14 }}>Mode: {theme}</span>
<ThemeToggle />
</div>
</header>
)
})


export default Header