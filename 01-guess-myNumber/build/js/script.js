// Membuat aturan dan angka tebakan
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 0;
let highscore = 0;
let chance = 5;
let message = document.querySelector('.message');
const btnCheck = document.querySelector('.check');
// buat kotak tebakan
const numberKotak = document.querySelector('.number');
// buat background
const bodyBackground = document.querySelector('.body');
const displayMessage = function (pesan) {
    message.textContent = pesan;
};
displayMessage("Selamat Datang");
console.log(chance);
// Fungsi buat mengecek setelah input
btnCheck.addEventListener('click', function () {
    const guessInput = document.querySelector('.guess');
    const guessInputValue = Number(guessInput.value);
    if (!guessInputValue) {
        displayMessage("Tolong masukkan angka saja");
    }
    if (chance >= 1) {
        if (guessInputValue === secretNumber) {
            displayMessage("Selamat Tebakan Anda Benar");
            numberKotak.textContent = String(secretNumber);
            bodyBackground.style.backgroundColor = '#60b347';
            numberKotak.style.width = "30rem";
            score += 10;
        }
        else if (guessInputValue !== secretNumber) {
            chance--;
            displayMessage(guessInputValue > secretNumber ? "Terlalu Tinggi" : "Terlalu Rendah");
            score--;
            if (chance <= 3) {
                bodyBackground.style.backgroundColor = '#F1c40F';
                bodyBackground.style.color = '#FFFF';
            }
            else if (chance === 1) {
                bodyBackground.style.backgroundColor = '#d60000ff';
                bodyBackground.style.color = '#FFFF';
            }
        }
    }
    else {
        displayMessage("Anda Kalah, Silahkan Coba lagi");
    }
    // if (chance === 0) {
    // }
});
export {};
//# sourceMappingURL=script.js.map