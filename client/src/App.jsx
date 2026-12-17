import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import TripCard from "./components/TripCard";

import SearchBar from "./components/SearchBar";

function App() {
  // Store search keywords
  const [search, setSearch] = useState("");

  // Store tourist attractions from the server
  const [trips, setTrips] = useState([]);

  function handleTagClick(tag) {
  const keywords = search.trim().split(/\s+/);

  if (!keywords.includes(tag)) {
    setSearch(`${search} ${tag}`.trim());
  }
}

  // Fetch data from the backend
  async function getTrips() {
    const response = await axios.get(
      `http://localhost:4001/trips?keywords=${encodeURIComponent(search)}`
    );

    // console.log(response.data.data); the data is working after checking in console

    setTrips(response.data.data);
  }

  // Fetch data when the component mounts
  // and whenever search changes
  useEffect(() => {
    getTrips();
  }, [search]);

return (
  <div className="App">
    <h1>เที่ยวไหนดี</h1>

   <SearchBar search={search} setSearch={setSearch} />

   <div className="trip-list">
 {trips.map((trip) => (
  <TripCard
    key={trip.eid}
    trip={trip}
    onTagClick={handleTagClick}
  />
))}
</div>
  </div>
);
}

export default App;