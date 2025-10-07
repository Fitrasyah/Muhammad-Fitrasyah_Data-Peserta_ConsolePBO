class Peserta {
  constructor(nama, umur, nilai) {
    this.nama = nama, 
    this.umur = umur, 
    this.nilai = nilai;
    }
      grade () {
    if(this.nilai >= 90 && this.nilai <= 100) {
        console.log('Grade    : A');
    } else if(this.nilai >= 80 && this.nilai <= 89) {
        console.log('Grade    : B');
    } else if(this.nilai >= 70 && this.nilai <= 79) {
        console.log('Grade    : C');
    } else if(this.nilai >= 60 && this.nilai <= 69) {
        console.log('Grade    : D');
    } if(this.nilai >= 0 && this.nilai <60) {
        console.log('Grade    : TIDAK LULUS')
    }
  }
    get nilai1(){
        return this._nilai1;
    }
    set nilai1(x){
        if ( x >= 0 && x <= 100) { 
            this._nilai1 = x;
            console.log(`Nilai diubah menjadi ${this._nilai1}`)
        }
        else {
            console.log ("Nilai Tidak Valid");
        }
    }
}

class Program extends Peserta {
    constructor(nama, umur, nilai, namaprogram){
    super(nama, umur, nilai);
    this.namaprogram = namaprogram;
    }
    // Method
    programView () {
        console.log(`Nama       : ${this.nama} Umur       : ${this.umur} Jurusan       : ${this.namaprogram} Nilai  : ${this.nilai}`)
    }    
}

class Design extends Peserta {
    constructor(nama,umur, nilai, appdesign){
    super(nama, umur, nilai);
    this.appdesign = appdesign;
    }
    // Method
    DesignView(){
        console.log(`Nama       : ${this.nama} Umur       : ${this.umur} User       : ${this.appdesign} Nilai  : ${this.nilai}`)
    }
}



// INSTANTIATE
let peserta1 = new Peserta ("Muhammad Fitrasyah", 24, 40);
console.log(`Nama       : ${peserta1.nama} Umur       : ${peserta1.umur}  Nilai  : ${peserta1.nilai} ${peserta1.grade()}`);
console.log();
console.log("Nama     :", peserta1.nama);
console.log("Umur     :", peserta1.umur);
console.log("Nilai    :", peserta1.nilai);
peserta1.grade();
console.log();

let program1 = new Program ("Muhammad Fitrasyah", 24, 40, "Pengembangan Web dengan Node JS dan React")
console.log("Nama       :", program1.nama);
console.log("Umur       :", program1.umur);
console.log("Jurusan    :", program1.namaprogram);
console.log("Nilai      :", program1.nilai);
program1.grade();
console.log();
let design1 = new Design("Muhammad Fitrasyah", 24, 40, "Canva")
console.log("Nama    :", design1.nama);
console.log("Umur    :", design1.umur);
console.log("User    :", design1.appdesign);
console.log("Nilai   :", design1.nilai);
design1.grade();
console.log();
console.log();
console.log("Perubahan Data")
peserta1.nilai1=101