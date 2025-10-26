const btn = document.getElementById('calculate');
const resetBtn = document.getElementById('reset');
const resultDiv = document.getElementById('result');
const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');

btn.addEventListener('click', () => {
    let height = heightInput.value;
    let weight = weightInput.value;

    if (height == "" || weight == "") {
        alert('Please fill out the input fields!');
        return;
    }

    // calculation process of BMI
    height = height/100

    let BMI = (weight / (height * height));
    BMI = BMI.toFixed(2);

    resultDiv.textContent = BMI;
    resetBtn.style.display = 'inline-block';

    let status = '';

    if(BMI < 18.5){
        status = "Underweight";
    }
    else if(BMI >= 18.5 && BMI <= 25){
        status = "Healthy";
    }
    else if(BMI >= 25 && BMI <= 30){
        status = "Overweight";
    }
    else if(BMI > 30){
        status = "Obese";
    }

    document.getElementById('status').innerHTML = `Status :<span id="status"> ${status}</span>`;
})

resetBtn.addEventListener('click', ()=>{
    resultDiv.textContent = '00.00';
    heightInput.value= '';
    weightInput.value = '';
    document.getElementById('status').innerHTML = '';

    resetBtn.style.display = 'none';
})


