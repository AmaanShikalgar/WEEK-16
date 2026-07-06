import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [socket,setSocket] = useState(null);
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
    <div>
      <input type='text' placeholder='message' value={message} onChange={(e)=>{
        setMessage(e.target.value)
      }}/>
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default App
