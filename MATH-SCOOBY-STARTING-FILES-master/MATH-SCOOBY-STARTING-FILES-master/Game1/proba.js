var i = 0;
tab = [];
document.getElementById("envoyer-1").addEventListener("click", function() {
    var taille = document.getElementById("taille").value;
    document.getElementById("envoyer-2").addEventListener("click", function() {
        if (i < taille) {
            var chiffre = document.getElementById("tab").value;
            tab.push(chiffre);
            i++;
        }else{
            console.log("tableau");
            document.getElementById("envoyer-2").value = "Generate!";
            document.getElementById("envoyer-2").addEventListener("mouseover",function(){
                document.getElementById("moyenne").textContent =  moyenne(tab);
                document.getElementById("variance").textContent =  variance(tab);
                document.getElementById("ecart-type").textContent =  ecartType(tab);
            });
        }
    });
});
document.getElementById("reset-1").addEventListener("click", function() {
    document.location.reload(true);
});

function moyenne(tableau){
    var somme = 0;
    for(var j = 0; j < tableau.length; j++){
        somme += parseFloat(tableau[j]);
    }
    return somme / tableau.length;
}
function variance(tableau){
    var moy = moyenne(tableau);
    var somme = 0; 
    for(var j = 0; j < tableau.length; j++){
        somme += Math.pow((parseFloat(tableau[j]) - moy), 2);
    }
    return somme / tableau.length;
}
function ecartType(tableau){
    var a = variance(tableau);
    return Math.sqrt(a);
}
