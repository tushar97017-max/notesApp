import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])


  const submitHandler = (e)=>{
    e.preventDefault();

    const copyTask=[...task]
    copyTask.push({title,detail})
    setTask(copyTask)

    console.log(copyTask)
   
    setTitle('')
    setDetail('')



  }
  const deleteNote=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)

  }


  return (
    <div className='h-screen lg:flex bg-black  text-white'>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex items-start lg:w-1/2 flex-col  gap-4 p-10'>
         <h1 className='text-3xl font-bold'>Your Notes</h1>
        
         <input className='px-5 outline-none w-full py-2 rounded  border-2' type='text' placeholder='enter heading' value={title} onChange={(e)=>{
          setTitle(e.target.value)
         }}></input>
         <textarea className='px-5 w-full outline-none py-2 rounded  border-2 h-40'  type='text' placeholder='enter detail'
         value={detail}
          onChange={(e)=>{
          setDetail(e.target.value)
         }}></textarea>
         <button className='bg-white active:scale-75 outline-none w-full text-black px-5 py-3 rounded'>Add notes</button>
       
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-3xl font-bold'>Your Notes</h1>
      <div className='flex flex-wrap items-start justify-start  gap-5 mt-5 h-[90%] overflow-auto'>
        {task.map(function(elem,idx){
          return <div key={idx} className='flex justify-between flex-col items-start relative h-72 bg-cover w-40 rounded text-black py-9 px-4 bg-[url(https://tse3.mm.bing.net/th/id/OIP.rQE-2z4GsRRsCjlZrqiffwHaKX?pid=Api&P=0&h=180)]'>
            <div>
               <h3 className='break-all leading-tight text-xl font-bold'>{elem.title}</h3>
               <p className='break-all line-clamp-4 overflow-hidden  mt-3 leading-tight font-medium text-gray-700'>{elem.detail}</p>
            </div>
            <button onClick={()=>{
              deleteNote(idx)

            }} className='w-full bg-red-600 mt-32 rounded cursor-pointer active:scale-x-95 font-bold py-1 text-white'>Delete</button>
              
           
          </div>
        

        })}
        
        </div>

      </div>
    </div>
  )
}

export default App