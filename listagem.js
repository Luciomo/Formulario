// Lê os cadastros do localStorage e renderiza na tabela com ações (editar/remover)
function renderListagem() {
    const key = 'cadastros'; // Chave usada no LocalStorage
    const list = JSON.parse(localStorage.getItem(key)) || []; // Lê os cadastros do LocalStorage
    const tbody = document.querySelector('.js-list-body'); // Corpo da tabela
    if (!tbody) return; 
    tbody.innerHTML = '';
    list.forEach(item => {
        const tr = document.createElement('tr');

        const tdName = document.createElement('td');
        tdName.textContent = item.name || '';

        const tdBirth = document.createElement('td'); //Botão Data de Nascimento
        tdBirth.textContent = item.birth ? new Date(item.birth).toLocaleDateString() : '';

        const tdActions = document.createElement('td');

        const editBtn = document.createElement('button'); //Botão Editar registro
        editBtn.type = 'button';
        editBtn.textContent = 'Editar';
        editBtn.className = 'btn-edit';
        editBtn.addEventListener('click', () => window.editCadastro(item.id)); // Chama função global para editar

        const delBtn = document.createElement('button'); //Botão Remover registro
        delBtn.type = 'button';
        delBtn.textContent = 'Remover';
        delBtn.className = 'btn-delete';
        delBtn.addEventListener('click', () => window.deleteCadastro(item.id));

        tdActions.appendChild(editBtn);
        tdActions.appendChild(document.createTextNode(' '));
        tdActions.appendChild(delBtn);

        tr.appendChild(tdName);
        tr.appendChild(tdBirth);
        tr.appendChild(tdActions);

        tbody.appendChild(tr);
    });
}

document.addEventListener('DOMContentLoaded', renderListagem);
