

document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to ALORA!");

    const contactButton = document.querySelector(".header-button");

    if (contactButton) {
        contactButton.addEventListener("click", () => {
            console.log("The ALORA journey begins!");
        });
    }

    const form = document.querySelector("#application-form");
    const status = document.querySelector("#form-status");

    if (!form) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = form.querySelector('button[type="submit"]');
        button.disabled = true;
        button.textContent = "Надсилаємо...";

        const formData = {
            name: form.elements.name.value.trim(),
            age: form.elements.age.value,
            level: form.elements.level.value,
            contact: form.elements.contact.value.trim(),
            format: form.elements.format.value
        };

        try {
            const response = await fetch(
                "/.netlify/functions/submit-application",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Не вдалося надіслати заявку");
            }

            status.textContent = "Дякуємо! Вашу заявку надіслано. Ми скоро зв'яжемося з вами.";
            form.reset();

        } catch (error) {
            console.error("Form error:", error);
            status.textContent = "Не вдалося надіслати заявку. Спробуйте ще раз або зв'яжіться з нами.";
        } finally {
            button.disabled = false;
            button.textContent = "Надіслати заявку →";
        }
    });
});
