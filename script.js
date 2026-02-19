const form = document.getElementById('waitlist-form');
const container = document.querySelector('.container');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Visual feedback "Loud" style
    container.style.transform = "rotate(0deg) scale(1.1)";
    setTimeout(() => {
        container.style.transform = "rotate(-2deg) scale(1)";
    }, 200);

    const email = document.getElementById('email').value;
    const message = document.getElementById('message');

    message.innerHTML = `HELL YES. WE'VE GOT YOU, ${email.split('@')[0].toUpperCase()}!`;
    message.style.marginTop = "20px";
    message.style.fontWeight = "bold";
    message.style.color = "#FF8C00";
    
    this.reset();
});
