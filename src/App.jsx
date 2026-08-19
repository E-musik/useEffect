import { useState, useEffect } from 'react'

function App() {
  const [name, setName] = useState('')
  const [Language, setLanguage] = useState('')

  useEffect(() => {
    console.log("Name Changed:", name)
    console.log("Language Changed:", Language)
  }, [name, Language])


  useEffect(() => {
    document.title = name ? `${name}'S Profile` : "My Profile"
  }, [name])

  return (
    <div>
      <h1>My Profile</h1>
      <input type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}

      />
      <br /><br />
      <input type="text"
      placeholder="What Language?"
      value={Language}
      onChange={(event) => setLanguage (event.target.value)} 
      
      />
      <h2> Name: {name} </h2>  
      <h2>Language: {Language}</h2>
        
    </div>
  );
}

export default App
