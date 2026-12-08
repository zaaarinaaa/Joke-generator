const $ = (s) => document.querySelector(s);

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Код " + res.status);
  return res.json();
}

$("#btn").addEventListener("click", async () => {
  $("#status").textContent = "Загрузка…";
  try {
    let text;
    try {
      const d = await getJSON("https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart");
      text = d.setup + "\n" + d.delivery;
    } catch {
      const d = await getJSON("https://official-joke-api.appspot.com/random_joke");
      text = d.setup + "\n" + d.punchline;
    }
    $("#joke").textContent = text;
    $("#status").textContent = "";
  } catch (err) {
    $("#status").textContent = "Ошибка: " + err.message;
  }
});