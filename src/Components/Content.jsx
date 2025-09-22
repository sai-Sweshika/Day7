import React, { useState } from 'react'
import MemoChild from './MemoChild'


const Content = () => {
const [count, setCount] = useState(0)
const [explode, setExplode] = useState(false)

if (explode) {
throw new Error('Demo error triggered from Content component')
}


return (
<section>
<p>This small app shows <strong>useContext</strong>, <strong>React.memo</strong>, and an <strong>ErrorBoundary</strong>.</p>


<div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 16 }}>
<button className="btn" onClick={() => setCount((c) => c + 1)}>Increment</button>
<span>Count: {count}</span>
<button className="btn secondary" onClick={() => setExplode(true)}>Throw error</button>
</div>


<div style={{ marginTop: 16 }}>
<MemoChild count={count} />
</div>
</section>
)
}


export default React.memo(Content)