import React from 'react'

const profileCard = () => {

  const TextCss ={
    background: '#fff',
    textAlign: 'center',
    padding: '20px',
    margin: '20px',
    borderRadius: '10px',
    border: '1px solid #ccc',
    color: '#333',
    fontFamily: 'Arial, sans-serif',



  }
  return(
    <div style= {{Display: 'flex'}}>
    <div style = {TextCss}>
      <div style = {{height: '200px'}}>

        <image 
         src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN1z-c7t7zKPG19RDMMoQ_LZmQcsfWEbtNqpGbiNsySA&s=10"
         alt = " "
         />
  
  <h1>Name : rahul gandhi</h1>
  <p>age:52</p>
  <p>designation: leader</p>
  <p>bio: Rahul Gandhi is an Indian politician who is the current President of the Indian National Congress and a member of the Lok Sabha.</p>
  <p>locatin: Delhi</p>
  <p>email: rahulgandhi@example.com</p>
  </div>

</div>
    </div>
    
  )
}

export default profileCard;
