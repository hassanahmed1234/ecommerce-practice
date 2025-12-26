
// Constructor.....

function Item(name, price, category) {
    this.name = name
    this.price = price
    this.category = category
    // this.qty = qty
}
let productOne = new Item('mobile', 500, 'electronic')
let productTwo = new Item('glass', 400, 'electronic')
let productThree = new Item('Soap', 100, 'electronic')
let productFour = new Item('laptop', 500, 'electronic')
let productFive = new Item('Fridge', 500, 'electronic')

let main = document.querySelector('#main')

let allProd = [productOne, productTwo, productThree, productFour, productFive]


let card = ""
allProd.forEach((aikprod) => {

    let { name, price, category  } = aikprod

    card += ` <div  class="card">
        <h1>${name}</h1>
        <p>${price}</p>
        <p>${category}</p>        
        <button>Add to Cart</button>
    </div>`

    main.innerHTML = card

})

let button = document.querySelectorAll('button')
let cartinner = ""

let cartbox = document.querySelector('.cart')



function renderOnLoad () {
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || []
    console.log(cartItems);
    
    cartinner = ""
    cartbox.innerHTML = ""
    
     cartItems.forEach((itm,idx)=>{
        let  {name , cat , price , qty} = itm
    
     cartinner += `<div>
            <p>${name}</p>
            <p>${cat}</p>
        </div>
        <div>
            <p>Price:</p>
            <p>${price}</p>
            <p>${qty}</p>
        </div>
         <button id="${idx}">x</button>`
})
    
cartbox.innerHTML = cartinner
        
}
renderOnLoad()

let cart = {
    items: [],
    add: function (prod) {
        this.items.push(prod)
    },
    remove: function (index) {
        this.items.splice(index,1)        
         renderOnLoad()  
    },
    total: function () {
          var totalValue1 = this.items.reduce((acc, curr) => {
            return acc + (curr.price * curr.qty)
            
        }, 0)
        return totalValue1
   
      
    }

}

let totalprice = document.querySelector('#total')


button.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      
        var price = e.target.parentElement.children[1]
        var name = e.target.parentElement.children[0]
        var cat = e.target.parentElement.children[2]
        
     var obj = {
            name: name.textContent,
            price: Number(price.textContent),
            cat: cat.textContent,
            qty : 1
        }
        let findObj = cart.items.find((e)=>{
           return e.name === obj.name
        })
            if(!findObj){
                console.log('jajajj');
                   cart.add(obj)
                   totalprice.textContent = cart.total()
                   
                }else{
                    findObj.qty = findObj.qty + 1
                    console.log(findObj.qty);
                    totalprice.textContent = cart.total() 
                }
                
        localStorage.setItem('cartItems',JSON.stringify(cart.items))
                renderOnLoad()
    })
})
     


cartbox.addEventListener('click',(e)=>{
    if(e.target.tagName === 'BUTTON'){
        
       var index =  Number(e.target.id)
        cart.remove(index)
        console.log(cart.items);
        
        totalprice.textContent = cart.total()
   
    }
    
})

