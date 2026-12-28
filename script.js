
document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to ALORA!");

    const contactButton = document.querySelector(
        '.header-button'
    );

    contactButton.addEventListener("click", () => {
        console.log("The ALORA journey begins!");
    });
});
