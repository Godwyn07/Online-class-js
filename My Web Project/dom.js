const para = document.createElement("p")
const node = document.createTextNode("This is a new paragraph.")
para.appendChild(node)
para.setAttribute('id', 'p3')
const parent = document.getElementById('first-div')
parent.appendChild(para)

const para2 = document.createElement("p")
const node2 = document.createTextNode("This is another new paragraph.")
para2.appendChild(node2);
const sameParent =document.getElementById('first-div')
const child = document.getElementById('p1')
sameParent.insertBefore(para2,child)


let newElement = document.createElement('h1')
newElement.classList.add('class')
newElement.textContent = 'This is a new element'
let referenceElement = document.querySelector('#p3')
referenceElement.parentNode.insertBefore(newElement, referenceElement.nextSibling)

//Class work
let img = document.querySelector('img')
img.getAttribute('src')
img.setAttribute('id', 'imageId')
img.setAttribute('class', 'imageClass')
img.setAttribute('src', 
    
    yut
//local storage in jS

localStorage.setItem('username','simon Smith')

//retriving item from localstorage
const username = localStorage.getItem('username')
const elementz = document.getElementById('divs')
elementz.innerHTML='this name '+ username + ' was retrived from local storage'

//remove item from local storage
localStorage.removeItem('userSignUpInfo');

localStorage.clear();

const db = localStorage.getItem('userprofiles') || []