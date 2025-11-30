const listForm = document.getElementById("listForm")
const allList = document.getElementById("allList")
const input = document.getElementById("input")

listForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (input.value.length == 0) {
        alert("List is bigger zero")
        return;
    }
    let newList = `<div>
                        <input  class="inp" type="text" value=${input.value}>
                        <button onclick="check(this)" class="redBtn">Check</button>
                        <button  onclick="removeTodo(this)" class="del redBtn" >Delete</button>
                    </div>`
    allList.innerHTML += newList
    input.value = ''
})

function check(item) {
    const text = item.parentElement.querySelector('.inp')
    item.classList.toggle("add")
    item.classList.toggle("redBtn")
    text.classList.toggle("line")
}


function removeTodo(item) {
    item.parentElement.remove();
}




listForm.addEventListener("reset", function (e) {
    e.preventDefault()
    allList.innerHTML = ' '
})


