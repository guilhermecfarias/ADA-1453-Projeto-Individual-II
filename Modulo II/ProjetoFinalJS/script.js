document.addEventListener("DOMContentLoaded", ()=>{
  
  let tarefas = [];
  let idTarefa = 0;

  const corpoTabela = document.getElementById("corpo-tabela");
  const nomeTarefa = document.getElementById("o-que-fazer");
  const dataTarefa = document.getElementById("quando-fazer");
  const statusTarefa = document.getElementById("form-tarefa").querySelector('[name="status-tarefa"]');


  function montaTabela (tarefas){    

    let tabela = "";

    tarefas.forEach(tarefa => {
      tabela +=`
      <tr id="${tarefa.id}">
        <td>${tarefa.id}</td>
        <td>${tarefa.nome}</td>
        <td>${tarefa.data}</td>
        <td>${tarefa.status}</td>
        <td><a href="#" class="editar">Editar</a></td>
        <td><a href="#" class="remover">Remover</a></td>
      </tr>
      `
    });

    corpoTabela.innerHTML = tabela;
  }


  function adicionaTarefa(nome, data, status){
    
      tarefa = {
        id: idTarefa++,
        nome: nome,
        data: data,
        status: status,
      }
      tarefas.push(tarefa);
    // console.log(tarefas);
    return tarefas;

  }

  function removeTarefa(idTarefa){
    // alert(idTarefa);
    return tarefas.filter( t => t.id != idTarefa);
  }

  document.getElementById("botao-salvar").addEventListener("click", function(event){
    event.preventDefault();
    tarefas = adicionaTarefa(nomeTarefa.value, dataTarefa.value, statusTarefa.value);
    montaTabela(tarefas);
    document.getElementById("form-tarefa").reset();
  });

  corpoTabela.addEventListener("click", function (e) {

    e.preventDefault();
    const linha = e.target.closest("tr"); 

    if (e.target.classList.contains("remover")) {  

      tarefas = removeTarefa(linha.id);
      montaTabela(tarefas);

    }else if (e.target.classList.contains("editar")){

     const tar = tarefas.find(t => t.id == linha.id);
     document.getElementById("o-que-fazer").value = tar.nome;
     document.getElementById("quando-fazer").value = tar.data;
    }
  });  
});
