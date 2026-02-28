// Membuat aturan dan angka tebakan
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 0;
let highscore = 0;
let chance = 10;
let message = document.querySelector('.message');
const btnCheck = document.querySelector('.check');
// buat kotak tebakan
const numberKotak = document.querySelector('.number');
// buat background
const bodyBackground = document.querySelector('.body');
const displayMessage = function (pesan) {
    message.textContent = pesan;
};
const againButton = document.querySelector('.again');
displayMessage("Selamat Datang");
console.log(chance);
const guessInput = document.querySelector('.guess');
const kesempatanDisplay = document.querySelector('.kesempatan');
// Fungsi buat mengecek setelah input
btnCheck.addEventListener('click', function () {
    const guessInputValue = Number(guessInput.value);
    kesempatanDisplay.textContent = String(chance);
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
            if (chance <= 5) {
                bodyBackground.style.backgroundColor = '#F1c40F';
                bodyBackground.style.color = '#FFFF';
            }
            else if (chance <= 1) {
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
const scoreDisplay = document.querySelector('.score');
// fungsi untuk again kembali jalankan game
againButton.addEventListener('click', function () {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    chance = 10;
    // document.querySelector('.message').textContent = 'Start guessing...';
    displayMessage('Start guessing...');
    scoreDisplay.textContent = String(score);
    numberKotak.textContent = '?';
    guessInput.value = '';
    bodyBackground.style.backgroundColor = '#222';
    numberKotak.style.width = '15rem';
    kesempatanDisplay.textContent = String(chance);
});
export {};
//# sourceMappingURL=script.js.map