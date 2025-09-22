import React from 'react'


const MemoChild = React.memo(({ count }) => {
console.log('MemoChild rendered')
return <div className="card">Memoized child — count is {count}</div>
})


export default MemoChild