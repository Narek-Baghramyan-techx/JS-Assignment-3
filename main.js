import { increment, reset } from './counter.js';

const countEl = document.querySelector('.count');
const incBtn = document.querySelector('.incrementBtn');
const resetBtn = document.querySelector('.resetBtn');

incBtn.addEventListener('click', () => {
    countEl.textContent = increment();
});

resetBtn.addEventListener('click', () => {
    countEl.textContent = reset();
});

// Form
const form = document.querySelector('.welcomeForm');
const input = document.querySelector('.username');
const message = document.querySelector('.message');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (input.value.length >= 3) {
        message.textContent = `Welcome, ${input.value}!`;
        message.style.color = 'black';
        input.value = '';
    } else {
        message.textContent = 'Name must be at least 3 characters';
        message.style.color = 'red';
    }
});
