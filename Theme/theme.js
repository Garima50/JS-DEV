// function setDarkOrLight() {
//     if(window.matchMedia("(prefers-color-scheme: dark)")) {
//         document.body.classList.add("dark");
//         document.body.classList.remove("light");
//     } else {
//         document.body.classList.add("light");
//         document.body.classList.remove("dark");
//     }
// }
// setDarkOrLight();
 

// if(localStorage.getItem("theme")) {
//     document.body.classList.add(localStorage.getItem("theme"));
// } else {
//     setDarkOrLight();
// }
// window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function() {
//     if(!localStorage.getItem("theme")) {
//         setDarkOrLight();
//     }
// });
// let btn = document.querySelector("button");
// btn.addEventListener("click", function() {
//     if(document.body.classList.contains("dark")){
//         document.body.classList.add("light");
//         document.body.classList.remove("dark");
//         localStorage.setItem("theme", "light");
//     } else {
//         document.body.classList.add("dark");
//         document.body.classList.remove("light");
//         localStorage.setItem("theme", "dark");
//     }
// });

function applyTheme(theme) {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
}

function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setInitialTheme() {
    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme || getSystemTheme());
}

setInitialTheme();

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if(!localStorage.getItem("theme")) {
        applyTheme(getSystemTheme());
    }
});

document.querySelector("button").addEventListener("click", () => {
    const currentTheme = document.body.classList.contains("dark") ? "dark" : "light";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});