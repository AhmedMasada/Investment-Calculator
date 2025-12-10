import { calculateInvestmentResults } from "../util/investment";
import { formatter } from "../util/investment"

const ResultTable = ({investments}) => {

    const finalValue = calculateInvestmentResults(investments)

    const listValues = finalValue.map((value) => 
            <tr key={value.year}>
                <td>{value.year}</td>
                <td>{formatter.format(value.valueEndOfYear)}</td>
                <td>{formatter.format(value.interest)}</td>
                <td>{formatter.format(value.totalInterest)}</td>
                <td>{formatter.format(value.capital)}</td>
            </tr>
    )

  return (
        <table id='result'>
            <thead>
                <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest (Year)</th>
                <th>Total Interest</th>
                <th>Invested Capital</th>
                </tr>
            </thead>

            <tbody>
              {listValues}
            </tbody>
        </table>
  )
}

export default ResultTable