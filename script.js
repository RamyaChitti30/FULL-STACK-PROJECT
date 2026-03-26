let transactions = JSON.parse(localStorage.getItem('my_finances')) || [];
let myChart;

function showPage(p) {
    document.getElementById('main-view').style.display = p === 'main' ? 'block' : 'none';
    document.getElementById('history-view').style.display = p === 'history' ? 'block' : 'none';
}

// 1. Logic for adding Income (Positive)
document.getElementById('income-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = parseFloat(document.getElementById('inc-amount').value);
    addTx(document.getElementById('inc-text').value, val);
    e.target.reset();
});

// 2. Logic for adding Expense (Negative - done automatically)
document.getElementById('expense-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = parseFloat(document.getElementById('exp-amount').value);
    addTx(document.getElementById('exp-text').value, -Math.abs(val)); // Force negative
    e.target.reset();
});

function addTx(text, amount) {
    transactions.push({ id: Date.now(), text, amount });
    saveAndRefresh();
}

function deleteTx(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('my_finances', JSON.stringify(transactions));
    updateUI();
}

function updateUI() {
    const incList = document.getElementById('income-list');
    const expList = document.getElementById('expense-list');
    incList.innerHTML = ''; expList.innerHTML = '';
    
    let total = 0, iSum = 0, eSum = 0;

    transactions.forEach(t => {
        const li = document.createElement('li');
        li.innerHTML = `${t.text} <span>$${Math.abs(t.amount)}</span> <button class="del-btn" onclick="deleteTx(${t.id})">x</button>`;
        
        if (t.amount > 0) {
            incList.appendChild(li);
            iSum += t.amount;
        } else {
            expList.appendChild(li);
            eSum += Math.abs(t.amount);
        }
        total += t.amount;
    });

    document.getElementById('balance').innerText = `$${total.toFixed(2)}`;
    updateChart(iSum, eSum);
}

function updateChart(inc, exp) {
    const ctx = document.getElementById('financeChart').getContext('2d');
    if (myChart) myChart.destroy();
    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Income', 'Expenses'],
            datasets: [{ data: [inc, exp], backgroundColor: ['#4ade80', '#fb7185'] }]
        },
        options: { plugins: { legend: { display: false } } }
    });
}

updateUI();