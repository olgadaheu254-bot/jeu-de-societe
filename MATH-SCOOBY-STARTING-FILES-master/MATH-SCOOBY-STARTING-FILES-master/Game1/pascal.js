let bool = true;

document.getElementById("valider").addEventListener("click", function() {
   if (bool==true){
    let taille = document.getElementById("infos").value;
    afficherTriangle(Trianglepascal(taille));
    bool = false;
   }
});

document.getElementById("valider-1").addEventListener("click", function() {
    if (bool==true){
    let numero = document.getElementById("stern").value;
    afficherStern(Stern(numero));
    bool = false;
    }
});

document.getElementById("retry").addEventListener("click", function() {
    document.location.reload(true);
});
document.getElementById("retry-1").addEventListener("click", function() {
    document.location.reload(true);
});

function Trianglepascal(taille) {
    let tab = new Array();
    for (let n = 0; n < taille; n++) {
         tab[n] = new Array();
        for (let p = 0; p < n + 1; p++) {
            if (p == 0 || p == n) {
                tab[n][p] = 1;
            } else {
                tab[n][p] = tab[n - 1][p - 1] + tab[n - 1][p];
            }
        }
    }
    return tab;
}
function afficherTriangle(tab) {
    for (let n = 0; n < tab.length; n++) {
        for (let p = 0; p < tab[n].length; p++) {
            document.getElementById("res").innerHTML += tab[n][p] + " ";
        }
        document.getElementById("res").innerHTML += "<br>";
    }
}


function Stern(numero){
    let tab1 = Trianglepascal(numero+100);
    let tab2 = new Array();
    tab2.push(1);
    tab2.push(1);
    tab2.push(2);
    tab2.push(1);
    for(let i=4; i<=numero; i++){
        let sum = 0;
        let newval = Math.trunc(i/2);
        for(let j=0; j<newval+1; j++){
            sum += tab1[i-j][j]%2;
}
        tab2.push(sum);
    }
    return tab2;
}

function afficherStern(tab){
    for(let i=0; i<tab.length; i++){
        let u = i+1;
        document.getElementById("stern-res").innerHTML += "s" + u + " = " + tab[i] + " ";
    }
}



