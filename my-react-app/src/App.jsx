import { useEffect } from 'react'


function App() {

  useEffect(() => {
    console.log("component loaded")
  }, [])

  return (
    <>
      <h1>Hello Student</h1>
    </>
  )
}

export default App