let btn = document.querySelector(".generate");
let serial = document.querySelector(".serial");

btn.onclick = function() {

    let characters = "1234567890!@#$%^&*()_+-=?><asdfghjklqwertyuiopzxcvbnmASDFGHJKLQWERTYUIOPZXCVBNM";
    let charCount = 10;
    let random = "";
    for(let i = 0; i < charCount; i++) {
        random += characters[Math.floor(Math.random() * characters.length)]
    }
    serial.innerHTML = random
};
