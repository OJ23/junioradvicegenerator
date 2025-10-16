const url  = "https://api.adviceslip.com/advice";

const getAdvice = async() =>{
    const res = await fetch (url)
    const data = await res.json();
    console.log(data.slip.advice)

    const adviceElement = document.getElementById("advice");
    adviceElement.textContent = `"${data.slip.advice}"`

    const adviceID = document.getElementById("id")
    adviceID.textContent = `Advice #${data.slip.id}`
}