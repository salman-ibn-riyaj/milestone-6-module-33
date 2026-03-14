import React, { use } from 'react';
import Country from '../Country/Country';

const Countries = ({dataPromise}) => {

    const dataCountries = use(dataPromise);
    const countries = dataCountries.countries;
    // console.log(countries);
    return (
        <div>
            <h2>In the country: {countries.length}</h2>

            {
                countries.map(country => <Country country={country} key={country.cca3.cca3} ></Country>)
            }
        </div>

    );
};

export default Countries;