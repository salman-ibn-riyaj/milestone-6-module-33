import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({dataPromise}) => {

    const [visitedCountries, setVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) => {
        console.log('coutry clicked', country);
    }

    const dataCountries = use(dataPromise);
    const countries = dataCountries.countries;
    // console.log(countries);
    return (
        <div>
            <h2>In the country: {countries.length}</h2>

            <p>Total countries visited:  </p>

            <div className='countries'>
                {
                countries.map(country => <Country handleVisitedCountries={handleVisitedCountries} country={country} key={country.cca3.cca3} ></Country>)
            }
            </div>
        </div>

    );
};

export default Countries;