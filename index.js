
let count = 0

function increment() {
    count++
  
document.getElementById("count-el").innerText = count
}

let p = document.getElementById("para").innerText

function save() {
    let s = count
    p = p + " " + count + " -" 
    count = 0
    document.getElementById("count-el").innerText = count
    document.getElementById("para").innerText = p
    

}





