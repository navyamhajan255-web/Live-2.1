const textInput = document.getElementById("textInput");
const counter = document.getElementById("counter");

const maxChars = 100;

textInput.addEventListener("input", () => {
    const remaining = maxChars - textInput.value.length;
    counter.textContent = remaining + " characters remaining";

    if (remaining <= 20) {
        counter.classList.add("warning");
    } else {
        counter.classList.remove("warning");
    }
});
