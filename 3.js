let username="Vith";
let balance=100;
let withdraw=50;
if(withdraw<=0){
    console.log("Invalid amount. Please enter a positive number");
}
if(withdraw>0&&balance<withdraw){
    console.log("Insufficient funds.”");
}
if(withdraw>0&&balance>withdraw){
    balance-=withdraw;
    console.log("Withdrawal successful!");
    console.log("the updated balnce is:");
    console.log(balance);
}