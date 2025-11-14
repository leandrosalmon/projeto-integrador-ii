const form = document.getElementById('userForm');
const userList = document.getElementById('userList');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
    });

    const data = await response.json();
    alert(data.message);
    form.reset();
    loadUsers();
});

async function loadUsers() {
    const response = await fetch('http://localhost:3000/users');
    const users = await response.json();

    userList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `${user.id} - ${user.name} (${user.email})`;
        userList.appendChild(li);
    });
}

loadUsers();