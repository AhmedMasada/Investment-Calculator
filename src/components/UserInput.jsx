
const UserInput = ({investments, setInvestments}) => {

    const handleInitialInvestment = (event) => {
        setInvestments({...investments, initialInvestment: +event.target.value })
    }
    const handleAnnualInvestment = (event) => {
        setInvestments({...investments, annualInvestment: +event.target.value})
    }
    const handleReturn = (event) => {
        setInvestments({...investments, expectedReturn: +event.target.value})
    }
    const handleDuration = (event) => {
        setInvestments({...investments, duration: +event.target.value})
    }

  return (
    <section id='user-input' >
        <div className='input-group'>
            <p>
            <label htmlFor='initial'>INITIAL Investment</label>
            <input 
                id='initial'
                type="number"
                value={investments.initialInvestment}
                onChange={()=>handleInitialInvestment(event)}
                />
            </p>
            <p>
            <label htmlFor='annual'>ANNUAL Investment</label>
            <input 
                id='annual'
                type="number"
                value={investments.annualInvestment}
                onChange={()=>handleAnnualInvestment(event)}
                />
            </p>
        </div>
        <div className='input-group'>
            <p>
            <label htmlFor='return'>EXPECTED RETURN</label>
            <input 
                id='return'
                type="number"
                value={investments.expectedReturn}
                onChange={()=>handleReturn(event)}
                />
            </p>
            <p>
            <label htmlFor='duration'>DURATION</label>
            <input 
                id='duration'
                type="number"
                value={investments.duration}
                onChange={()=>handleDuration(event)}
                />
            </p>
        </div>
    </section>
  )
}

export default UserInput