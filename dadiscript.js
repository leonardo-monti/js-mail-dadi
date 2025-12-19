const dadoPlayer = Math.floor(Math.random() * 6) + 1;

const dadoCPU = Math.floor(Math.random() * 6) + 1;

console.log("Player", dadoPlayer)

console.log("CPU", dadoCPU)

if (dadoPlayer > dadoCPU) {
    console.log("Complimenti, hai vinto")
} else if (dadoPlayer < dadoCPU) {
    console.log("Hai perso, sarai più fortunato la prossima volta")
} else {
    console.log("Pareggio")
}