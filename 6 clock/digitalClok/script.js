let hurs = document.getElementById("hrs");
let minis = document.getElementById("min");
let secend = document.getElementById("sec");

 // new Date() ar madme amra dete somporket sob jantepari

/*
// it is push the setIterbal
let currentTime = new Date();
*/ 

setInterval(() => {
    let  currentTime = new Date;
    // hurs.innerHTML = currentTime.getHours(); আরু উনিক হয়ার জন্য আমরা এই sintex arbitore function use krbo
    
    hurs.innerHTML = (currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours();
    minis.innerHTML = (currentTime.getMinutes() <10?"0":"" + currentTime.getMinutes());
    secend.innerHTML = (currentTime.getSeconds()<10?"0":"" + currentTime.getSeconds());
}, 1000);



/*
// আমাদের টাই parsecend ubdet হয়ার জন্য সেটইন্টারবাল এরবিতর দিব
hurs.innerHTML = currentTime.getHours();
minis.innerHTML = currentTime.getMinutes();
secend.innerHTML = currentTime.getSeconds(); 
*/ 