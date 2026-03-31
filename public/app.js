
if (!window.location.pathname.includes('login.html') && localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
}

let cryptoData = []; 
let currentServer = "";

async function fetchFinanceData() {
    try {
        const response = await fetch('/api/finance');
        const result = await response.json();

        
        console.log("Server Response:", result);

        if (result && result.data) {
            cryptoData = result.data; 
            currentServer = result.server;
            updateUI(cryptoData, currentServer);
        }
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

function updateUI(data, serverName) {
    const tbody = document.getElementById('dataBody');
    if (!tbody) return;

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No data found</td></tr>';
        return;
    }

    tbody.innerHTML = data.map(coin => `
        <tr>
            <td>${coin.name}</td>
            <td>${coin.symbol}</td>
            <td>$${coin.price}</td>
            <td>${coin.change}</td>
            <td>${coin.marketCap}</td>
        </tr>
    `).join('');

    let serverBanner = document.getElementById('serverBanner');
    if (serverBanner && (serverName || currentServer)) {
        serverBanner.innerText = `Active Server: ${serverName || currentServer}`;
    }
}


document.querySelector('input[placeholder*="Search"]').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = cryptoData.filter(coin => 
        coin.name.toLowerCase().includes(searchTerm) || 
        coin.symbol.toLowerCase().includes(searchTerm)
    );
    updateUI(filtered);
});


document.getElementById('sortSelect').addEventListener('change', (e) => {
    const sortValue = e.target.value;
    let sorted = [...cryptoData];

    if (sortValue === "priceAsc") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortValue === "priceDesc") {
        sorted.sort((a, b) => b.price - a.price);
    }
    updateUI(sorted);
});

document.addEventListener('DOMContentLoaded', fetchFinanceData);