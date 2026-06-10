//game batu kertas

const Pilihan = ["gunting", "kertas", "batu"];
let scorPemain = 0;
let scorKomputer = 0;

while(true){
    let inputUser = prompt(`===== Ronde ===== \n \n silahkan masukan : gunting, batu, kertas`)

    if(inputUser === null){
        if(confirm(`apakah anda ingin berhenti bermain??`)){
            alert(`Terimakaih sudah baarmain, see you next time`)
            break
        }else {
            continue;
        }
    }

    inputUser = inputUser.toLowerCase().trim();

    if(!Pilihan.includes(inputUser)){
        alert(`kamu hanya boleh memasukan batu, gunting dan kertas. Tidak boleh memasukan ${inputUser} `);
        continue
    }

    const inputKomputer = Pilihan[Math.floor(Math.random() *3)];

    let hasil = '';
    let detailPertandingan = `kamu memilih : ${inputUser} \nkomputer memilih : ${inputKomputer} \n \n info hasil : `

    if(inputUser === inputKomputer){
        hasil += 'jawaban kamu dan komputer sama'
        detailPertandingan += hasil 
    } else if (
        (inputUser === "gunting" && inputKomputer === "kertas")||
        (inputUser === "batu" && inputKomputer === "gunting")||
        (inputUser === "kertas" && inputKomputer === "batu")
    ){
        hasil += 'kamu menang dan computer kalah'
        detailPertandingan += hasil
    } else {
        hasil += 'kamu kalah dan computer menang'
        detailPertandingan += hasil
    }

    alert(detailPertandingan)

    if(confirm(`apakah kamu ingin lanjut??`)){
        continue
    } else {
        break;
    }
}