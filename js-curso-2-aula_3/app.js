
let pontuacao = 0;
let resposta = prompt('hoje é que dia?')
if (resposta == "quinta") {
    pontuacao += 30;
    alert(`voce ganhou ${pontuacao}`)
}
console.log(`sua pontuação ${pontuacao}`)
let resposta1 = prompt('3+2')
if (resposta1 == "5") {
    pontuacao += 30;
    alert(`voce ganhou ${pontuacao}`)
}
console.log(`sua pontuação ${pontuacao}`)
let resposta2 = prompt('1+1')
if (resposta2 == "2") {
    pontuacao += 30;
    alert(`voce ganhou ${pontuacao}`)
}
console.log(`sua pontuação ${pontuacao}`)
let resposta3 = prompt('2+1')
if (resposta3 == "3") {
    pontuacao += 30;
    alert(`voce ganhou ${pontuacao}`)
}
console.log(`sua pontuação ${pontuacao}`)
if (pontuacao >= 100) {
    alert('ebaa voce venceu!');
} else {
    alert('horrivel tenta de novo');
}
