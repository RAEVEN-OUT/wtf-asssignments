
const body = document.body;
const heading = document.getElementById('heading');
const paragraph = document.getElementById('paragraph');
const themeButton = document.getElementById('theme-btn');
const themeDisplay = document.getElementById('theme-display');
const container = document.querySelector('.container');

let isLightMode = true;

function setLightTheme() {
    body.style.backgroundColor = '#ffffff';
    body.style.color = '#000000';
    body.style.fontFamily = 'Arial, sans-serif';
    container.style.backgroundColor = '#f9f9f9';
    themeButton.style.backgroundColor = '#333333';
    themeButton.style.color = '#ffffff';
    themeDisplay.textContent = 'Light Mode';
    themeDisplay.style.color = '#333333';
    isLightMode = true;
}
function setDarkTheme() {
    body.style.backgroundColor = '#000000';
    body.style.color = '#ffffff';
    body.style.fontFamily = 'Georgia, serif';
    container.style.backgroundColor = '#1a1a1a';
    themeButton.style.backgroundColor = '#ffffff';
    themeButton.style.color = '#000000';
    themeDisplay.textContent = 'Dark Mode';
    themeDisplay.style.color = '#ffffff';
    isLightMode = false;
}

themeButton.addEventListener('click', function () {
    if (isLightMode) {
        setDarkTheme();
    } else {
        setLightTheme();
    }
});

setLightTheme();