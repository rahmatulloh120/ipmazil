let ol = document.querySelector("ol")
let input = document.querySelector("input"
)
let button = document.querySelector("button")
button.addEventListener("click", function (e) {
    e.preventDefault()


    if (input.value == "") {
        alert("Iltimos ism kiritng")
     
    }else{
        ol.innerHTML = ""
        fetch(`https://api.nationalize.io/?name=${input.value}`)
        .then((response) => response.json()
        .then((data) => {
            data.country.map((card) => {
                console.log(card);
                
                let li = document.createElement("li")
                li.innerHTML = `
                    <h2> countriy: ${card.country_id}</h2>
                    <p>${card.probability.toFixed(2)} %</p>
                `
                ol.append(li)
            })
            
        } )
    )
  .catch((error) => console.log(error)) }



})
