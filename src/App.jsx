import { useState, useMemo } from 'react';
import './index.css';

function App() {
  const [inputNumber, setInputNumber] = useState('');

  const num = parseInt(inputNumber, 10);
  const isValid = !isNaN(num) && num >= 0 && inputNumber !== '';

  const results = useMemo(() => {
    if (!isValid) return null;

    // 1. Factorial
    let factorial = '1';
    let factorialInt = 1n;
    if (num > 1000) {
      factorial = 'Too large to display';
    } else if (num === 0 || num === 1) {
      factorial = '1';
    } else {
      for (let i = 2n; i <= BigInt(num); i++) {
        factorialInt *= i;
      }
      factorial = String(factorialInt);
    }

    // 2. Prime Check
    let isPrime = true;
    if (num < 2) {
      isPrime = false;
    } else {
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
          isPrime = false;
          break;
        }
      }
    }

    // 3. Sum of Digits
    const sumOfDigits = String(num).split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);

    return {
      factorial,
      isPrime: isPrime ? 'Yes' : 'No',
      sumOfDigits
    };
  }, [num, isValid]);

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Number Utilities</h1>
        <p className="subtitle">Discover properties of any positive integer instantly.</p>
        
        <div className="input-group">
          <input
            type="number"
            className="number-input"
            placeholder="Enter a positive integer..."
            value={inputNumber}
            onChange={(e) => setInputNumber(e.target.value)}
            min="0"
          />
        </div>

        {isValid && results ? (
          <div className="results-grid">
            <div className="result-item factorial-card">
              <div className="result-icon">!</div>
              <span className="result-label">Factorial (!{num})</span>
              <span className="result-value" title={results.factorial}>
                {results.factorial.length > 25 ? results.factorial.substring(0, 25) + '...' : results.factorial}
              </span>
            </div>
            
            <div className={`result-item ${results.isPrime === 'Yes' ? 'prime-card' : 'not-prime-card'}`}>
              <div className="result-icon">P</div>
              <span className="result-label">Is Prime?</span>
              <span className="result-value">{results.isPrime}</span>
            </div>

            <div className="result-item sum-card">
              <div className="result-icon">∑</div>
              <span className="result-label">Sum of Digits</span>
              <span className="result-value">{results.sumOfDigits}</span>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            {inputNumber !== '' ? 'Please enter a valid non-negative integer.' : 'Your results will appear here elegantly.'}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
