// Scroll to projects section on "View My Work" button click
document.querySelector('.btn-secondary').addEventListener('click', () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
});
