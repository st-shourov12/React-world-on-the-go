import Countries from './components/Countries/Countries';
import './App.css';
import { Suspense } from 'react';

function App() {
  const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then((res) => res.json())
  return (
    <>
    <Suspense fallback = "loading....">
      <Countries countriesPromise={countriesPromise}></Countries>
    </Suspense>
      
      
      
    </>
  )
}

export default App
