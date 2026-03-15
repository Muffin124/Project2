import  { useState } from 'react'
import Header from './components/Header'
import UserInput from './components/UserInput'
import Output from './components/Output'
import { calculateInvestmentResults } from './util/investments'; 

function App() {
const [haveInput, setHaveInput] = useState({ 
    initialInvestment:0,
    annualInvestment:0,
    expectedReturn:0,
    duration:0,
})
console.log('Tomek');
    function onChangeInput(inputIdentifier, newValue){
       setHaveInput(prev => ({ 
          ...prev, 
          [inputIdentifier]: +newValue
       }))
        
    }
    const resultsData = calculateInvestmentResults(haveInput);

  return (
    <>
    <Header/> 
    
    <UserInput userInput={haveInput} onChange={onChangeInput} /> 
   
    <Output results={resultsData}/>
    </>
  )
}

export default App
