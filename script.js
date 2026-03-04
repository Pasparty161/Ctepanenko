let compliments = [
    "Ты самая добрая!",
    "Ты невероятная!",
    "Ты вдохновляешь!",
    "Ты делаешь каждый день лучше!",
    "Ты прекрасна!",
    "Ты удивительная!",
    "Ты сияешь ярче солнца!",
    "Ты - настоящее чудо!"
];

function generate() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    
    // Исправляем опечатки в названиях переменных и методов
    let randomText = compliments[Math.floor(Math.random() * compliments.length)];
    
    // Если имя не введено, используем "дорогая"
    if (name.trim() === "") {
        name = "дорогая";
    }
    
    let message = `С 8 Марта, ${role} ${name}!  ${randomText}`;
    document.getElementById("output").innerText = message;
    
    // Очищаем старые конфетти перед созданием новых
    let oldConfetti = document.querySelectorAll('.confetti');
    oldConfetti.forEach(el => el.remove());
    
    createConfetti();
}

function createConfetti() {
    for (let i = 0; i < 50; i++) { // Увеличил количество конфетти
        let conf = document.createElement("div");
        conf.className = "confetti";
        
        // Исправляем ошибку с конкатенацией
        conf.style.left = Math.random() * window.innerWidth + "px";
        
        // Добавляем случайную задержку
        conf.style.animationDelay = Math.random() * 5 + "s";
        
        // Разный размер для конфетти
        let size = Math.random() * 10 + 5;
        conf.style.width = size + "px";
        conf.style.height = size + "px";
        
        // Исправляем опечатку в animationDuration
        conf.style.animationDuration = (Math.random() * 3 + 2) + "s";
        
        // Исправляем опечатку в appendChild
        document.body.appendChild(conf);
    }
}