import React, { useState } from "react";

function BMICalculator () {
    const [weight, setWeight] = useState('');
    const [feet, setFeet] = useState('');
    const [inches, setInches] = useState('');
    const [bmi, setBmi] = useState('');
    const [category, setCategory] = useState('');

    const calculateBmi = (e) => {
        e.preventDefault();

        const totalInches = (parseFloat(feet) * 12) + parseFloat(inches);
        const heightInMeters = totalInches * 0.0254;
        const weightKg = parseFloat(weight) * 0.453592;
        // check valid input
        if (heightInMeters > 0 && weight > 0) {
            // using metric bmi calculation
            // metric bmi = weight(kg) / height(m)^2
            const calculatedBmi = weightKg / Math.pow(heightInMeters, 2);
            setBmi(calculatedBmi.toFixed(2));
            determineBmiCategory(calculatedBmi);
        } else {
            setBmi(null);
            setCategory('Please enter valid values.');
        }
        
    }
    
    const determineBmiCategory = (bmiValue) => {
        // metric bmi = weight(kg) / height(m)^2
        if(bmiValue < 18.5) {
            setCategory('Underweight');
        } else if(bmiValue >= 18.5 && bmiValue <= 24.9) {
            setCategory('Healthy Weight');
        } else if(bmiValue >= 25 && bmiValue <= 29.9) {
            setCategory('Overweight');
        } else if(bmiValue > 30) {
            setCategory('Obese');
        }
    }

    return (
        <div>
            <h1>BMI Calculator</h1>
            <div className="input-portion">
                <label>Height (Feet):</label>
                <input
                    type="number"
                    value={feet}
                    onChange={(e) => setFeet(e.target.value)}
                 />
            </div>

            <div className="input-portion">
                <label>Height (Inches):</label>
                <input
                    type="number"
                    value={inches}
                    onChange={(e) => setInches(e.target.value)}
                 />
            </div>

            <div className="input-portion">
                <label>Weight (lbs):</label>
                <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                 />
            </div>
            <button onClick={calculateBmi}>Calculate BMI</button>

            {bmi && (
                <div>
                    <h2>Your BMI: {bmi}</h2>
                    <h2>Category: {category}</h2>
                </div>
            )}
        </div>
    );
}

export default BMICalculator;