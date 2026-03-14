
import { Suspense } from 'react';
import './App.css';
import Countries from './components/countries/Countries'


const dataPromise = fetch('https://openapi.programming-hero.com/api/all').then(res =>res.json())

function App() {
  

  return (
    <>
      <Suspense fallback={<p>'Data is loading...'</p>}>
        <Countries dataPromise={dataPromise}></Countries>
      </Suspense>

      

      

      
    </>
  )
}

export default App
