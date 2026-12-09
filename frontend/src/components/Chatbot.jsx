import { useState } from 'react'

const Chatbot = () => {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])

  const sendMessage = () => {
    if (!message.trim()) return
    setMessages([...messages, { text: message, type: 'user' }])
    setMessage('')
  }

  return (
    <div className="flex-1 p-6">
      <h1 className="mb-4 text-2xl font-bold">Chatbot</h1>
      <div className="mb-4 h-96 rounded border p-4">
        {messages.map((item, index) => (
          <p key={index} className="mb-2">{item.text}</p>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
          className="flex-1 rounded border px-3 py-2"
          placeholder="Type a message"
        />
        <button onClick={sendMessage} className="rounded bg-blue-600 px-4 text-white">
          Send
        </button>
      </div>
    </div>
  )
}

export default Chatbot
