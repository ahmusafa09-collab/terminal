//materi 17 25
//lopping for
for(let i = 1; i<=5; i++) {
    console.log(`angaka nya adalah ${i}`)
}

 const angka = [1,2,3,4,5,6,7,8,9,10];
let hasilGenap = 99;

 for(let i = 0 ; i <= angka.length; i++) {
    if(angka[i] % 2 === 0){
        console.log(`angkagenapnya adalah ${angka[i]}`)
        hasilGenap +=angka[i]
    }else if(angka[i] % 2 === 1){
        console.log(`angka ganjilnya adalah : ${angka[i]}`)
    }
 }

 console.log(`penjumlahan bilangan genap : ${hasilGenap}`)

//  const ganjil = [1,2,3,4,5,6,7,8,9]


//  for(let i = 0; i <= ganjil.length; i++){
//     if(ganjil[i] % 2 === 1){
//         console.log(`angka ganjilnya adalah : ${ganjil[i]}`)
//     }
//  }

//lopping yang didalamnya lebih dari satu konditional
const namaHewan =["ayam", "bebek", "sapi", "kerbau"]

for(let i = 0; i <= namaHewan.length; i++){
    if(namaHewan[i] === "ayam"){
        console.log(`${namaHewan[i]} adalah hewan yang bisa disandingkan dengan nasi`)
    }
}

for(let i = 0; i <= namaHewan.length; i++){
    if(namaHewan[i] === "bebek"){
        console.log(`${namaHewan[i]} adalah makanan`)
    }else if(namaHewan[i] === "kerbau"){
        console.log(`${namaHewan[i]} bukan makanan`)
    }
}

const minuman = {
    namaMinuman : "teh prana",
    harga : 3000,
    namaPemilik : "mbah ku"
}


for( let key in minuman){
    console.log(`${key} : ${minuman[key]}`)
}

const namaHari = {
    senin : "merah biru",
    rabu : "batik"
}

for(let key in namaHari){
    console.log(`${key} : ${namaHari[key]}`)
}

for(let i = 7; i >= 1; i--) {
    console.log(`perulangan(-) ke${i}`)
}

const namaBuah= ["apel", "jeruk", "pisang"]
for(let i= 0; i < namaBuah.length; i++){
    console.log(`nama buah pertamana ${namaBuah} adalah ${namaBuah[1]}`)
}

//berhitung

for(let i= 10; i <= 15; i++){
    console.log(i)
}

for(let i= 15; i >= 10; i--){
    console.log(i)
}

for(let i = 1; i <= 5; i++){
    console.log(`level kepedasan ${i}`);

    if (i >= 3){
    console.log(`level 3 keatas pedes`)
    }
}
    

//for dengan operasi ganjil genap

const angk = [1,2,3,4,5,6,7,8,9,10];
let Genap = 0

for(let i = 0; i < angk.length; i++){
    if (angk[i] % 2 === 0){
        console.log(`angka genap ${angk[i]}`);
        Genap += angk[i];
    }
}

// console.log(`angka genap ${Genap}`)