import './App.css'

function App() {
  return (
    <div className='bg-slate-400 h-screen'>
      <div className='bg-amber-50 border-2 ]'>
        <input type='text' placeholder='message' value={message} onChange={(e)=>{
          setMessage(e.target.value)
        }}/>
        <button className='border-2' onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}

export default App
