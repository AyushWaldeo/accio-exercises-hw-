// Create a state variable balance with an initial value of 5000. 
const balance=5000;
// When Deposit is clicked, increase the balance by 500.
const clickDeposit=document.getElementById("depositBtn");
clickDeposit.addEventListener('click',function(){
    balance+=500;
    document.getElementById("balanceDisplay").textContent=balance;
});

// When Withdraw is clicked, decrease the balance by 500.

const clickWithdraw=document.getElementById("withdrawBtn");
clickWithdraw.addEventListener('click',function(){
    balance-=500;
    document.getElementById("balanceDisplay").textContent=balance;
});

// Print the updated balance in the console after each transaction.
clickDeposit.addEventListener('click', function() {
    console.log("Updated balance after deposit: " + balance);
});

clickWithdraw.addEventListener('click', function() {
    console.log("Updated balance after withdrawal: " + balance);
});

// Do not allow the balance to become negative.

clickWithdraw.addEventListener('click', function() {
    if(balance < 0) {
        alert("Insufficient funds! Balance cannot be negative.");
        balance += 500;
    }
});
