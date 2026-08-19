const dogImage = document.getElementById("dogImage");
const button = document.querySelector("button");

async function getDog() {
  try {
    button.disabled = true;
    button.textContent = "Loading dog...";

    const response = await fetch(
      "https://dog.ceo/api/breeds/image/random"
    );

    if (!response.ok) {
      throw new Error("Could not load a dog image.");
    }

    const data = await response.json();

    if (data.status !== "success") {
      throw new Error("The dog API returned an error.");
    }

    dogImage.src = data.message;
    dogImage.alt = "A randomly selected dog";
  } catch (error) {
    console.error(error);
    button.textContent = "Try again";
    dogImage.alt = "Unable to load a dog image";
  } finally {
    button.disabled = false;

    if (button.textContent !== "Try again") {
      button.textContent = "Get Random Dog";
    }
  }
}

button.addEventListener("click", getDog);

getDog();