document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('form-calculadora').addEventListener('submit', function(evento) {
        evento.preventDefault();
        let peso = document.getElementById('peso').value;
        peso = parseInt(peso);

        let valorMl = 35 * peso;
        let valorL = valorMl / 1000;

        document.getElementById('resultado-valor').innerHTML = `${valorL.toFixed(1)} litros`;
        document.querySelector('.resultado').style.display = 'block';
    })
})