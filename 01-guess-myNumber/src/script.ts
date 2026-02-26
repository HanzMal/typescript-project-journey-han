// Membuat aturan dan angka tebakan
let secretNumber: number = Math.trunc(Math.random() * 20) + 1;
let score: number = 0;
let highscore: number = 0;
let chance: number = 5;

let message = document.querySelector('.message') as HTMLParagraphElement;
const btnCheck = document.querySelector('.check') as HTMLButtonElement

// buat kotak tebakan
const numberKotak = document.querySelector('.number') as HTMLDivElement

// buat background
const bodyBackground = document.querySelector('.body') as HTMLBodyElement

const displayMessage = function (pesan: string) {
    message.textContent = pesan  
}

displayMessage("Selamat Datang")

console.log(chance)

// Fungsi buat mengecek setelah input
btnCheck.addEventListener('click', function () {
    const guessInput = document.querySelector('.guess') as HTMLInputElement
    const guessInputValue: number = Number(guessInput.value)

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
            if (chance <= 3) {
                bodyBackground.style.backgroundColor = '#F1c40F'
                bodyBackground.style.color = '#FFFF'
            } else if (chance === 1) {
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



