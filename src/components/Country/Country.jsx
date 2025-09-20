import React, { useState } from 'react';
import './Country.css';

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    const [visited , setVisited] = useState(false)
    const handleVisited = () =>{
        setVisited(visited ? false : true);
        handleVisitedCountries(country);
    };
    
    return (
        <div className={`country ${visited && 'visited'}`}>
            <div className="info-1">
                <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
                <h2>Name : {country.name.common}</h2>
                <h3>Population : {country.population.population}</h3>
                <h3>Area : {country.area.area > 300000 ? "Big Country" : "Small Country"}</h3>

            </div>
            <div className="info">
                <button onClick={handleVisited}>
                    {visited ? "Visited" : "Not Visited"}
                </button>
                <button onClick={() => {handleVisitedFlags(country.flags.flags.png)}}>Add Visited Flag</button>
            </div>
            
        </div>
    );
};

export default Country;