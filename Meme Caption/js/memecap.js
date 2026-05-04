const memeTemplates = [
    "meme1.jpg",
    "meme2.jpg",
    "meme3.jpg"
];

const memeSelect = document.getElementById("memeSelect");
const topTextInput = document.getElementById("topText");
const bottomTextInput = document.getElementById("bottomText");
const generateBtn = document.getElementById("generateBtn");

const memeImage = document.getElementById("memeImage");
const topCaption = document.getElementById("topCaption");
const bottomCaption = document.getElementById("bottomCaption");

function updateMeme() {
    const selectedImage = memeSelect.value;
    const topText = topTextInput.value;
    const bottomText = bottomTextInput.value;

    // Update image
    memeImage.src = selectedImage;

    // Update captions
    topCaption.textContent = topText;
    bottomCaption.textContent = bottomText;
}

generateBtn.addEventListener("click", () => {
    if (topTextInput.value.trim() === "" && bottomTextInput.value.trim() === "") {
        alert("Please enter at least one caption.");
        return;
    }

    updateMeme();
});

topTextInput.addEventListener("input", updateMeme);
bottomTextInput.addEventListener("input", updateMeme);
memeSelect.addEventListener("change", updateMeme);

// Initial load
updateMeme();
