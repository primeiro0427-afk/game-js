const lulis = document.querySelector('.lulis');
const tubo = document.querySelector('.tubo');
const nuvens = document.querySelectorAll('.nuvens-one, .nuvens-two');

const pulo = () => {
    lulis.classList.add('pulo');

    setTimeout(() => {
        lulis.classList.remove('pulo')
    }, 600)
}

const loop = setInterval(() => {

    const tuboPosicao = tubo.offsetLeft;
    const lulisPosicao = +window.getComputedStyle(lulis).bottom.replace('px', '');

    if (tuboPosicao <= 110 && tuboPosicao > 0 && lulisPosicao < 95) {
        tubo.style.animation = 'none';
        tubo.style.left = `${tuboPosicao}px`;

        lulis.style.animation = 'none';
        lulis.style.bottom = `${lulisPosicao}px`;

        lulis.src = './img/game_over_deitado.png';

        nuvens.forEach(nuvem => nuvem.style.animationPlayState = 'paused');

        clearInterval(loop); 
    }
})

document.addEventListener('keydown', pulo);