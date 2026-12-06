document.addEventListener("DOMContentLoaded", () => {
    const showSection = (index) => {
        for (let i = 1; i <= 6; i++) {
            document.getElementById(`main${i}`)?.classList.toggle("active", i === index);
            document.getElementById(`Poga${i}`)?.classList.toggle("active", i === index);
        }
    };

    for (let i = 1; i <= 6; i++) {
        document.getElementById(`Poga${i}`)?.addEventListener("click", () => showSection(i));
    }

    showSection(1);
});
