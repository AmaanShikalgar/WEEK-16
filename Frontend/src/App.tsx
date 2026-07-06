import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [socket,setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState("");

  const sendMessage = () =>{
    if(!socket){
      return;
    }
    //@ts-ignore
    socket.send(message)
  }

  useEffect(()=>{
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws)

    ws.onmessage=(message)=>{
      alert(message.data)
    }
  },[]);

  return (
    <div className='bg-slate-600 flex justify-center items-center h-screen'>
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
