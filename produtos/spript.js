const slides = [
    {
        imagem: "/img/cupRoxo.jpg",
        sabor: "Mirtilo",
        texto: "Um cupcake leve e elegante, feito com massa amanteigada e recheado com geleia artesanal de mirtilo. A cobertura é de cream cheese suave e aerado, com mirtilos frescos decorando o topo. Uma explosão sutil de doçura e acidez que encanta o paladar. Ideal para quem gosta de sabores mais sofisticados e frutados. ",
        descricaoIgredientes: "Farinha de trigo, açúcar, ovos, manteiga, leite, mirtilos frescos, geleia de mirtilo, cream cheese e fermento químico. "
    },
    {

        imagem: "/img/8132f71532c746044eee9d3579603ad4.jpg",
        sabor: "Baunilha",
        texto: "Delicado, macio e com um aroma irresistível, o nosso Cupcake de Baunilha é feito com ingredientes selecionados para proporcionar uma experiência única a cada mordida.",
        descricaoIgredientes: ["Farinha de trigo especial", "Ovos frescos", "Açúcar refinado", "Manteiga de qualidade premium", "Leite integral", "Essência natural de baunilha", "Fermento em pó"]

    },

    {
        imagem: "/img/chocolate-dos-deuses.jpg",
        sabor: "Chocolate dos Deuses",
        texto: "Um cupcake clássico que nunca sai de moda. Feito com uma massa super fofinha de chocolate meio amargo, ele é finalizado com uma generosa cobertura de ganache cremosa, feita com chocolate nobre. Ideal para os chocólatras de plantão, esse sabor é puro conforto em forma de cupcake.",
        descricaoIgredientes: "Farinha de trigo, cacau em pó, açúcar, ovos, manteiga, fermento, chocolate meio amargo e creme de leite."
    },
    {
        imagem: "/img/morango-encantado.jpg",
        sabor: "Morango Encantado",
        texto: "Delicado e refrescante, esse cupcake conquista pelo sabor natural de morango. A massa é leve e feita com polpa da fruta, e a cobertura é um chantilly suave com pedaços de morango fresco. Um toque de doçura e romance para o seu dia.",
        descricaoIgredientes: "Farinha de trigo, açúcar, morango natural, ovos, leite, manteiga, fermento, chantilly."
    },
    {
        imagem: "/img/limao-da-vovo.jpg",
        sabor: "Limão da Vovó",
        texto: "Inspirado nas receitas caseiras de família, esse cupcake tem um sabor cítrico marcante e equilibrado. A massa é suave com raspas de limão, e a cobertura é um buttercream leve com gostinho de limonada. Refrescante, nostálgico e perfeito para acompanhar um café.",
        descricaoIgredientes: "Farinha de trigo, açúcar, ovos, limão tahiti (suco e raspas), leite, manteiga, fermento, açúcar de confeiteiro."
    },
    {
        imagem: "/img/coco-dos-sonhos.jpg",
        sabor: "Coco dos Sonhos",
        texto: "Esse cupcake é um verdadeiro abraço tropical. Massa úmida com coco ralado, recheado com um creme doce e delicado, e finalizado com merengue italiano levemente tostado no maçarico. Uma explosão de sabor que vai te levar direto para uma praia dos sonhos.",
        descricaoIgredientes: "Farinha de trigo, coco ralado, ovos, leite condensado, leite, manteiga, fermento, claras de ovo."
    }
]

let indice = 0;

function atualizarSlides() {
    document.getElementById("imagem").src = slides[indice].imagem;
    document.getElementById("sabor").textContent = slides[indice].sabor;
    document.getElementById("texto").textContent = slides[indice].texto;
    document.getElementById("descricaoIngredientes").textContent = slides[indice].descricaoIgredientes;
}

function proxima() {
    indice = (indice + 1) % slides.length;
    atualizarSlides();
}

function voltar() {
    indice = (indice - 1) % slides.length;
    atualizarSlides();
}