const mailInvitati = [
    "Tiziano@mail.com",
    "Stefano@mail.com",
    "Artur@mail.com",
    "Leo@mail.com",
];

const userMail = prompt("Inserisci qui la tua Mail")

let inLista = false;

for (let i = 0; i < mailInvitati.length; i++) {
    if (userMail === mailInvitati[i]) {
        inLista = true;
    }
}