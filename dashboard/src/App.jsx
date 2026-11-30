import { useEffect, useState } from "react";
import Home from "./components/Home/Home.jsx"
import { startEventStream } from "./backend/eventStream.js";
import { useDispatch } from "react-redux"
import { setData } from "./store/redisSlice.js"

function App() {

    const dispatch = useDispatch()
    const [loading, setLoading] = useState(true);

    useEffect(() =>{

      const eventSource = startEventStream();

      eventSource.onmessage = (event) => {

            try {  
                const { state } = JSON.parse(event.data);
                dispatch(setData({ redisData: state }));
            } catch (error) {
                console.log("Failed to process Redis event stream message:", error);
            }
        };

        eventSource.onerror = (error) => {
            console.log("Redis event stream connection error:", error);
        };

        setLoading(false);

        return () => eventSource.close();
        
    },[]);

  return loading ? <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-lg font-medium text-slate-200">...Loading</div> : (
    <>
      <Home/>
    </>
  )
}

export default App
