 let records = [];

    function addRecord() {
        const name = document.getElementById("itemName").value;
        const amount = parseFloat(document.getElementById("amount").value);
        const type = document.getElementById("type").value;

        if (name === "" || isNaN(amount)) {
            alert("Please enter valid data");
            return;
        }

        const record = { name, amount, type };
        records.push(record);
        displayRecords();
        clearFields();
    }

    function displayRecords() {
        const tableBody = document.getElementById("tableBody");
        tableBody.innerHTML = "";

        let totalExpense = 0;
        let totalPurchase = 0;
        let totalSales = 0;

        records.forEach((rec, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${rec.name}</td>
                <td>${rec.type}</td>
                <td>${rec.amount}</td>
                <td><button onclick="deleteRecord(${index})">Delete</button></td>
            `;
            tableBody.appendChild(row);

            if (rec.type === "expense") totalExpense += rec.amount;
            if (rec.type === "purchase") totalPurchase += rec.amount;
            if (rec.type === "sale") totalSales += rec.amount;
        });

        const profitLoss = totalSales - (totalExpense + totalPurchase);

        document.getElementById("totalExpense").textContent = totalExpense;
        document.getElementById("totalPurchase").textContent = totalPurchase;
        document.getElementById("totalSales").textContent = totalSales;

        const profitLossElement = document.getElementById("profitLoss");
        profitLossElement.textContent = profitLoss;

        if (profitLoss >= 0) {
            profitLossElement.className = "profit";
        } else {
            profitLossElement.className = "loss";
        }
    }

    function deleteRecord(index) {
        records.splice(index, 1);
        displayRecords();
    }

    function clearFields() {
        document.getElementById("itemName").value = "";
        document.getElementById("amount").value = "";
    }