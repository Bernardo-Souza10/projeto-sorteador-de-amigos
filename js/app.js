let amigos = [];

function adicionar() {

    let campoAmigos = document.getElementById('nome-amigo');
    if(campoAmigos.value ==''){
    alert('informe o nome do amigo!');
    return;
    }
    if(amigos.includes(campoAmigos.value)){
     alert('Nome ja adicionado!');
    return;
    }
    let listaAmigos = document.getElementById('lista-amigos');

    amigos.push(campoAmigos.value);
    if (listaAmigos.textContent == '') {   
      listaAmigos.textContent = campoAmigos.value;
    } else {
        listaAmigos.textContent = listaAmigos.textContent + ', '+ campoAmigos.value;
    }
    campoAmigos.value = '';
    

}

function sortear () { 

    removerDuplicatas(amigos)

    if(amigos.length < 4 ){
    alert('O minimo de participante é 4!');
    return;
    }
    embaralha(amigos);

     let sorteio = document.getElementById('lista-sorteio');
    
    for(let i = 0; i < amigos.length; i++) {

    if (i === amigos.length -1){
         sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->'+ amigos[0] + '<br/>';
    }else{
        sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->'+ amigos[i + 1] + '<br/>';
    }
    
    }
   
}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}
function atualizarSorteio (){
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
}

function reiniciar () {
    amigos = [];
    document.getElementById('lista-sorteio').innerHTML = '';
    document.getElementById('nome-amigo').innerHTML = '';
    document.getElementById('lista-amigos').innerHTML = '';
}