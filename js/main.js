document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("callbackForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // предотвращаем отправку формы

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const phone = document.getElementById("phone");
            const message = document.getElementById("message");

            let errors = [];

            if (name.value.trim().length < 2) {
                errors.push("Имя должно содержать минимум 2 символа");
                name.style.borderColor = "red";
            } else {
                name.style.borderColor = "";
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value.trim())) {
                errors.push("Введите корректный email");
                email.style.borderColor = "red";
            } else {
                email.style.borderColor = "";
            }

            const phonePattern = /^[0-9\-\+\s]{6,}$/;
            if (!phonePattern.test(phone.value.trim())) {
                errors.push("Телефон должен содержать минимум 6 цифр");
                phone.style.borderColor = "red";
            } else {
                phone.style.borderColor = "";
            }

            if (message.value.trim().length < 3) {
                errors.push("Введите тему или вопрос");
                message.style.borderColor = "red";
            } else {
                message.style.borderColor = "";
            }

            if (errors.length > 0) {
                alert(errors.join("\n"));
                return;
            }

            alert(`Форма успешно отправлена!
                    Имя: ${name.value}
                    Email: ${email.value}
                    Телефон: ${phone.value}
                    Сообщение: ${message.value}`);
        });
    }

    // Логотип вращается при клике
    const logo = document.querySelector("header .text img");
    if (logo) {
        logo.style.transition = "transform 0.6s";

        logo.addEventListener("click", () => {
            logo.style.transform = "rotate(360deg)";
            setTimeout(() => logo.style.transform = "rotate(0deg)", 600);
        });
    }

    // Заголовок "Что Вам необходимо?" меняет цвет при наведении
    const servicesTitle = document.querySelector(".services h2");
    if (servicesTitle) {
        servicesTitle.style.transition = "all 0.3s";

        servicesTitle.addEventListener("mouseenter", () => {
            servicesTitle.style.color = "#ff6600";
            servicesTitle.style.fontSize = "34px";
        });

        servicesTitle.addEventListener("mouseleave", () => {
            servicesTitle.style.color = "";
            servicesTitle.style.fontSize = "";
        });
    }
});
