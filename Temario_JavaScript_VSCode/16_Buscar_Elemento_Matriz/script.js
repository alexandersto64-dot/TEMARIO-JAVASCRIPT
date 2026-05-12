// 16 Buscar Elemento Matriz
let matriz = [

    [10, 20],

    [30, 40]
];

let buscar = 30;

let encontrado = false;

for(let i = 0; i < matriz.length; i++){

    for(let j = 0; j < matriz[i].length; j++){

        if(matriz[i][j] === buscar){

            encontrado = true;
        }
    }
}

console.log("Encontrado:", encontrado);
