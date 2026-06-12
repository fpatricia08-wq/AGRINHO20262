function calcular(){

    let pontos = 0;

    pontos += Number(document.getElementById("solo").value);
    pontos += Number(document.getElementById("agua").value);

    const resultado = document.getElementById("resultado");

    if(pontos >= 40){
        resultado.innerHTML = "🌱 Sustentável! Pontuação: " + pontos;
    }
    else if(pontos >= 10){
        resultado.innerHTML = "🌿 Médio impacto! Pontuação: " + pontos;
    }
    else{
        resultado.innerHTML = "⚠️ Alto impacto ambiental! Pontuação: " + pontos;
    }
}
