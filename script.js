//alert

const myName = prompt("What is your name?");
const mood = prompt("What is your mode?");
function nullyValName (value) {
    if (value !== null) {
        return value;
    }
    else {
        return "Guest";
    }
}

function nullyValMood (value) {
    if (value !== null) {
        return value;
    }
    else {
        return "not known";
    }
}

let greeting = `Welcome to ${nullyValName (myName)}'s portfolio website my mood today is ${nullyValMood (mood)}`;
alert(greeting);

const darkModeButton = document.querySelector('.dark-mode-button');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    darkModeButton.textContent = 'Light';
}


darkModeButton.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');
    
    
    if (document.body.classList.contains('dark-mode')) {
        darkModeButton.textContent = 'Light';
        localStorage.setItem('theme', 'dark');

    } else {
        darkModeButton.textContent = 'Dark';
        localStorage.setItem('theme', 'light');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggle-experience');
    const experienceBlocks = document.getElementById('my-experience-blocks');

    if (toggleBtn && experienceBlocks) {
        toggleBtn.addEventListener('click', () => {
            const isHidden = experienceBlocks.classList.toggle('hidden');
            
            
            if (isHidden) {
                toggleBtn.textContent = 'Show';
            } else {
                toggleBtn.textContent = 'Hide';
            }
        });
    }
});