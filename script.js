const form = document.getElementById('searchForm');
const resultsDiv = document.getElementById('results');
const errorDiv = document.getElementById('error');

form.addEventListener('submit', fetchWord);

async function fetchWord(event) {
  event.preventDefault();
  const word = document.getElementById('wordInput').value.trim();
  if (!word) return;

  resultsDiv.innerHTML = "";
  errorDiv.textContent = "";

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!response.ok) throw new Error('Word not found');
    const data = await response.json();
    displayResults(data);
    document.getElementById('wordInput').value = ""; // clear input
  } catch (error) {
    showError("Word not found. Try another one!");
  }
}

function displayResults(data) {
  const wordData = data[0];

  // Word
  const wordEl = document.createElement('h2');
  wordEl.textContent = wordData.word;
  resultsDiv.appendChild(wordEl);

  // Pronunciation
  const phoneticEl = document.createElement('p');
  phoneticEl.textContent = wordData.phonetics[0]?.text || '';
  resultsDiv.appendChild(phoneticEl);

  // Audio
  if (wordData.phonetics[0]?.audio) {
    const audioBtn = document.createElement('button');
    audioBtn.textContent = "Play Pronunciation";
    audioBtn.addEventListener('click', () => {
      new Audio(wordData.phonetics[0].audio).play();
    });
    resultsDiv.appendChild(audioBtn);
  }

  // Meanings
  wordData.meanings.forEach(meaning => {
    const partEl = document.createElement('h3');
    partEl.textContent = meaning.partOfSpeech;
    resultsDiv.appendChild(partEl);

    meaning.definitions.forEach(def => {
      const defEl = document.createElement('p');
      defEl.textContent = def.definition;
      resultsDiv.appendChild(defEl);

      if (def.synonyms && def.synonyms.length > 0) {
        const synEl = document.createElement('p');
        synEl.textContent = "Synonyms: " + def.synonyms.join(', ');
        resultsDiv.appendChild(synEl);
      }
    });
  });
}

function showError(message) {
  errorDiv.textContent = message;
  setTimeout(() => { errorDiv.textContent = ""; }, 3000);
}
