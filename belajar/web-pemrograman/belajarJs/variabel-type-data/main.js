// string
// let name ="musafa";
// let makananfovorit = 'mie';
// let hobi = `mancing`;

//number
// let succes = 2026;
// let berat = 1.2;

//bolean 
// true
// false

//nul
//data kosong (untuk memberikan sebuah variabel dengan nilai kosong
// let umur:null

//undefined
// variabel yang tidak memiliki data

//object\

// let biodata= {
//     nama:"musafa",
//     umur:'20',
//     hobi:'gada'
// }

//array
// let kegiatan = [
//     13,
//     'selasa',
//     true,
//     2.23
// ]

//aturan buat varIABEL
// ga bisa di awwali simbol dan angka :@ # $ % ^ & * _- +
//mengunakan istilah yang namanya camelcase (let namaLengkap)
// gabisa pake spasi untuk memisah 2 fariabel



//materi 27 Oct 2025

// variabel type primitif
const buah = "jambu";
let sayur = "kangkung";
let minumanumSehat = "kopi";
let harga = 3000;
let stokSusu = null;
let discount = false;

console.info("===== sebelum di ubah data variabel type primitif =====");
console.info(buah, sayur, minumanumSehat, harga, stokSusu, discount);
console.info ("==========")

console.info("===== sesudah di ubah data variabel type primitif =====");
sayur ="pare";
minumanumSehat = "teh";
harga = '4000';
stokSusu = 40;
discount = '20%'
console.info(buah, sayur, minumanumSehat, harga, stokSusu, discount);
console.info ("==========")

//variabel type non primitif

//type aray
const listSiswa = ["saya", "kamu", "dia", 20]
console.info(listSiswa)
console.info("rata-rata umur:", listSiswa[3])
console.info("ketua:", listSiswa[0])
console.info("sekertaris:", listSiswa[1])
console.info("Bendahara:", listSiswa[2])

//type object
const biodata = [
    {
    nama : "musafa",
    hobi : "lari",
    berat : 53.1
    },
    {
    nama : "mua",
    hobi : "mandi",
    berat : 53.1
    }
]

console.info("Saya itu:", biodata[1].nama)
console.info("Hoby saya itu:", biodata[1].hobi)
console.info("berat badan saya itu:", biodata[1].berat)


//latihan

let namaUsaha = "tokoku";
let jumlahPelanggan = 12;
let harga1 = 1.23
let yupp


console.info("toko saya diberi nama" , namaUsaha)
console.info("jumlah pelanggan harian saya rata-rata:" , jumlahPelanggan)
console.info("harga barang ditokoku mulai dari" , harga1)

const listBarang = ['kopi', 'gula', 'teh']
const detailBarang = 
    {
        nama : "kopi",
        harga : 2000
    };


console.info("tokoku menyediakan:", listBarang)
console.info("detail:", detailBarang)

//operator aritmatika
let angka1 = 5;
let angka2 = 10;

//penjumlahan
let penjumlahan = angka1 + angka2;
console.info("penjumlahan", angka1, "dan", angka2, 'adalah', penjumlahan)
console.info(`penjumlahan ${angka1} dan ${angka2} adalah ${penjumlahan}`)

//pengurangan
let pengurangan = angka2 - angka1;
console.info("pengurangan ", angka1, "dan ", angka2, 'adalah', pengurangan)
console.info(`pengurangan ${angka1} dan ${angka2} adalah ${pengurangan}`)

//perkalian
let perkalian = angka1 * angka2;

//pembagian
let pembagian = angka2 / angka1;

//eksponen/pangakat kuadrat
let eksponen= angka1 ** angka2;
console.info(eksponen)

//modulus
let modulus = angka1 % angka2;
console.info(`modulusnya: ${modulus}`)

//pengulangan tanggal 28
let aritmatika1 = 5;
let aritmatika2 = 8;
//penjumlahan
console.info(`penjumlahan angka ${aritmatika1} dan ${aritmatika2} adalah ${aritmatika1 + aritmatika2}`);


//meteri tsnggsl 29

let angkaPenugasan = 10

// contoh
angkaPenugasan -= 5;
console.info(`jangan lupa sholat ${angkaPenugasan} waktu`)

angkaPenugasan *= 3;
console.info(` ${angkaPenugasan}`)

//latihan soal materi tanggal 28
let angkaLatihan = 2;
let angkaLatihan2 = 3;

let perkalianAngkaLatihan = angkaLatihan*angkaLatihan2
console.info(`hasil perkalian dari ${angkaLatihan} dan ${angkaLatihan2} adalah ${perkalianAngkaLatihan}`)

let modulusLatihan = angkaLatihan2 % angkaLatihan;
console.info(`modulus dari ${angkaLatihan} dan ${angkaLatihan2} yaitu ${modulusLatihan}`)

let angkaOperator = 8;
angkaOperator -= 3;
console.info(`hasil penegasan pengurangan ${angkaOperator}`)
angkaOperator += 12;
console.info(`hasil penegasan penjumlahan ${angkaOperator}`)

angkaOperator %= 15;
console.info(`hasil penugasan modulus  ${angkaOperator}`)

angkaOperator **= 4;
console.info(`hasil penugasan kuadrat ${angkaOperator}`)



console.info(angkaOperator)



