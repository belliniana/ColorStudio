const boxes =
    document.querySelectorAll(
        ".color-box"
    );

const button =
    document.getElementById(
        "generateBtn"
    );

function gerarCor() {

    const letras =
        "0123456789ABCDEF";

    let cor = "#";

    for (let i = 0; i < 6; i++) {

        cor += letras[
            Math.floor(
                Math.random() * 16
            )
        ];

    }

    return cor;

}

function gerarPaleta() {

    boxes.forEach(box => {

        const cor =
            gerarCor();

        box.style.background =
            cor;

        box.querySelector(
            "span"
        ).textContent = cor;

    });

}

button.addEventListener(
    "click",
    gerarPaleta
);

boxes.forEach(box => {

    box.addEventListener(
        "click",
        () => {

            const cor =
                box.querySelector(
                    "span"
                ).textContent;

            navigator.clipboard
                .writeText(cor);

            alert(
                `${cor} copiada!`
            );

        });

});

gerarPaleta();