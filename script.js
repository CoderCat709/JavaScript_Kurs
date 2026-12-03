function opptater() {
    const antall = document.getElementById("antallKurv");
    if (antall) {
        antall.textContent = handlekurv.length;
    }
}

function leggtil_kruv(produktId) {
    if (produkter.some((produkt) => produkt.id === produktId)) {
        handlekurv.push(produktId);
        save_kurv();
        opptater();
    }
}

function fjern_kruv(indeks) {
    handlekurv.splice(indeks, 1);
    save_kurv();
    vis_kurv();
    opptater();
}

function vis_kurv() {
    const container = document.getElementById("handlekurvListe");
    if (!container) {
        return;
    }

    if (handlekurv.length === 0) {
        container.innerHTML = "<p>Handlekurven er tom.</p>";
        return;
    }

    container.innerHTML = handlekurv.map((produktId, indeks) => {
        const produkt = produkter.find((vare) => vare.id === produktId);
        if (!produkt) {
            return "";
        }

        return `
            <article class="vare">
                <img class="bilde" src="${produkt.bilde}" alt="${produkt.navn}">
                <h2>${produkt.navn}</h2>
                <p>${produkt.minstepris} - ${produkt.hoyestepris} kr</p>
                <button class="fjernKnapp" data-indeks="${indeks}">Fjern produkt</button>
            </article>
        `;
    }).join("");

    container.querySelectorAll(".fjernKnapp").forEach((knapp) => {
        knapp.addEventListener("click", () => {
            fjern_kruv(Number(knapp.dataset.indeks));
        });
    });
}

document.querySelectorAll("[data-legg-i-handlekurv]").forEach((knapp) => {
    knapp.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        leggtil_kruv(knapp.dataset.leggIHandlekurv);
        knapp.textContent = "Lagt i handlekurven";
    });
});

const filterKnapper = document.querySelectorAll(".filterKnapp");

const filterValg = document.getElementById("filterValg");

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

filterKnapper.forEach(knapp => {
    knapp.addEventListener("click", () => bruk_filter(knapp.dataset.kategori));
});

if (filterValg) {
    filterValg.addEventListener("change", () => bruk_filter(filterValg.value));
}
opptater();
vis_kurv();
