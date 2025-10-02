function submitPrice(){

    let all = 0;


    var val = document.getElementsByName('burgery')[0].value;


    if(val == 1){
        all = all + 10;
    }
    if(val == 2){
        all = all + 14;
    }
    if(val == 3){
        all = all + 12;
    }

    if(document.getElementById('pomidor').checked){
        all = all + 1;
    }
    if(document.getElementById('ogorek').checked){
        all = all + 1;
    }

    if(document.getElementById('c1').checked){
        all = all + 0;
    }
    if(document.getElementById('c2').checked){
        all = all + 2;
    }
    if(document.getElementById('c3').checked){
        all = all + 4;
    }
    document.getElementById('price').textContent = "Cena twojego burgera to: " + all;
}