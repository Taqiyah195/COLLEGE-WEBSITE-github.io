// Smooth Scroll Effect
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// Animated Counters
const counters = document.querySelectorAll('.card h3');

const startCounter = () => {
    counters.forEach(counter => {

        const text = counter.innerText;
        const target = parseInt(text.replace(/\D/g,''));

        let count = 0;

        const update = () => {

            const increment = target / 100;

            if(count < target){
                count += increment;
                counter.innerText = Math.ceil(count);

                setTimeout(update,20);
            }
            else{
                counter.innerText = text;
            }
        };

        update();
    });
};


// Counter Observer
const statsSection = document.querySelector('.stats');

const observer = new IntersectionObserver(entries => {

    if(entries[0].isIntersecting){
        startCounter();
        observer.disconnect();
    }

},{
    threshold:0.5
});

observer.observe(statsSection);


// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    '.course, .facility, .card, table, form'
);

window.addEventListener('scroll', () => {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){
            element.classList.add('show');
        }

    });

});
// Contact Form Validation
const form = document.querySelector('form');

form.addEventListener('submit', function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll('input');

    let valid = true;

    inputs.forEach(input => {

        if(input.value.trim() === ''){
            valid = false;
        }

    });

    if(valid){
        alert('🎉 Thank you! Your message has been submitted successfully.');
        form.reset();
    }
    else{
        alert('⚠ Please fill all required fields.');
    }

});
// Welcome Message
window.addEventListener('load', () => {

    setTimeout(() => {

        alert(
            '🎓 Welcome to Fathima College Website!'
        );

    },1000);

});
