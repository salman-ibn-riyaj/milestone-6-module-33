import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({dataPromise}) => {

    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);

    const handleVisitedCountries = (country) => {
        console.log('coutry clicked', country);
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
    }

    const handleVisitedFlags = (flag) => {
        const updatedFlags = [...visitedFlags, flag];
        setVisitedFlags(updatedFlags);
    }

    const dataCountries = use(dataPromise);
    const countries = dataCountries.countries;
    // console.log(countries);
    return (
        <div>
            <h2>In the country: {countries.length}</h2>

            <h3>Total countries visited: {visitedCountries.length} </h3>

            <h3>Total Visited Flags: {visitedFlags.length} </h3>

            <div className='flags'>
                {
                visitedFlags.map((flag, index)=> <img key={index} src={flag}></img>)
                }
            </div>

            <ol>
                {
                visitedCountries.map(country => <li key={country.cca3.cca3} >{country.name.common}</li>)
            }
            </ol>

            <div className='countries'>
                {
                countries.map(country => <Country handleVisitedCountries={handleVisitedCountries} key={country.cca3.cca3} country={country} handleVisitedFlags={handleVisitedFlags} ></Country>)
                }
            </div>
        </div>

    );
};

export default Countries;