import { useState } from 'react'

function App() {
  const [fName, setfName] = useState('');
  const [lName,setlName]=useState('');
  const [fullName,setfullName]=useState('');

  const handleSubmit=(e)=>{
    e.preventDefault();
    setfullName(fName+" "+lName);
  }

  return (
    <>
    <h1>Full Name Display</h1>
    <form onSubmit={handleSubmit}>
    <label htmlFor="firstName">First Name:</label>
    <input type="text" id='firstName' value={fName} onChange={(e)=>setfName(e.target.value)} required/>
    <br />
    <label htmlFor="lastName">Last Name:</label>
      <input type="text" id='lastName' value={lName} onChange={(e)=>setlName(e.target.value)} required />
      <br />
      <button type='submit'>Submit</button>
    </form>
    {fullName && <p>Full Name: {fullName}</p>}
    </>
  )
}

export default App
