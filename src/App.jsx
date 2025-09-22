import React from 'react'
import ThemeProvider from './ThemeContext'
import ErrorBoundary from './ErrorBoundary'
import Header from './Components/Header'
import Content from './Components/Content'


export default function App() {
return (
<ThemeProvider>
<ErrorBoundary>
<div className="app-root">
<Header />
<main style={{ padding: 20 }}>
<Content />
</main>
</div>
</ErrorBoundary>
</ThemeProvider>
)
}