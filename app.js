function tekshir() {
    // HTML dan input va natija yoziladigan joyni topamiz
    const inputElement = document.getElementById("sonKiritish");
    const natijaElement = document.getElementById("natija");
    
    // Input ichidagi qiymatni songa o'giramiz
    const son = Number(inputElement.value);

    // Agar foydalanuvchi hech narsa kiritmagan bo'lsa
    if (inputElement.value === "") {
        natijaElement.style.display = "block";
        natijaElement.className = "result toq";
        natijaElement.innerText = "Iltimos, son kiriting!";
        return;
    }

    // Natija blogini ko'rinadigan qilamiz
    natijaElement.style.display = "block";

    // Juft yoki toqlikka tekshiramiz
    if (son % 2 === 0) {
        natijaElement.className = "result juft"; // Yashil fon beradi
        natijaElement.innerText = `${son} — JUFT son`;
    } else {
        natijaElement.className = "result toq";  // Qizil fon beradi
        natijaElement.innerText = `${son} — TOQ son`;
    }
}
