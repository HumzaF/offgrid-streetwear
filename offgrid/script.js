
// Product filtering
const filters = document.querySelectorAll('[data-filter]');
const products = document.querySelectorAll('[data-category]');

filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    products.forEach(product => {
        product.hidden = button.dataset.filter !== 'all' &&
            product.dataset.category !== button.dataset.filter;
    });
}));

// Shopping bag counter
let count = 0;

const bag = document.getElementById('bag');
const bagStatus = document.getElementById('bag-status');

document.querySelectorAll('.add').forEach(button => {
    button.addEventListener('click', () => {
        count++;
        bag.textContent = `Bag (${count})`;
        bagStatus.textContent = `${button.dataset.name} added to your demo bag.`;
    });
});

// Clear shopping bag
document.getElementById('clear-bag').addEventListener('click', () => {
    count = 0;
    bag.textContent = 'Bag (0)';
    bagStatus.textContent = 'Bag cleared.';
});

// Contact form validation
const form = document.getElementById('contact-form');

form.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const status = document.getElementById('form-status');

    if (!name.value.trim()) {
        status.textContent = 'Please enter your name.';
        name.focus();
    }
    else if (!email.value.trim() || !email.validity.valid) {
        status.textContent = 'Please enter a valid email address.';
        email.focus();
    }
    else if (message.value.trim().length < 10) {
        status.textContent = 'Please enter at least 10 characters.';
        message.focus();
    }
    else {
        status.textContent = 'Validation successful! This demo does not send messages.';
        form.reset();
    }
});

