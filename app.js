let numeroSecreto = 0;
let intentos = 0;
let numeroSecretoMaximo = 10;
let listaNumerosSorteados = [];


function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if(numeroUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el Numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);

        document.getElementById('reiniciar').removeAttribute('disabled')
    }  else{
        //EL USUARIO NO ACERTO EL NUMERO
        if(numeroUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El numero es menor');
        } else{
            asignarTextoElemento('p', 'El numero es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;

}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = "";
}

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto
    return;
}

function generarNumeroSecreto(){
    let numeroSecreto = Math.floor(Math.random()*numeroSecretoMaximo+1);
    console.log(numeroSecreto);
    console.log(listaNumerosSorteados);

    //VERIFICAR SI YA SE SORTEARON TODOS LO NUMEROS POSIBLES
    if(listaNumerosSorteados.length == numeroSecretoMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');

    } else {
        if (listaNumerosSorteados.includes(numeroSecreto)){
            return generarNumeroSecreto();
        } else{
            listaNumerosSorteados.push(numeroSecreto);
            return numeroSecreto;
        }
    }
    
    
    
}

function condicionesIniciales(){
    asignarTextoElemento('h1', "JUEGO DEL NUMERO SECRETO");
    asignarTextoElemento('p',`Indica un numero entre 1-${numeroSecretoMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    
}

function reiniciarJuego(){
    //LIMPIAR CAJA
    limpiarCaja();
    //MENSAJE DE INTERVALOS
    //NUMERO ALEATORIO
    //INICIALIZAR NUMERO DE INTENTOS
    condicionesIniciales();
    //DESABILITAR EL BOTON DE REINICIO
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

condicionesIniciales();
