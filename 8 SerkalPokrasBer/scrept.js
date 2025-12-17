

let counter = 0;
let number = document.getElementById("number"); // ধরলাম এখানে দেখাচ্ছো

let intervalId = setInterval(() => {
    if (counter === 65) {
        clearInterval(intervalId); // এখানে interval ID দিতে হবে
    } else {
        number.innerHTML = counter + "%";
        counter++; // counter বাড়ানো দরকার, না হলে 0 তেই আটকে যাবে
    }
}, 27); // এখানে 0 দিলে অনেক দ্রুত চলবে, একটু delay দেওয়া ভালো
