document.getElementById("buy-button1").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-1")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice

let itemsContainer = document.getElementById("items")

let itemA = document.createElement("div")
itemA.innerHTML = `<div id="a" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/kitchen-1.png" alt="">
        <div>
            <h3>A.Accessories</h3>
            <p>60 TK</p>
        </div>
      </div>`

itemsContainer.append(itemA)      

})


document.getElementById("buy-button2").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-2")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice

let itemsContainer = document.getElementById("items")

let itemB = document.createElement("div")
itemB.innerHTML = `<div id="b" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/kitchen-2.png" alt="">
        <div>
            <h3>A.Accessories</h3>
            <p>60 TK</p>
        </div>
      </div>`

itemsContainer.append(itemB) 

})


document.getElementById("buy-button3").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-3")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice


let itemsContainer = document.getElementById("items")

let itemC = document.createElement("div")
itemC.innerHTML = `<div id="c" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/kitchen-3.png" alt="">
        <div>
            <h3>A.Accessories</h3>
            <p>600 TK</p>
        </div>
      </div>`

itemsContainer.append(itemC) 
})



document.getElementById("buy-button4").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-4")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice


let itemsContainer = document.getElementById("items")

let itemD = document.createElement("div")
itemD.innerHTML = `<div id="d" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/sports-1.png" alt="">
        <div>
            <h3>A.Accessories</h3>
            <p>20 TK</p>
        </div>
      </div>`

itemsContainer.append(itemD) 
})




document.getElementById("buy-button5").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-5")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice


let itemsContainer = document.getElementById("items")

let itemE = document.createElement("div")
itemE.innerHTML = `<div id="e" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/sports-2.png" alt="">
        <div>
            <h3>A.Accessories</h3>
           <p>500 TK</p>
        </div>
      </div>`

itemsContainer.append(itemE) 
})




document.getElementById("buy-button6").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-6")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice


let itemsContainer = document.getElementById("items")

let itemF = document.createElement("div")
itemF.innerHTML = `<div id="f" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/sports-3.png" alt="">
        <div>
            <h3>A.Accessories</h3>
            <p>800 TK</p>
        </div>
      </div>`

itemsContainer.append(itemF) 
})


document.getElementById("buy-button7").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-7")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice


let itemsContainer = document.getElementById("items")

let itemG = document.createElement("div")
itemG.innerHTML = `<div id="g" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/furniture-1.png" alt="">
        <div>
            <h3>A.Accessories</h3>
            <p>550 TK</p>
        </div>
      </div>`

itemsContainer.append(itemG) 
})

document.getElementById("buy-button8").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-8")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice


let itemsContainer = document.getElementById("items")

let itemH = document.createElement("div")
itemH.innerHTML = `<div id="h" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/furniture-2.png" alt="">
        <div>
            <h3>A.Accessories</h3>
           <p>250 TK</p>
        </div>
      </div>`

itemsContainer.append(itemH) 
})


document.getElementById("buy-button9").addEventListener("click", function(e){
e.preventDefault()
let priceOne = document.getElementById("price-9")
let priceOneInner = priceOne.innerText
let totalPrice = document.getElementById("total-price")
let totalPriceInner = totalPrice.innerText
let quantity = document.getElementById("quantity")
let quantityInner = quantity.innerText
let currentQuantity = Number(quantityInner) + 1
quantity.innerText = currentQuantity

let currentTotalPrice = Number(priceOneInner) + Number(totalPriceInner)
totalPrice.innerText = currentTotalPrice


let itemsContainer = document.getElementById("items")

let itemI = document.createElement("div")
itemI.innerHTML = `<div id="i" class="flex my-5 items-center gap-3 rounded-lg p-3 bg-slate-200">
        <img class="w-12" src="./assets/furniture-3.png" alt="">
        <div>
            <h3>A.Accessories</h3>
             <p>2500 TK</p>
        </div>
      </div>`

itemsContainer.append(itemI) 
})