document.addEventListener("DOMContentLoaded", () => {
  const viagems = document.querySelector('viagems')
  const viagemInfo = document.querySelector('#viagem-info')
  const viagemForm = document.querySelector('#create-viagem')
  viagemForm.addEventListener('submit', createNewviagem)
  fetch('http://localhost:3000/viagem')
    .then(response => response.json())
    .then(viagems => viagems.forEach(slapItOnTheDOM))
  function slapItOnTheDOM(viagem) {
    const viagemLi = document.createElement('li');
    viagemLi.dataset.id = viagem.id
    viagemLi.innerHTML = `<span>${viagem.name} the ${viagem.dataSaida}</span>`
    viagems.appendChild(viagemLi);
    const buttond = document.createElement('button')
    buttond.dataset.id = viagem.id
    buttond.setAttribute("id", `delete-button-${viagem.id}`)
    buttond.innerText = "DELETE"
    viagems.appendChild(buttond);
    buttond.addEventListener('click', () => deleteviagem(viagem))
    const buttonu = document.createElement('button')
    buttonu.dataset.id = viagem.id
    buttonu.setAttribute("id", `update-button-${viagem.id}`)
    buttonu.innerText = "UPDATE"
    viagems.appendChild(buttonu);
    buttonu.addEventListener('click', () => editviagem(viagem))
  }
  function gatherFormData() {
    return {
      valor: event.target.valor.value,
      name: event.target.name.value,
      dataSaida: event.target.dataSaida.value,
      dataChegada: event.target.dataChegada.value
    }
  }
  /////// CREATE ///////
  function createNewviagem(event) {
    event.preventDefault();
    let newviagem = gatherFormData();
    return fetch('http://localhost:3000/viagem', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(newviagem)
    })
      .then(res => res.json())
      .then(viagem => (slapItOnTheDOM(viagem)));
  }
  /////// UPDATE ///////
  function editviagem(viagem) {
    console.log(`${viagem.name} edit button has been clicked!`)
    const eForm = document.createElement('form')
    eForm.id = "update-form"
    eForm.innerHTML = `<h2> Update ${viagem.name}</h2>Name:<br><input type="text" name="name" value="${viagem.name}"><br>dataSaida:<br><input type="text" name="dataSaida" value="${viagem.dataSaida}"><br>dataChegada:<br><input type="text" name="dataChegada" value="${viagem.dataChegada}"><br>valor:<br><input type="text" name="valor" value="${viagem.valor}"><br><br><input type="submit" name="">`
    viagemInfo.append(eForm)
    eForm.addEventListener('submit', (event) => updateviagem(event, viagem))
  }
  function updateviagem(event, viagem) {
    event.preventDefault();
    let updatedviagem = gatherFormData()
    updateOnBackend(updatedviagem, viagem.id)
      .then(updateOnFrontEnd)
  }
  function updateOnBackend(updatedviagem, id) {
    console.log("fetch began")
    return fetch(`http://localhost:3000/viagem/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updatedviagem),
      headers: {
        'Content-Type': 'application/json',
      }
    })
      .then(res => res.json())
  }
  function updateOnFrontEnd(viagem) {
    console.log(`${viagem.name} is being updated`)
    const viagemSpan = viagems.querySelector(`li[data-id="${viagem.id}"]>span`)
    viagemSpan.innerText = `${viagem.name} the ${viagem.dataSaida}`
    console.log(`${viagem.name} has been updated`)
  }
  /////// DELETE ///////
  function deleteviagem(viagem) {
    console.log(`${viagem.name} is going away`)
    const viagemLi = document.querySelector(`[data-id="${viagem.id}"]`);
    const buttond = document.querySelector(`#delete-button-${viagem.id}`);
    const buttonu = document.querySelector(`#update-button-${viagem.id}`);
    return fetch(`http://localhost:3000/viagem/${viagem.id}`, {
      method: "DELETE"
    })
      .then(response => response.json())
      .then(() => {
        viagemLi.remove();
        buttond.remove()
        buttonu.remove()
      })
      .then(console.log(`${viagem.name} is gone`))
  }
})