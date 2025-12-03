// let pessoa = ["Felipe","João","Sara", "Jairo"]

// pessoa.forEach((elemento) => {
//     console.log(`Olá ${elemento}, tudo bem?`)
// })

const container = document.getElementById("container"); // Selecionando o container do HTML

fetch("https://rickandmortyapi.com/api/character") // Consumo de API do Rick and Morty
  .then((res) => res.json()) // Transformando a resposta em JSON
  .then((data) => {
    // Manipulando os dados recebidos
    console.log(data.results); // Acessando o array results dentro do objeto data
    data.results.forEach((elemento) => {
      // Percorrendo o array results com forEach
      const card = document.createElement("div"); // Criando elemento html pelo JS dentro de um forEach
      card.className = "card";
      card.innerHTML = `
                <h2>${elemento.name}</h2>
                <img src="${elemento.image}" alt="${elemento.name}">
                <p>Espécie: ${elemento.species}</p>
            `;
      container.appendChild(card); // Adicionando o card criado dentro do container no HTML
    });
  })
  .catch();
