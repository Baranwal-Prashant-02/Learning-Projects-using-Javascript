/*  this code also work same (here we use nested arrow function)
    arrow funtion ke andr dusra function

const buttons = document.querySelectorAll('.button');
buttons.forEach(button => {
  button.addEventListener('click', (e) => {
      document.body.style.backgroundColor = e.target.id;  //e.target is help us to know which "specific button that was clicked"
  });
});
*/

const buttons = document.querySelectorAll('.button')
const body = document.querySelector('.canvas')

buttons.forEach( function(button){
    button.addEventListener('click' , function(e){
        // console.log(e);          // here we get to know about event 
        // console.log(e.target);  //here we get to know about from where(which click button) the event comes from


    if (e.target.id === 'grey') {
      body.style.backgroundColor = e.target.id;  // here we set the color of e.target color as a background color of document (id contains the color (check in index.html))
    }
    if (e.target.id === 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'blue') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
      
    })
})