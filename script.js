
document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to ALORA!");

    // Кнопка в шапці сайту
    const contactButton = document.querySelector(".header-button");

    if (contactButton) {
        contactButton.addEventListener("click", () => {
            console.log("The ALORA journey begins!");
        });
    }

    // Форма заявки
    const applicationForm = document.querySelector("#application-form");
    const formStatus = document.querySelector("#form-status");

    if (applicationForm) {
        applicationForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const submitButton = applicationForm.querySelector(
                'button[type="submit"]'
            );

            const formData = new FormData(applicationForm);

            const application = {
                name: formData.get("name"),
                age: formData.get("age"),
                level: formData.get("level"),
                contact: formData.get("contact"),
                format: formData.get("format")
            };

            submitButton.disabled = true;
            submitButton.textContent = "Надсилаємо...";

            formStatus.textContent = "";

            try {
                const response = await fetch(
                    "/.netlify/functions/submit-application",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(application)
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.error || "Помилка надсилання");
                }

                formStatus.textContent =
                    "Дякуємо! Вашу заявку успішно надіслано 💜";

                applicationForm.reset();

            } catch (error) {
                console.error("Form error:", error);

                formStatus.textContent =
                    "Не вдалося надіслати заявку. Спробуйте ще раз.";

            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Надіслати заявку →";
            }
        });
    }
});
