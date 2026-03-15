// vote.js

// Sauvegarde des votes et limitation à un vote par personne

document.addEventListener('DOMContentLoaded', function() {
    // Récupérer les votes depuis localStorage
    let vote1 = parseInt(localStorage.getItem('vote1')) || 0;
    let vote2 = parseInt(localStorage.getItem('vote2')) || 0;
    let hasVoted = localStorage.getItem('hasVoted') === 'true';

    document.getElementById('result1').textContent = vote1 + ' votes';
    document.getElementById('result2').textContent = vote2 + ' votes';

    const btn1 = document.getElementById('btn1');
    const btn2 = document.getElementById('btn2');

    if (hasVoted) {
        btn1.disabled = true;
        btn2.disabled = true;
    }

    btn1.addEventListener('click', function() {
        if (!hasVoted) {
            vote1++;
            localStorage.setItem('vote1', vote1);
            localStorage.setItem('hasVoted', 'true');
            document.getElementById('result1').textContent = vote1 + ' votes';
            btn1.disabled = true;
            btn2.disabled = true;
            showVoteMessage('Merci pour votre vote !');
        }
    });

    btn2.addEventListener('click', function() {
        if (!hasVoted) {
            vote2++;
            localStorage.setItem('vote2', vote2);
            localStorage.setItem('hasVoted', 'true');
            document.getElementById('result2').textContent = vote2 + ' votes';
            btn1.disabled = true;
            btn2.disabled = true;
            showVoteMessage('Merci pour votre vote !');
        }
    });

    function showVoteMessage(msg) {
        const message = document.createElement('div');
        message.textContent = msg;
        message.style.marginTop = '20px';
        message.style.color = '#b30059';
        message.style.fontWeight = 'bold';
        message.style.fontSize = '1.2rem';
        document.querySelector('.container').appendChild(message);
    }
});
