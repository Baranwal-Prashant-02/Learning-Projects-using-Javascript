const clock = document.getElementById('clock');
// const clock = document.querySelector('#clock')  we may also use this

setInterval(function () {
  let date = new Date();
  // console.log(date.toLocaleTimeString()); just for check
  clock.innerHTML = date.toLocaleTimeString();
}, 1000);