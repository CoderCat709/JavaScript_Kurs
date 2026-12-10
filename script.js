function opptater() {
    const antall = document.getElementById("antallKurv");
    if (antall) {
        antall.textContent = handlekurv.length;
    }
}
// en funksjon for å legge til produkter i handlekurven
function leggtil_kruv(produktId) {
    if (produkter.some((produkt) => produkt.id === produktId)) {
        handlekurv.push(produktId);
        save_kurv();
        opptater();
    }
}
// en funksjon for å fjerne produkter fra handlekurven
function fjern_kruv(indeks) {
    handlekurv.splice(indeks, 1);
    save_kurv();
    vis_kurv();
    opptater();
}
// en funksjon for å vise innholdet i handlekurven
function vis_kurv() {
    const container = document.getElementById("handlekurvListe");
    if (!container) {
        return;
    }
// if-setning: hvis handlekurven er tom (lengde 0), vis tom-melding
    if (handlekurv.length === 0) {
        container.innerHTML = "<p>Handlekurven er tom.</p>";
        return;
    }
// container for handlekurvens indeks og produkt-ID-er
    container.innerHTML = handlekurv.map((produktId, indeks) => {
        const produkt = produkter.find((vare) => vare.id === produktId);
        if (!produkt) {
            return "";
        }
// kobling til produkter
        return `
            <article class="vare">
                <img class="bilde" src="${produkt.bilde}" alt="${produkt.navn}">
                <h2>${produkt.navn}</h2>
                <p>${produkt.minstepris} - ${produkt.hoyestepris} kr</p>
                <button class="fjernKnapp" data-indeks="${indeks}">Fjern produkt</button>
            </article>
        `;
    }).join("");
// boks for fjern-knappen
    container.querySelectorAll(".fjernKnapp").forEach((knapp) => {
        knapp.addEventListener("click", () => {
            fjern_kruv(Number(knapp.dataset.indeks));
        });
    });
}
// legg i handlekurv-data
document.querySelectorAll("[data-legg-i-handlekurv]").forEach((knapp) => {
    knapp.addEventListener("click", (event) => { 
        event.preventDefault();
        event.stopPropagation();
        leggtil_kruv(knapp.dataset.leggIHandlekurv);
        knapp.textContent = "Lagt i handlekurven";
    });
});
// base for dokumentets filterknapper
const filterKnapper = document.querySelectorAll(".filterKnapp");
// hent filtervalg / sorteringssystem
const filterValg = document.getElementById("filterValg");
// funksjon for å bruke filter og sortering på produktene
function bruk_filter(kategori) {
    if (kategori === "Alle") {
        visProdukter(produkter);
    }
    else if (kategori === "hoypris") {
        visProdukter([...produkter].sort((a, b) => b.hoyestepris - a.hoyestepris));
    }
    else if (kategori === "lavpris") {
        visProdukter([...produkter].sort((a, b) => a.minstepris - b.minstepris));
    }
    else {
        visProdukter(produkter.filter(produkt => produkt.kategori === kategori));
    }
    if (filterValg) filterValg.value = kategori;
    filterKnapper.forEach(k => k.setAttribute("aria-pressed", k.dataset.kategori === kategori));
}
// base for filterknappene
filterKnapper.forEach(knapp => {
    knapp.addEventListener("click", () => bruk_filter(knapp.dataset.kategori));
});
// verdi for å endre filtervalg
if (filterValg) {
    filterValg.addEventListener("change", () => bruk_filter(filterValg.value));
}
opptater(); 
vis_kurv();
