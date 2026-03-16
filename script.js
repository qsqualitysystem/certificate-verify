function verify(){

var number = document.getElementById("cert").value.trim();

if(number=="QMSQC/TRG/IQA 21532-25A"){

document.getElementById("result").innerHTML="Certificate Verified ✅";

}

else{

document.getElementById("result").innerHTML="Invalid Certificate ❌";

}

}