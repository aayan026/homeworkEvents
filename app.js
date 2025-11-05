

function checkScreenSize() {
  let width = window.innerWidth;
  let p = document.querySelector("#sizeText");

  if (width < 300) {
    p.textContent = "small";
  } else if (width < 600) {
    p.textContent = "middle";
  } else {
    p.textContent = "large";
  }
}
checkScreenSize ();
window.addEventListener("resize",checkScreenSize)


let arr = []
let id = 0


document.querySelector('#fileInput').addEventListener('change', (ev) => {
    let fileArray = ev.target.files;
    if (arr.length + fileArray.length > 10) {
   alert("You cannot add more than 10 photos!!");
   return;
}

    for (let index = 0; index < fileArray.length; index++) {
        const file = fileArray[index];
        let fileReader = new FileReader();
        fileReader.onload = (ev) => {
            console.log(ev.target.result)
            id++
            arr.push({'imageSrc': ev.target.result, imageId: id})
            console.log(arr)
            let li = document.createElement('li')
            li.innerHTML = `<img data-id="${id}" src="${ev.target.result}"/><button id="deleteImg">DELETE</button>`
            li.querySelector('#deleteImg').dataset.id = id
            li.querySelector('#deleteImg').addEventListener('click', (ev) => {
                ev.target.parentElement.remove()
                let idIndex = arr.findIndex((item) => item.id == ev.target.dataset.id)
                arr.splice(idIndex, 1)
                console.log(arr)
            })
            document.querySelector('#imageList').appendChild(li) 
        };
        fileReader.readAsDataURL(file)
    }
    document.querySelector('#fileInput').value = ''
})