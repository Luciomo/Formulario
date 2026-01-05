// Cadastro de pessoas
const form = document.getElementById('cadastroForm');
const messages = document.querySelector('.js-messages');
let editingId = null;

function getCadastros() {
    const key = 'cadastros'; // Chave usada no LocalStorage
    const list = JSON.parse(localStorage.getItem(key)) || []; // Lê os cadastros do LocalStorage
    // Migrar itens sem id para ids únicos
    let changed = false; 
    list.forEach(item => {
        if (!item.id) {
            // Gera um id único simples
            item.id = Date.now().toString() + Math.random().toString(36).slice(2);
            changed = true;
        }
    });
    // Salva de volta se houve mudanças
    if (changed) localStorage.setItem(key, JSON.stringify(list));
    return list;
}

// Salva a lista de cadastros no LocalStorage
function setCadastros(list) {
    localStorage.setItem('cadastros', JSON.stringify(list));
}

function addCadastro(data) { //Adiciona novo cadastro
    data.id = Date.now().toString();
    const list = getCadastros();
    list.push(data);
    setCadastros(list);
    return data.id;
}

function updateCadastro(id, newData) { //Atualiza cadastro existente
    const list = getCadastros();
    const idx = list.findIndex(i => i.id === id);
    if (idx > -1) {
        list[idx] = { ...list[idx], ...newData };
        setCadastros(list);
        return true;
    }
    return false;
}

function removeCadastro(id) { //Remove cadastro existente
    const list = getCadastros();
    const newList = list.filter(i => i.id !== id);
    setCadastros(newList);
}

// Funções globais para edição e remoção
window.editCadastro = function(id) {
    const list = getCadastros();
    const item = list.find(i => i.id === id);
    if (!item) return;
    form.querySelector('#name').value = item.name || '';
    form.querySelector('#birth-date').value = item.birth || '';
    editingId = id;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = 'Salvar alterações';
    form.querySelector('#name').focus();
}

window.deleteCadastro = function(id) {
    if (!confirm('Deseja remover este cadastro?')) return;
    removeCadastro(id);
    if (typeof renderListagem === 'function') renderListagem();
}

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = form.querySelector('#name').value.trim();
        const birth = form.querySelector('#birth-date').value;

        const entry = { name, birth };

        if (editingId) {
            updateCadastro(editingId, entry);
            if (messages) {
                messages.textContent = 'Cadastro atualizado com sucesso!';
                messages.classList.add('show');
                setTimeout(() => messages.classList.remove('show'), 3000);
            }
            editingId = null;
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.textContent = 'Salvar';
        } else {
            addCadastro(entry);
            if (messages) {
                messages.textContent = 'Cadastro salvo com sucesso!';
                messages.classList.add('show');
                setTimeout(() => messages.classList.remove('show'), 3000);
            }
        }

        form.reset();
        if (typeof renderListagem === 'function') renderListagem();
    });
} else {
    console.warn('Formulário #cadastroForm não encontrado no DOM.');
} 


