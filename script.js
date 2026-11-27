
const searchInput = document.querySelector(".hero input");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("input", function() {
    let search = searchInput.value.toLowerCase();

    cards.forEach(function(card) {
        let name = card.innerText.toLowerCase();

        if (name.includes(search)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
