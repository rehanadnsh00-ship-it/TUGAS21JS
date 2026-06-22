const prompt = require("prompt-sync")({sigint : true})

let RPL1 = Number(prompt('Masukkan jumlah siswa X RPL 1 : '))
let RPL2 = Number(prompt('Masukkan jumlah siswa X RPL 2 : '))
let RPL3 = Number(prompt('Masukkan jumlah siswa X RPL 3 : '))
let PS1 = Number(prompt('Masukkan jumlah siswa X PS 1 : '))

let total = RPL1 + RPL2 + RPL3 + PS1

console.log(`
X RPL1 : ${RPL1} siswa
X RPL2 : ${RPL2} siswa
X RPL3 : ${RPL3} siswa
X PS1 : ${PS1} siswa
Total semuanya adalah : ${total} siswa`)