const prompt = require("prompt-sync")({sigint : true})

let angka = Number(prompt('Masukkan angka bilangan bulat kak : '))

if(angka % 7 === 0){
    console.log('Mantep kak karena angka '+angka+' adalah kelipatan 7, kak beruntung')
}else{
    console.log('Aduh kak belum beruntung')
}