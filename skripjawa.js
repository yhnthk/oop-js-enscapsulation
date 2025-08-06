// // class animal {
// //     speak() {
// //         console.log("hewan bersuara");
// //     }
// // }

// // class cat extends animal {
// //     speak() {
// //         console.log("moe moe");
// //     }
// // }

// // const c = new cat();
// // c.speak();

// // class BankAccount {
// //     constructor() {
// //         this._balance = 0;
// //     }
// //     deposit(amount) {
// //         this._balance += amount;
// //     }
// //     showBalance() {
// //         console.log(`saldo saat ini: ${this._balance}`);
// //     }
// // }

// // const akun = new BankAccount();
// // akun.deposit(19000);
// // akun.showBalance();

// // akun._balance = 9019;
// // akun.showBalance();

// class SecureAccount {
//     #balance = 0;

//     deposit(amount) {
//         this.#balance += amount;
//     }
//     showBalance() {
//         console.log(`saldo aman: ${this.#balance}`);
//     }
// }

// const akun = new SecureAccount();
// akun.deposit(100);
// akun.#balance = 200;
// akun.showBalance();

//latihan soal 1
// class Message {
//     send() {
//         console.log("mengirim pesan umum");
//     }
// }

// class Email extends Message {
//     send() {
//         console.log("mengirim email ke pengguna");
//     }
// }

// class SMS extends Message {
//     send() {
//         console.log("mengirim sms ke nomor penerima");
//     }
// }

// const pesanUmum = new Message();
// const pesanEmail = new Email();
// const pesanSMS = new SMS();

// pesanUmum.send();
// pesanEmail.send();
// pesanSMS.send();

//latihan soal 2
class User {
    #password;
    constructor(password) {
        this.#password = password;
    }

    checkPassword(input) {
        if (input === this.#password) {
            console.log("benar");
        } else {
            console.log("salah");
        }
    }
}

// Contoh penggunaan:
const user1 = new User("mambo mambo");
user1.checkPassword("mambo mambo");
user1.checkPassword("idkbro");