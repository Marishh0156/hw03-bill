// გადასახდელი ქვითარი

const billText = "160";
const bill = Number(billText);
const friends = 3;

//მეგობრის რაოდენობის გამოთვლა ლუწია თუ კენტი
const isEven =friends % 2 ===0;

// ნაშთის გამოთვლა
const remainder = bill % friends;

//საფულეში თანხის რაოდენობა
const wallet = 60;

//თითოეული მეგობრის გადასახდელი თანხა
const shareBill = bill / friends;

console.log ("Total Bill:" ,bill);
console.log ("Number of Friends:",friends);
console.log ("Remainder:",remainder);
console.log ("Wallet Amount:",wallet);
console.log ("Share bill for each friend:", shareBill);

//პირობის შემოწმება
const canPay = wallet >= shareBill && bill > 0;
console.log ("Can Pay" ,canPay);


//Number ("ten")-ით შემოწმება
console.log ("Number (ten):", Number ("ten"));//აბრუნებს NaN-ს ."ten" ვერ აღიქვა რიცხვად, რადგან არის სტრინგი.
