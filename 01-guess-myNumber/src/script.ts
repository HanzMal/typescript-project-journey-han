// Membuat aturan dan angka tebakan
let secretNumber: number = Math.trunc(Math.random() * 20) + 1;
let score: number = 0;
let highscore: number = 0;
let chance: number = 10;

let message = document.querySelector('.message') as HTMLParagraphElement;
const btnCheck = document.querySelector('.check') as HTMLButtonElement

// buat kotak tebakan
const numberKotak = document.querySelector('.number') as HTMLDivElement

// buat background
const bodyBackground = document.querySelector('.body') as HTMLBodyElement

const displayMessage = function (pesan: string) {
    message.textContent = pesan  
}

const againButton = document.querySelector('.again') as HTMLButtonElement

displayMessage("Selamat Datang")

console.log(chance)

const guessInput = document.querySelector('.guess') as HTMLInputElement

const kesempatanDisplay = document.querySelector('.kesempatan') as HTMLSpanElement

// Fungsi buat mengecek setelah input
btnCheck.addEventListener('click', function () {
    const guessInputValue: number = Number(guessInput.value)
    kesempatanDisplay.textContent = String(chance)

    if (!guessInputValue) {
        displayMessage("Tolong masukkan angka saja")
    }

    if (chance >= 1) {
        if (guessInputValue === secretNumber) {
            displayMessage("Selamat Tebakan Anda Benar")
            numberKotak.textContent = String(secretNumber)
            bodyBackground.style.backgroundColor = '#60b347'
            numberKotak.style.width = "30rem"
            score += 10
        } else if(guessInputValue !== secretNumber) {
            chance--
            displayMessage(guessInputValue > secretNumber ? "Terlalu Tinggi" : "Terlalu Rendah")
            score--
            if (chance <= 5) {
                bodyBackground.style.backgroundColor = '#F1c40F'
                bodyBackground.style.color = '#FFFF'
            } else if (chance <= 1) {
                bodyBackground.style.backgroundColor = '#d60000ff'
                bodyBackground.style.color = '#FFFF'
            }           
        }
    } else {
                displayMessage("Anda Kalah, Silahkan Coba lagi")

    }
            // if (chance === 0) {
            // }

})


const scoreDisplay = document.querySelector('.score') as HTMLSpanElement

// fungsi untuk again kembali jalankan game
againButton.addEventListener('click', function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  chance = 10

  // document.querySelector('.message').textContent = 'Start guessing...';
  displayMessage('Start guessing...');
  scoreDisplay.textContent = String(score);
  numberKotak.textContent = '?';
  guessInput.value = '';

  bodyBackground.style.backgroundColor = '#222';
  numberKotak.style.width = '15rem';
  kesempatanDisplay.textContent = String(chance)
})



