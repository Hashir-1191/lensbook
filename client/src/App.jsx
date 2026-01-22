import { useEffect } from "react";
import axios from "axios";

function App() {

  useEffect(() => {
    axios.get("http://localhost:5000/")
      .then(res => {
        console.log("Backend says:", res.data);
      })
      .catch(err => {
        console.error("Backend error:", err);
      });
  }, []);

  return (
    <div>
      <h1>LensBook – Photography Booking Platform</h1>
      <p>Check browser console for backend message</p>
    </div>
  );
}

export default App;
