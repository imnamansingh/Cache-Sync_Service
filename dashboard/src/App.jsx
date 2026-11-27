import { useEffect } from "react";
import Home from "./components/Home/Home.jsx"
import { startEventStream } from "./backend/eventStream.js";
import { useDispatch } from "react-redux"
import { setData } from "./store/redisSlice.js"

function App() {

    const dispatch = useDispatch()

    useEffect(() =>{

      const eventSource = startEventStream();

      eventSource.onmessage = (event) => {

            try {
                const { state } = JSON.parse(event.data);
                dispatch(setData({ redisData: state }));
            } catch (error) {
                console.error("Failed to process Redis event stream message:", error);
            }
        };

        eventSource.onerror = (error) => {
            console.error("Redis event stream connection error:", error);
        };

        return () => eventSource.close();
        
    },[]);

  return (
    <>
      <Home/>
    </>
  )
}

export default App
