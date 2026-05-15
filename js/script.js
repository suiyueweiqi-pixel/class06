const photo = document.querySelector("#photo");
const fibtn = document.getElementById("FiBtn");
const fobtn = document.getElementById("FoBtn");
const myimg = document.getElementById("myimg");

const keyframes = {
    opacity: [0, 1],
    transform: ["translate(0,0)", "translate(150px,150px)"]
};
const keyframesOut = {
    opacity: [1, 0],
    transform: ["translate(0,0)", "translate(-150px,-150px)"]
};

const optionFade = {
    duration: 1000,
    fill: "forwards"
};

const optionMove = {
    duration: 700,
    fill: "forwards",
    easing: "ease-out"
};

let lastX = 0;
let lastY = 0;

document.addEventListener("dblclick", (e) => {
    const currentX = e.clientX;
    const currentY = e.clientY;

    const keyframeMyImg = {
        opacity: [0.6, 1],
        transform: [
            `translate(${lastX}px, ${lastY}px) rotate(0deg) scale(1)`,
            `translate(${currentX}px, ${currentY}px) rotate(360deg) scale(1.4)`
        ]
    };

    myimg.animate(keyframeMyImg, optionMove);

    lastX = currentX;
    lastY = currentY;
});

// フェードイン
fibtn.onclick = () => {
    photo.animate(keyframes, optionFade);
};

// フェードアウト
fobtn.onclick = () => {
    photo.animate(keyframesOut, optionFade);
};