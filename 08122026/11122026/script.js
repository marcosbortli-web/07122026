// localStorage.setItem("Nome", "Marcos");
// localStorage.setItem("idade", "41")

// let nome = localStorage.getItem("Nome");

// localStorage.removeItem("Nome");
// localStorage.clear();
// console.log("Nome");
// console.log(localStorage["Nome"]);
// console.log(localStorage.length);
// console.log(localStorage.key(0));


// localStorage.setItem("Tema", "Dark");

// function carregaTema() {
//     let tema = localStorage["Tema"];

//     if (tema == "Dark") {
//         let div = document.querySelector("#black");
//         div.classList.add("tema");
//         // document.body.style.backgroundColor = "#000";
//     }
// }

function alterarTema(){
    let tema = localStorage["Tema"];

    if (tema == "Dark") {
        let div = document.querySelector("#black");
        div.classList.add("tema", "white");
        localStorage.setItem("Tema", "white");
    }  else {
        let div = document.querySelector("#black");
        div.classList.add("claro")
        localStorage.setItem("Tema", "Dark");
    }
}

alterarTema();
