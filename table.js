function generateTable(){
    let num=parseInt(document.getElementById("inputNumber").value);
    document.getElementById("showNo").innerText=num;
    let colorChange=document.getElementById("showNo");
    colorChange.style.color="black";
    let mulDivs=document.querySelectorAll(".mulNo");
    let result=document.querySelectorAll(".result");
    for (let i=0;i<10;i++){
        mulDivs[i].innerText=num;
        result[i].innerText=(i+1)*num;
    }
}