const fetchBtn = document.getElementById('fetch-btn');
const statusDiv = document.getElementById('status');
const outputDiv = document.getElementById('output');

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const isSuccess = Math.random() > 0.1;

            if (isSuccess) {
                const data = {
                    id: Math.floor(Math.random() * 1000),
                    name: 'Sample Data',
                    timestamp: new Date().toLocaleString(),
                    message: 'Data fetched successfully'
                };
                resolve(data);
            } else {
                reject(new Error('Network error: Unable to fetch data'));
            }
        }, 2000);
    });
}

async function handleFetchData() {
    try {
        fetchBtn.disabled = true;

        statusDiv.className = 'loading';
        statusDiv.innerHTML = `
                    <div class="spinner"></div>
                    <p>Fetching data... Please wait</p>
                `;

        outputDiv.innerHTML = '';

        const data = await fetchData();

        statusDiv.className = 'success';
        statusDiv.innerHTML = `
                    <strong>✓ Data fetched successfully!</strong>
                `;

        outputDiv.innerHTML = `
                    <h3>Fetched Data:</h3>
                    <p><strong>ID:</strong> ${data.id}</p>
                    <p><strong>Name:</strong> ${data.name}</p>
                    <p><strong>Timestamp:</strong> ${data.timestamp}</p>
                    <p><strong>Message:</strong> ${data.message}</p>
                `;

    } catch (error) {
        statusDiv.className = 'error';
        statusDiv.innerHTML = `
                    <strong>✗ Error occurred!</strong>
                    <p>${error.message}</p>
                `;

        outputDiv.innerHTML = `
                    <p style="color: #721c24;">
                        <strong>Error Details:</strong> ${error.message}
                    </p>
                    <p>Please try again.</p>
                `;

        console.error('Fetch error:', error);

    } finally {
        fetchBtn.disabled = false;
    }
}

fetchBtn.addEventListener('click', handleFetchData);