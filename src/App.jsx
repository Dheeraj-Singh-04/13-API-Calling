import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";
import { useState } from "react";
function App() {
  const [data, setData] = useState([]);

  async function getData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
    const data = await response.json();
    console.log(data);
  }

  const getData2 = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");

    setData(response.data);
  }; 
  // same thing can done using the axios, for this install the axios
  return (
    <>
      {/* <button onClick={getData}>Get response </button> */}
      <button onClick={getData2}>Get response </button>
      {data.map((elem, idx) => {
        return (
          <div key={idx}>
            {elem.author},{"at index=>"},{idx}
          </div>
        );
      })}
    </>
  );
}

export default App;
