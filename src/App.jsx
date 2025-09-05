import React from 'react'
import {useState} from 'react'
import '../src/App.css' 

const App = () => {
  const [formData, setFormData] = useState(
    { email:'',password:''})

    function getinputvalue(e){
      setFormData({...formData,[e.target.name]: e.target.value})
    }

  function formsubmit(e){
      e.preventDefault()
      console.log(formData)
       // ✅ fields clear karne ke liye reset
    setFormData({ email: '', password: '' })
    }

  return (
    <>
    <h1 className='formheading'>FORM</h1>
      <form >
      <label>Email:</label>
      <input type="text" placeholder='Enter your email' name="email" onChange={getinputvalue} value={formData.email}/>
      
      <br /><br />
      <label>Password:</label>
      <input type="text" placeholder='Enter your password' name='password' onChange={getinputvalue} value={formData.password}/>
      <button type='submit' onClick={formsubmit}>Submit</button>
</form>
    </>
  )
}

export default App
