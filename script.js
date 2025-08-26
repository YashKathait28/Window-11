let startButton = document.getElementsByClassName("start-button")[0];
let startMenu = document.getElementsByClassName("startmenu")[0];

startButton.addEventListener("click", () => {
    if (startMenu.style.bottom === "60px") {
        startMenu.style.bottom = "-650px";
    } else {
        startMenu.style.bottom = "60px";
    }
});
