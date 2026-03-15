import React, { useState } from 'react';
import './Country.css';

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    const [Visited, setVisited] = useState(false);
    // console.log(country.population.population);
    console.log(country);

    const handleVisited = () => {
        // setVisited(true);
        // console.log('clicked')
// basic system
        // if(Visited){
        //     setVisited(false)
        // }else{
        //     setVisited(true)
        // }

// secondary system 
        // setVisited(Visited? false:true)

        // advance 
        setVisited(!Visited);
        handleVisitedCountries(country);
    }
    return (
        // <div className={`country ${Visited? 'country-visited' : 'country-not-visited'}`}>
        <div className={`country ${Visited && 'country-visited'}`}>

            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h2>Name: {country.name.common} </h2>
            <p>Population: {country.population.population} </p>
            <p>Area: {country.area.area}{country.area.area > 300000? " Big country": ' Small country'}</p>
            <button onClick={handleVisited}>{Visited? 'Visited':'Not Visited'}</button>
            <button onClick={()=> handleVisitedFlags(country.flags.flags.png)}>Add Flags</button>
        </div>
    );
};

export default Country;