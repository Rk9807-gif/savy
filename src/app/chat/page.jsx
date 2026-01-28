"use client";

import { useEffect, useState } from "react";
import { askGemini } from "./actions";
import { createClient } from "../client";
import ReactMarkdown from 'react-markdown';

export  function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleSubmit = async () => {
    setLoading(true);

    // send new question + old chat to server
    const answer = await askGemini(input, history);

    setResponse(answer);

    // save conversation in browser memory
    setHistory(prev =>
      prev.concat({ question: input, answer: answer })
    );

    setLoading(false);
  };

  return (
    <div style={{ padding: "50px" }}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask AI..."
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Thinking..." : "Send"}
      </button>

      <p>{response}</p>

      <ul>
        {history.map((item, i) => (
          <li key={i}>
            <b>You:</b> {item.question}<br />
            <b>AI:</b> {item.answer}
          </li>
        ))}
      </ul>
    </div>
  );
}




export default function Chat(){

    const [input, setInput] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState([]);

    useEffect(()=>{
      async function syncHistory(params) {
        const client = createClient();
        
        const user = await client.auth.getUser();
        if (!user){
          return;
        }
      }
    },[history])

    const handleSubmit = async () => {
      setLoading(true);

      // send new question + old chat to server
      const answer = await askGemini(input, history);
      console.log(answer);
      setResponse(answer);

      // save conversation in browser memory
      setHistory(prev =>
        prev.concat({ question: input, answer: answer })
      );

      setLoading(false);
    };



    return(
        <div className="h-screen grid grid-rows-[auto_1fr_auto] pb-4 px-3 [&_*::-webkit-scrollbar]:w-2  [&_*::-webkit-scrollbar-track]:hidden [&_*::-webkit-scrollbar-thumb]:bg-neutral-700 [&_*::-webkit-scrollbar-thumb]:rounded-full [&_*::-webkit-scrollbar-track]:my-1">
            <div className="font-bolder text-xl my-2">
                NextJs + GenAi
            </div> 
            <div className="grid max-w-xl mx-auto my-1 overflow-y-auto overflow-x-hidden">
              <div className="ms-10 pe-1 font-sm">
                  {history.map((item, i) => (
                    <div key={i} className="grid">
                      <div className="ml-auto bg-neutral-700/30 rounded-2xl rounded-tr-none p-2 min-w-20 max-w-100 text-center my-2">
                        {item.question || ""}
                      </div>
                      <div className="me-2 w-full min-w-0 break-words overflow-hidden">
                        <ReactMarkdown>
                            {item.answer || ""}
                        </ReactMarkdown>
                      </div>
                    </div>
                  ))}
    
              </div>
            
              <div className={`${!loading && "hidden"} flex flex-row gap-2 my-2`}>
                <span className="block size-5 rounded-full bg-white/30 animate-pulse"></span>
                <span className="block size-5 rounded-full bg-white/60 animate-pulse [animation-delay:0.3s]"></span>
                <span className="block size-5 rounded-full bg-white/90 animate-pulse [animation-delay:0.6s]"></span>
              </div>
            </div>
            <div className="flex flex-col min-h-20 min-w-150 max-w-200 bg-neutral-800/60 rounded-3xl p-4 mx-auto">
                <div className="flex items-center">
                    <textarea 
                    rows={4}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter your prompt..." 
                    className="w-full outline-none text-sm resize-none" type="text"/>
                </div>
                <button className={`self-end w-fit rounded-full bg-blue-900 py-2 px-4 ${!loading && "hover:scale-101 active:scale-99"}`}
                  onClick={handleSubmit}
                  disabled={loading}
                > ➤  Send</button>
            </div>       
            
        </div>
    )
}
