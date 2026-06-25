const form = document.querySelector('form');
// this usecase will give you empty
// const height = parseInt(document.querySelector('#height').value)

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');


if (height === '' || height < 0 || isNaN(height) || height < 50 || height > 300) {
    results.innerHTML = `Please give a valid height ${height}`;
} else if (weight === '' || weight < 0 || isNaN(weight) || weight < 2 || weight > 500) {
    results.innerHTML = `Please give a valid weight ${weight}`;
} else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);

    if (bmi < 18.6) {
        results.innerHTML = `BMI: ${bmi} <br> Under Weight`;  
    } else if (bmi >= 18.6 && bmi <= 24.9) {
        results.innerHTML = `BMI: ${bmi} <br> Normal`;  
    } else {
        results.innerHTML = `BMI: ${bmi} <br> Over Weight`;
    }
}
});
