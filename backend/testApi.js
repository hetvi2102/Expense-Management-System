import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

const runTests = async () => {
    try {
        console.log("1. Registering user...");
        const registerRes = await api.post('/auth/register', {
            name: "Test User",
            email: "test@example.com",
            password: "password123"
        });
        console.log("Register response:", registerRes.data.success);
        
        console.log("2. Logging in...");
        const loginRes = await api.post('/auth/login', {
            email: "test@example.com",
            password: "password123"
        });
        const userId = loginRes.data.user._id;
        console.log("Login response:", loginRes.data.success, "UserID:", userId);

        console.log("3. Adding transaction...");
        const addTxRes = await api.post('/v1/addTransaction', {
            title: "Salary",
            amount: 5000,
            category: "Salary",
            description: "Monthly salary",
            transactionType: "income",
            date: new Date().toISOString(),
            userId: userId
        });
        console.log("Add transaction response:", addTxRes.data.success);

        console.log("4. Getting transactions...");
        const getTxRes = await api.post('/v1/getTransaction', {
            userId: userId,
            type: "all",
            frequency: "7"
        });
        const transactions = getTxRes.data.transactions;
        console.log("Get transactions response:", getTxRes.data.success, "Count:", transactions.length);
        
        if (transactions.length > 0) {
            const txId = transactions[0]._id;
            
            console.log("5. Updating transaction...");
            const updateTxRes = await api.put(`/v1/updateTransaction/${txId}`, {
                amount: 6000
            });
            console.log("Update transaction response:", updateTxRes.data.success);
            
            // Re-login to check user.transactions array sync
            const loginRes2 = await api.post('/auth/login', {
                email: "test@example.com",
                password: "password123"
            });
            const updatedUserTx = loginRes2.data.user.transactions.find(t => t._id === txId);
            console.log("Check synced transaction amount in User details:", updatedUserTx ? updatedUserTx.amount : 'Not found');

            console.log("6. Deleting transaction...");
            const delTxRes = await api.post(`/v1/deleteTransaction/${txId}`, {
                userId: userId
            });
            console.log("Delete transaction response:", delTxRes.data.success);

            // Re-login to verify deletion
            const loginRes3 = await api.post('/auth/login', {
                email: "test@example.com",
                password: "password123"
            });
            console.log("User transactions count after delete:", loginRes3.data.user.transactions.length);
        }

        console.log("All tests completed successfully!");

    } catch (error) {
        console.error("Test failed:", error.response ? error.response.data : error.message);
    }
};

runTests();
