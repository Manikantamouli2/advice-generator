const btn = document.getElementById('getTaskBtn');
const challengeText = document.getElementById('challengeText');

btn.addEventListener('click', () => {
    challengeText.textContent = 'Loading...';

    fetch('https://api.adviceslip.com/advice')
        .then(res => res.json())
        .then(data => {
            challengeText.textContent = data.slip.advice;
        })
        .catch(err => {
            challengeText.textContent = 'Failed to fetch a task. Please try again.';
            console.error(err);
        });
});

