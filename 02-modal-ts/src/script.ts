const modal = document.querySelector('.modal') as HTMLDivElement
const overlay = document.querySelector('.overlay') as HTMLDivElement
const btnCloseModal = document.querySelectorAll('.close-modal');
const btnsOpenModal = document.querySelectorAll('.show-modal');

// Open Modal
btnsOpenModal.forEach(btn => {
    btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal') 
        
        if (modalId) {
            const displayModal = document.getElementById(modalId)
            if (displayModal) {
                displayModal.style.display = 'block'
                displayModal.classList.remove('hidden');
                overlay.classList.remove('hidden');
            }           
        } else {
            console.error("Atribut data-modal tidak ditemukan pada tombol ini!");
        }

    })
})

// Close Modal
btnCloseModal.forEach(btn => {
    btn.addEventListener('click', () => {
        const parentModal = btn.closest('.modal') as HTMLElement;

        if (parentModal) {
            parentModal.style.display = 'none'
            parentModal.classList.add('hidden');
            overlay.classList.add('hidden');
        } else {
            console.error("Tombol close ini tidak berada di dalam modal!");
        }

    })
})