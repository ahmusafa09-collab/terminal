const namaHewan = "gula";
if(namaHewan === "singa"){
    console.log(`hewan ini adalah hewan pemakan daging`)
} else {
    console.log(`hewan ini bukan pemakan daging`)
};

// function konditional
function cekAngkaGenap (angka){
    if(angka % 2 === 0) {
        return `${angka} adalah bilangan genap`
    } else {
        return  `${angka} adalah bilangan ganjil`
    }
}

const angkaGenap = cekAngkaGenap(10);
console.log(angkaGenap)


// praktek switch, case, break and default
const angkaKecil = 2;

switch (angkaKecil){
    case 1 :
        console.log(`ini adalah angka satu`);
    case 2 :
        console.log(`ini adalah angka dua`);
        break;
    case 3 :
        console.log(`ini adalah angka tiga`);
        
    default :
        console.log(`${angkaKecil} ini adalah angka lebih dari 3`)   
}

const angkaGanjil = 3 ;
switch(true){
    case angkaGanjil % 2 === 0 :
        console.log(`ini adalah bilangan genap`);
        break;
    case angkaGanjil % 2 === 1 :
        console.log(`${angkaGanjil} ini adalah bilangan ganjil`);
        break;
    default :
    console.log(`${angkaGanjil} ini bukan angka`)
}

// 13 NOV

//const promtTebakMakanan = prompt(`silahkan pilih menu makanan ini : Nasi, Somay, Bubur, Dimsum`).toLocaleLowerCase()

// if(promtTebakMakanan === "nasi"){
//     alert('kamu memilih nasi?')
// }else if(promtTebakMakanan === "bubur"){
//     alert('kamu suka bubur?')
// }else if(promtTebakMakanan === "somay"){
//     alert('kamu suka somay??')
// }else if(promtTebakMakanan === "dimsum"){
//     alert('kamu suka dimsum?')
// }else{
//     alert(`${promtTebakMakanan} bukan menu kami`)
// }                                                                                                           


// const promptpilihan = prompt(`kamu tersesat dalam hutan arah mana yang akan kamu ambil : Kiri, Kanan atau maju`).toLocaleLowerCase()

// if(promptpilihan === "kiri"){
//     alert('semoga harimu menyenangkan')
// }else if(promptpilihan === "Kanan"){
//     alert(`Semoga harimu menyenangkan juga`)
// }else if(promptpilihan === "maju"){
//     alert(`Lagi-lagi semoga harimu menyenangkan juga`)
// }

// else{
//     alert(`${promptpilihan} terkadang `)
// }

//switch

const tebakWarna = prompt(`silahkan pilih warna berikut : \n 1.biru \n 2. hijau \n 3. hitam \n 4. pink`).toLocaleLowerCase()

switch(tebakWarna){
    case "biru" :
        alert(`warna biru sebuah ketenangan`)
        break;
    case "hijau" :
        alert(`warna hijau tentang keindahan`)
        break;
    case "hitam" :
        alert(`kegelapan`)
        break
    case "pink" :
        alert(`begitulah`)
        break
    default :
        alert(`${tebakWarna} hanya 4 pilihanmu `)
}