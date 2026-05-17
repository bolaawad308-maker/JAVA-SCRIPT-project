function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
}
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';

        const taskContent = document.createElement('span');
        taskContent.textContent = taskText;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'حذف';
        deleteBtn.addEventListener('click', () => {
            taskItem.remove();
        });

        taskItem.appendChild(taskContent);
        taskItem.appendChild(deleteBtn);
        taskList.appendChild(taskItem);

        taskInput.value = '';
    }
});

taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTaskBtn.click();
    }
});

const genColorBtn = document.getElementById('genColorBtn');
const palette = document.getElementById('palette');

function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

genColorBtn.addEventListener('click', () => {
    palette.innerHTML = '';

    for (let i = 0; i < 5; i++) {
        const color = generateRandomColor();
        
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.textContent = color;

        colorBox.addEventListener('click', () => {
            navigator.clipboard.writeText(color);
            const originalText = colorBox.textContent;
            colorBox.textContent = 'تم النسخ!';
            setTimeout(() => { colorBox.textContent = originalText; }, 1000);
        });

        palette.appendChild(colorBox);
    }
});
genColorBtn.click();
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');
const overlay = document.getElementById('overlay');
const modal = document.getElementById('modal');
const tableContainer = document.getElementById('tableContainer');

function toggleModal(show) {
    if (show) {
        overlay.classList.add('active');
        modal.classList.add('active');
    } else {
        overlay.classList.remove('active');
        modal.classList.remove('active');
    }
}

openModal.addEventListener('click', () => toggleModal(true));
closeModal.addEventListener('click', () => toggleModal(false));
overlay.addEventListener('click', () => toggleModal(false));
// Setup initial table
tableContainer.innerHTML = `
    <table id="dataTable">
        <thead>
            <tr>
                <th>الاسم</th>
                <th>العمر</th>
                <th>الوظيفة</th>
            </tr>
        </thead>
        <tbody id="tableBody">
            <tr>
                <td>أحمد</td>
                <td>25</td>
                <td>مطور ويب</td>
            </tr>
            <tr>
                <td>محمد</td>
                <td>30</td>
                <td>مصمم جرافيك</td>
            </tr>
        </tbody>
    </table>
`;

const addTableDataBtn = document.getElementById('addTableDataBtn');
const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const jobInput = document.getElementById('jobInput');
const tableBody = document.getElementById('tableBody');

addTableDataBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const job = jobInput.value.trim();

    if (name !== '' && age !== '' && job !== '') {
        const row = document.createElement('tr');
        
        const tdName = document.createElement('td');
        tdName.textContent = name;
        
        const tdAge = document.createElement('td');
        tdAge.textContent = age;
        
        const tdJob = document.createElement('td');
        tdJob.textContent = job;

        row.appendChild(tdName);
        row.appendChild(tdAge);
        row.appendChild(tdJob);
        
        tableBody.appendChild(row);

        // Clear inputs
        nameInput.value = '';
        ageInput.value = '';
        jobInput.value = '';
        
        // Close modal
        toggleModal(false);
    } else {
        alert('يرجى إدخال جميع البيانات!');
    }
});
