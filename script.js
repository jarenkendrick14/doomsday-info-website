const myIndex = 0;
carousel();

function carousel(){
    var i;
    var x = document.getElementsByClassName("myHeroImage");

    for (i = 0; i < x.length; i++){
        x[i].style.display = "none";
    }
    myIndex++;

    if (myIndex > x.length) {myIndex = 1}
    x[myIndex-1].style.display = "block";
    setTimeout(carousel, 3000);
}


// Set the data we're counting down to
const countDownDate = new Date("Dec 18, 2026 00:00:00").getTime();

// Update the count down every 1 second
const x = setInterval(function() {

    // Get today's date and time
    const now = new Date().getTime();

    // Find the distance between now and the count down date
    const distance = countDownDate - now;

    // Time calculation for days, hours, minutes, and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result in the element with id="countdown"
    document.getElementById("countdown").innerHTML = days + "d " + hours + "h "+ minutes + "m "+ seconds + "s ";

    if (distance < 0){
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "THE DOOM HAS ARRIVED";
    }
}, 1000);