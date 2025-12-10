import { useState } from 'react'

import Header from './components/Header'
import UserInput from './components/UserInput'
import ResultTable from './components/ResultTable'


const App = () => {
  const [investments, setInvestments] = useState({
    initialInvestment: 1,
    annualInvestment: 1,
    expectedReturn: 1,
    duration: 1
  });

  const inputValidation = investments.duration >= 1;

  return (
    <main>
      <Header />
      <UserInput
        investments={investments}
        setInvestments={setInvestments} />
        {!inputValidation && <p className='center'>Please enter a valid Duration!</p>}
        {inputValidation && <ResultTable investments={investments} />}
    </main>
  )
}

export default App