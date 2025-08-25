keys.forEach((key) => {
    key.addEventListener("click", () => moveSnake({ key: key.dataset.key }))
});