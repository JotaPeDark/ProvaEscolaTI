document.addEventListener("DOMContentLoaded", () => {
  const vList = document.getElementById('viagens-list');
  const vForm = document.getElementById('create-viagem');
  const dSelect = document.getElementById('destinos-select');

  fetch('http://localhost:3000/destino')
    .then(r => r.json())
    .then(d => d.forEach(d => {
      const o = document.createElement('option');
      o.value = d._id;
      o.textContent = d.nome;
      dSelect.appendChild(o);
    }));

  fetch('http://localhost:3000/viagem')
    .then(r => r.json())
    .then(v => v.forEach(exibirViagem));

  vForm.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const destinos = Array.from(dSelect.selectedOptions).map(o => o.value);

    fetch('http://localhost:3000/viagem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: fd.get('nome'),dataSaida: fd.get('dataSaida'),dataChegada: fd.get('dataChegada'),valor: parseFloat(fd.get('valor')),destinos: destinos
      })
    })
      .then(r => r.json())
      .then(v => {
        exibirViagem(v);
        e.target.reset();
      });
  });

  function exibirViagem(v) {
    const li = document.createElement('li');
    li.dataset.id = v._id;
    const destinos = v.destinos && v.destinos.length > 0 ?
      v.destinos.map(d => d.nome).join(', ') : 'Nenhum destino';

    li.innerHTML = `<strong>${v.nome}</strong> - Saída: ${v.dataSaida} - Chegada: ${v.dataChegada} - 
            Valor: R$ ${v.valor.toFixed(2)}<br>Destinos: ${destinos}
            <button onclick="excluirViagem('${v._id}')">Excluir</button><hr>`;

    vList.appendChild(li);
  }

  window.excluirViagem = id => {
    fetch(`http://localhost:3000/viagem/${id}`, { method: 'DELETE' })
      .then(() => {
        const item = document.querySelector(`li[data-id="${id}"]`);
        if (item) item.remove();
      });
  };
});