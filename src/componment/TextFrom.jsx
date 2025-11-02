import React, {useState} from 'react'

const TextFrom = (props) => {

    const handleUpClick = ()=>{
        console.log("Uppercash was clicked "+text);
        let newText = text.toUpperCase();
        setText(newText)
    }

    const handleLowerClick = ()=>{
        console.log("Lowercase was clicked "+text);
        let newText = text.toLowerCase();
        setText(newText)
    }

    const handleOnChange = (event)=>{
        console.log("On change");
        setText(event.target.value)
    }

    const [text, setText] = useState ('')
    return (
        <div>
        <h1 className='text-center'>{props.heading}</h1>
      <div className="mb-3 w-200 border border-4 border-dark" >
        
        <textarea className='form-control text-center bg-secondary text-white custom-placeholder' placeholder='Enter Your Text' value={text} onChange={handleOnChange} id="myBox" row="8"></textarea>
      </div>
        <div className='flex flex-col justify-center items-center  gap-4 '>

        <button className="btn btn-success " onClick={handleUpClick}>Convert to Upperash</button>
        <button className="btn btn-danger " onClick={handleLowerClick}>Convert to Lowercase</button>
        </div>
    </div>
  )
}

export default TextFrom;    
