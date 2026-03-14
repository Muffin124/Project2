import { formatter } from '../util/investments';
export default function Output({results}){
    

    return ( 
        
               <table id='result'>
                <thead>
                    <tr> 
                        <td>
                            Year
                        </td>
                        <td>
                            Investment result
                        </td>
                        <td>
                            Intrest Year
                        </td>
                        <td>
                            Total Intrest
                        </td>
                        <td>
                            Invested Capital
                        </td>
                    </tr>
                </thead>
                <tbody>
                    {results.map((result, resultID) => (
                    <tr key={resultID}> 
                            <td key={resultID.year}>{result.year}</td>
                            <td key={resultID}>{formatter.format(result.valueEndOfYear)}</td>
                            <td key={resultID.interest}>{formatter.format(result.interest)}</td>
                            <td key={resultID.interest}>{formatter.format(result.valueEndOfYear-(result.annualInvestment+(result.annualInvestment*result.year)))}</td>
                            <td key={resultID.annualInvestment}>{formatter.format((result.annualInvestment+(result.annualInvestment*result.year)))}</td>
                            
                    </tr>
                ))}
                </tbody>
               </table>
    )
}