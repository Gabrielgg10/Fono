// Dados dos pacientes (armazenados em localStorage)
let patients = JSON.parse(localStorage.getItem('patients')) || [];
let currentEditingId = null;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadPatients();
    setUserName();
});

// Definir nome do usuário
function setUserName() {
    const userName = localStorage.getItem('userName') || 'Usuário';
    document.getElementById('userName').textContent = userName;
}

// Formatar data para exibição
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('pt-BR');
}

// Carregar e exibir pacientes
function loadPatients() {
    const grid = document.getElementById('patientsGrid');
    const emptyState = document.getElementById('emptyState');

    grid.innerHTML = '';

    if (patients.length === 0) {
        emptyState.classList.add('show');
        return;
    }

    emptyState.classList.remove('show');

    patients.forEach(patient => {
        const card = createPatientCard(patient);
        grid.appendChild(card);
    });
}

// Criar card do paciente
function createPatientCard(patient) {
    const card = document.createElement('div');
    card.className = 'patient-card';
    card.innerHTML = `
        <div class="patient-card-header">
            <div class="patient-card-title">${patient.name}</div>
            <div class="patient-card-subtitle">${patient.age} anos • HD: ${patient.hd}</div>
        </div>
        <div class="patient-card-body">
            <p class="patient-info"><strong>Data de Nascimento:</strong> ${formatDate(patient.birthDate)}</p>
            <p class="patient-info"><strong>Pai:</strong> ${patient.fatherName}</p>
            <p class="patient-info"><strong>Mãe:</strong> ${patient.motherName}</p>
            <p class="patient-info"><strong>Dia:</strong> ${patient.weekDay}</p>
            <p class="patient-description">${patient.description}</p>
        </div>
        <div class="patient-card-footer">
            <button class="btn-secondary btn-edit" onclick="openEditModal(${patient.id})">
                ✏️ Editar
            </button>
            <button class="btn-secondary btn-delete" onclick="deletePatient(${patient.id})">
                🗑️ Remover
            </button>
        </div>
    `;
    return card;
}

// Abrir modal de novo paciente
function openModal() {
    document.getElementById('patientForm').reset();
    document.getElementById('patientModal').classList.add('show');
}

// Fechar modal de novo paciente
function closeModal() {
    document.getElementById('patientModal').classList.remove('show');
}

// Abrir modal de edição
function openEditModal(id) {
    const patient = patients.find(p => p.id === id);
    if (!patient) return;

    currentEditingId = id;
    document.getElementById('editName').value = patient.name;
    document.getElementById('editAge').value = patient.age;
    document.getElementById('editBirthDate').value = patient.birthDate;
    document.getElementById('editHd').value = patient.hd;
    document.getElementById('editFatherName').value = patient.fatherName;
    document.getElementById('editMotherName').value = patient.motherName;
    document.getElementById('editWeekDay').value = patient.weekDay;
    document.getElementById('editDescription').value = patient.description;
    document.getElementById('editModal').classList.add('show');
}

// Fechar modal de edição
function closeEditModal() {
    document.getElementById('editModal').classList.remove('show');
    currentEditingId = null;
}

// Submeter formulário de novo paciente
function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const age = parseInt(document.getElementById('age').value);
    const birthDate = document.getElementById('birthDate').value.trim();
    const hd = document.getElementById('hd').value.trim();
    const fatherName = document.getElementById('fatherName').value.trim();
    const motherName = document.getElementById('motherName').value.trim();
    const weekDay = document.getElementById('weekDay').value.trim();
    const description = document.getElementById('description').value.trim();

    // Validação
    if (!name || !age || !birthDate || !hd || !fatherName || !motherName || !weekDay || !description) {
        showToast('Por favor, preencha todos os campos!', 'error');
        return;
    }

    if (age < 1) {
        showToast('A idade deve ser um número positivo!', 'error');
        return;
    }

    // Criar novo paciente
    const newPatient = {
        id: Date.now(),
        name,
        age,
        birthDate,
        hd,
        fatherName,
        motherName,
        weekDay,
        description,
        createdAt: new Date().toISOString()
    };

    patients.push(newPatient);
    savePatients();
    loadPatients();
    closeModal();
    showToast('Paciente cadastrado com sucesso!', 'success');
}

// Submeter formulário de edição
function handleEditSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('editName').value.trim();
    const age = parseInt(document.getElementById('editAge').value);
    const birthDate = document.getElementById('editBirthDate').value.trim();
    const hd = document.getElementById('editHd').value.trim();
    const fatherName = document.getElementById('editFatherName').value.trim();
    const motherName = document.getElementById('editMotherName').value.trim();
    const weekDay = document.getElementById('editWeekDay').value.trim();
    const description = document.getElementById('editDescription').value.trim();

    // Validação
    if (!name || !age || !birthDate || !hd || !fatherName || !motherName || !weekDay || !description) {
        showToast('Por favor, preencha todos os campos!', 'error');
        return;
    }

    if (age < 1) {
        showToast('A idade deve ser um número positivo!', 'error');
        return;
    }

    // Atualizar paciente
    const patient = patients.find(p => p.id === currentEditingId);
    if (patient) {
        patient.name = name;
        patient.age = age;
        patient.birthDate = birthDate;
        patient.hd = hd;
        patient.fatherName = fatherName;
        patient.motherName = motherName;
        patient.weekDay = weekDay;
        patient.description = description;
        patient.updatedAt = new Date().toISOString();

        savePatients();
        loadPatients();
        closeEditModal();
        showToast('Paciente atualizado com sucesso!', 'success');
    }
}

// Deletar paciente
function deletePatient(id) {
    if (confirm('Tem certeza que deseja remover este paciente?')) {
        patients = patients.filter(p => p.id !== id);
        savePatients();
        loadPatients();
        showToast('Paciente removido com sucesso!', 'success');
    }
}

// Salvar pacientes no localStorage
function savePatients() {
    localStorage.setItem('patients', JSON.stringify(patients));
}

// Mostrar notificação toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Logout
function logout() {
    if (confirm('Tem certeza que deseja sair?')) {
        localStorage.removeItem('userName');
        window.location.href = 'login.html';
    }
}

// Fechar modal ao clicar fora
document.addEventListener('click', (e) => {
    const modal = document.getElementById('patientModal');
    const editModal = document.getElementById('editModal');

    if (e.target === modal) {
        closeModal();
    }
    if (e.target === editModal) {
        closeEditModal();
    }
});

// Fechar modal com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeEditModal();
    }
});
