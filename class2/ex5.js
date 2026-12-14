let totalExpences = 0;

// 2. Select the input, total display and both buttons.

const addBtn=document.getElementById("addBtn");
const resetBtn=document.getElementById("resetBtn");
const input=document.getElementById("expenseInput");
const dTotal=document.getElementById("total");

// When Add Expense is clicked, add the entered amount to totalExpense.

addBtn.addEventListener('click',function(){
    const expenseAmount=parseFloat(input.value);
    console.log("Expense Amount: " + expenseAmount);
    totalExpences += expenseAmount;
    if(isNaN(expenseAmount) || expenseAmount < 0) {
        alert("Please enter a valid expense amount.");
        totalExpences -= expenseAmount;
    }
    dTotal.textContent = totalExpences.toFixed(2);
});

// When Reset Expenses is clicked, set totalExpense back to 0.

resetBtn.addEventListener('click',function(){
    totalExpences = 0;
    dTotal.textContent = totalExpences.toFixed(2);

});




