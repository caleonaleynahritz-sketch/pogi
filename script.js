const message = `Hi my love!, happy new year let's celebrate and welcome 2027. \nMake some new memories and long living love and laughter for the both of us. \n\nI know lately we've gone through many disagreement and argument but i still want to stay with you. Let's make the new year affect us becoming into the better version of us baby, make it special with you by my side. \n\nLeaa loves you very much and always wil be here for you. \nI miss you so much baby:( \n\nI deeply love you very much. Mahal na mahal kita..`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout( () => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter () {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}