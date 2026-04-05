const quote = document.querySelector(".quote")
const author = document.querySelector(".author")
const  btn = document.querySelector(".quote-btn")

const url = "https://quoteslate.vercel.app/api/quotes/random";


let getQuote = ()=>{
    fetch(url)
    .then(data => data.json())
    .then(item => {
        quote.textContent = item.quote
        author.textContent = item.author

    }).catch(error =>{
        quote.textContent = "Something went wrong."
        console.log(error);
        
        
    })
}

window.addEventListener("load", getQuote)
btn.addEventListener("click", getQuote)