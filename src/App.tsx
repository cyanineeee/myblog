import { useState } from 'react'

function App() {
  const [count,setCount] = useState<number>(0)

  return (
    <>
      hello, this is cyanine's blog!
      <button onClick={() => setCount(count + 1)}>click</button>
      <div>{count}</div>
    </>
  )
}

export default App
