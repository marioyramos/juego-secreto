//let parrafo = document.querySelector('p');
//parrafo.innerHTML = 'Indica un numero del 1 al 10';

let numeroSecreto = 0;
//console.log(numeroSecreto);

let intentos = 1;
let listaNumerosSorteados=[];
let numeroMaximo = 10;

function condicionesIniciales() {

    asignarTextoElemento('h1','Juego del numero secreto!');
    asignarTextoElemento('p',`Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generaNumeroSecreto();
    intentos=1;
}

function asignarTextoElemento(elemento, texto) {

    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;

    return
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log(typeof(numeroDeUsuario));
    //console.log(numeroSecreto);
    //console.log(typeof(numeroSecreto));
    //console.log(numeroDeUsuario);

    console.log(intentos)
    if (numeroDeUsuario === numeroSecreto){

        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez': 'veces'} `);
        document.getElementById('disabled').removeAttribute

    } else {
        //El usuario o acerto
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','el numero secreto es menor');

        }else {
            asignarTextoElemento('p','el numero secreto es mayor');
        }
        intentos++;
        limpiarCaja();
        
    }

    return;
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = ''; 
}


function generaNumeroSecreto(){
    
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','ya se sortearon todos los nùmeros posibles');

    } else {

         //return Math.floor(Math.random()*10)+1
        //Si el numero generado esta incluido en la lista 
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generaNumeroSecreto();

        } else {

            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;

        }

    }

}

function mensajesInciales(){
    asignarTextoElemento('h1','Juego del numero secreto!');
    asignarTextoElemento('p',`Indica un numero del 1 al ${numeroMaximo} `);
}

function reinciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de inicoo de intervalo de numeros
    //Generar el numero aleatorio
    //Inicializar el numero de intentos
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled',True);

}



