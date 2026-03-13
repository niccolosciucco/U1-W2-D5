/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
    Dato il seguente array, scrivi del codice per stampare ogni elemento dell'array in console.
*/
console.log("Esercizio 1");

const pets = ["dog", "cat", "hamster", "redfish"];

// Funzione che scrive in console ogni elemento dell'array con il suo relativo indice
const stampaElemento = function (array) {
  for (let i = 0; i < array.length; i++) {
    console.log("Elemento con indice " + i + ": " + array[i]);
  }
};

stampaElemento(pets);
console.log(" ");

/* ESERCIZIO 2
    Scrivi del codice per ordinare alfabeticamente gli elementi dell'array "pets".
*/
console.log("Esercizio 2");

// Funzione che ordina alfabeticamente gli elementi di un array
const ordinaArray = function (array) {
  array.sort();
};

ordinaArray(pets);
console.log("Array ordinato: ", pets);
console.log(" ");

/* ESERCIZIO 3
    Scrivi del codice per stampare nuovamente in console gli elementi dell'array "pets", questa volta in ordine invertito.
*/
console.log("Esercizio 3");

// Funzione che inverte gli elementi di un array
const inverteArray = function (array) {
  array.reverse();
};

inverteArray(pets);
console.log("Array invertito: ", pets);
console.log(" ");

/* ESERCIZIO 4
    Scrivi del codice per spostare il primo elemento dall'array "pets" in ultima posizione.
*/
console.log("Esercizio 4");

const firstElement = pets[0];
console.log("Il primo elemento dell'array è: ", firstElement);

// Rimuovo il primo elemento dell'array
pets.shift();
console.log("Array senza il primo elemento: ", pets);

// Riaggiungo l'elemento rimosso alla fine dell'array
pets.push(firstElement);
console.log("Array con " + firstElement + " spostato alla fine: ", pets);
console.log("");

/* ESERCIZIO 5
    Dato il seguente array di oggetti, scrivi del codice per aggiungere ad ognuno di essi una proprietà "licensePlate" con valore a tua scelta.
*/
console.log("Esercizio 5");

const cars = [
  {
    brand: "Ford",
    model: "Fiesta",
    color: "red",
    trims: ["titanium", "st", "active"],
  },
  {
    brand: "Peugeot",
    model: "208",
    color: "blue",
    trims: ["allure", "GT"],
  },
  {
    brand: "Volkswagen",
    model: "Polo",
    color: "black",
    trims: ["life", "style", "r-line"],
  },
];

// Funzione che aggiunge tre targhe diverse ai tre elementi dell'array
const aggiungiProprietà = function (array) {
  for (let i = 0; i < array.length; i++) {
    if (i === 0) {
      array[i].licensePlate = "AB 123 CD";
    } else if (i === 1) {
      array[i].licensePlate = "7SAM123";
    } else {
      array[i].licensePlate = "LN26 GMI";
    }
  }
};

console.log("Array dopo dell'elaborazione", cars);
aggiungiProprietà(cars);

console.log("");

/* ESERCIZIO 6
    Scrivi del codice per aggiungere un nuovo oggetto in ultima posizione nell'array "cars", rispettando la struttura degli altri elementi.
    Successivamente, rimuovi l'ultimo elemento della proprietà "trims" da ogni auto.
*/
console.log("Esercizio 6");

const lastCar = {
  brand: "Renault",
  model: "Clio",
  color: "iron blue",
  trims: ["evolution", "techno", "esprit Alpine"],
};

// L'oggetto lastCar viene aggiunto come ultimo elemento dell'array cars
cars.push(lastCar);
console.log("Array aggiornato con un altro modello di macchina", cars);

// Funzione che rimuove l'ultimo elemento di trim
const rimuoviTrimsElement = function (array) {
  for (let i = 0; i < array.length; i++) {
    // Eseguo la funzione pop su ogni array trim presente nell'array car
    array[i].trims.pop();
  }
};

rimuoviTrimsElement(cars);
console.log("Array aggiornato senza l'ultimo elemento di Trims", cars);
console.log("");

/* ESERCIZIO 7
    Scrivi del codice per salvare il primo elemento della proprietà "trims" di ogni auto nel nuovo array "justTrims", sotto definito.
*/
console.log("Esercizio 7");

const justTrims = [];

// Funzione che aggiunge il primo elemento di trims di ogni oggetto in un nuovo array
const aggiungiTrimsElement = function (array) {
  for (let i = 0; i < array.length; i++) {
    justTrims.push(array[i].trims[0]);
  }
};

aggiungiTrimsElement(cars);
console.log("Nuovo array justTrims: ", justTrims);
console.log("");

/* ESERCIZIO 8
    Cicla l'array "cars" e costruisci un if/else statament per mostrare due diversi messaggi in console. Se la prima lettera della proprietà
    "color" ha valore "b", mostra in console "Fizz". Altrimenti, mostra in console "Buzz".
*/
console.log("Esercizio 8");

const fizzBuzz = function (array) {
  for (let i = 0; i < array.length; i++) {
    // Controllo se la prima lettera (forzata a minuscolo) è uguale a b
    if (array[i].color.charAt(0).toLowerCase() === "b") {
      console.log("Fizz");
    } else {
      console.log("Buzz");
    }
  }
};

fizzBuzz(cars);
console.log("");

/* ESERCIZIO 9
    Utilizza un ciclo while per stampare in console i valori del seguente array numerico fino al raggiungimento del numero 32.
*/
console.log("Esercizio 9");

const numericArray = [
  6, 90, 45, 75, 84, 98, 35, 74, 31, 2, 8, 23, 100, 32, 66, 313, 321, 105,
];

// Creo a mano l'indice dell'array perchè altrimenti dovrei fare il loop while dentro il loop for e verrebbe un ciclo infinito
let indiceArray = 0;

const stampaNumeri = function (array) {
  while (array[indiceArray] !== 32) {
    console.log(array[indiceArray], " è diverso da 32");
    // Incremento a mano l'indice
    // L'indice viene incrementato finchè il numero che corrisponde all'indice sarà diverso da 32
    indiceArray++;
  }
};

stampaNumeri(numericArray);
console.log("");

/* ESERCIZIO 10
    Partendo dall'array fornito e utilizzando un costrutto switch, genera un nuovo array composto dalle posizioni di ogni carattere all'interno
    dell'alfabeto italiano.
    es. [f, b, e] --> [6, 2, 5]
*/
console.log("Esercizio 10");

const charactersArray = ["g", "n", "u", "z", "d"];
// Creo un array di tutte le lettere dell'alfabeto italiano
// L'idea è quella di sfruttare il loro indice per definire la posizione
const alfabetoItaliano = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "z",
];

const arrayPosizioni = [];

// eseguo un loop sull'array delle lettere che devo controllare
// per ogni lettera trovo il suo indice nell'array con tutte le lettere dell'alfabeto
// la posizione di quella lettera sarà quindi l'indice + 1;
// poi pusho all'array finale

const trovaPosizioni = function (charactersArray, alfabetoItaliano) {
  for (let i = 0; i < charactersArray.length; i++) {
    for (let i2 = 0; i2 < alfabetoItaliano.length; i2++) {
      switch (charactersArray[i]) {
        case alfabetoItaliano[i2]:
          arrayPosizioni.push(i2 + 1);
          break;
      }
    }
  }
};

trovaPosizioni(charactersArray, alfabetoItaliano);
console.log(arrayPosizioni);
console.log("");
