import React, { useState } from 'react'
import "./SearchBar.css"
import axios from 'axios';
import CricketCard from "./CricketCard"
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"
import "./CricketCard.css";

const SearchBar = () => {
  const [search, setSearch] = useState([]);
  const [teamName, setTeamName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  {/* ------------------------
    Providing a user facing feedback When API is fail
    -------------------------- */}
  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/v1/player?team=${teamName}`);
      setSearch(response.data);
    } catch (err) {
      console.error("Error fetching data : ", err);
      setError("Failed to fetch data. Please try again.")
    } finally {
      setLoading(false);
    }
  }


  return (
    <div>
      {/* Add here all team Logo  */}
      {/* <marquee behavior="">
        IPL
      </marquee> */}
      <div className='search'>
        <input type="text"
          placeholder='Search Team'
          className='inpt'
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
        />
        <button onClick={handleSearch}>S</button>
      </div>

      {loading && <p>Loading....</p>}
      {error && <p>{error}</p>}
      {search && search.length > 0 && (
        <ul className='list'>
          <Carousel responsive={responsive}>
            {search.map((element) => (
              <CricketCard className='card' key={element.id} actualData={element} />
            ))}
          </Carousel>
        </ul>
      )}
    </div>
  )
}

export default SearchBar;