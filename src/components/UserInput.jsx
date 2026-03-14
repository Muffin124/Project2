
export default function UserInput({onChange, userInput }){ 
  
    return (
    
         
      <div id="user-input">
      <div className="input-group">
        <label>Initial Investment</label>
        <input type="number" required 
               value={userInput.initialInvestment}
               onChange={(e) => onChange('initialInvestment', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Annual Investment</label>
        <input type="number" required 
               value={userInput.annualInvestment}
               onChange={(e) => onChange('annualInvestment', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Initial Investment</label>
        <input type="number" required 
               value={userInput.expectedReturn}
               onChange={(e) => onChange('expectedReturn', e.target.value)} />
      </div>
      <div className="input-group">
        <label>Duration</label>
        <input type="number" required 
               value={userInput.duration}
               onChange={(e) => onChange('duration', e.target.value)} />
      </div>
      </div>
      
    )
    
    
}