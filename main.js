
console.log("       BUNABOX ORDERS");

function message(name = "customer") {
    console.log("hello", name, "welcome to bunabox!");
}

message("meles");
message();

const shopInformation = {
    shopName: "BunaBox",
    location: {  city: "Addis Ababa",  country: "Ethiopia" },
    owner: "Meles Molla"
};
const customer = [ 
    {
        orderId: "001",
        customerName: "Abebe Bekele",
        itemName: "Buna Coffee",
        quantity: 2,
        pricePerItem: 40,
        paymentStatus: "Paid",
        note: null, },

    {    orderId: "002",
        customerName: "Mekdes Tadesse",
        itemName: "Tea",
        quantity: 1,
        pricePerItem: 30,
        paymentStatus: "Pending",
        note: "excellent"},

    {
        orderId: "003",
        customerName: "Yohannes Tadesse",
        itemName: "Milk",
        quantity: 2,
        pricePerItem: 50,
        paymentStatus: "Paid",
        note: "good"},
    {
        orderId: "004",
        customerName: "Meron Bayu",
        itemName: "Juice",
        quantity: 4,
        pricePerItem: 40,
        paymentStatus: "Pending",
        note: "excellent"
    },

    {   orderId: "005",
        customerName: "Belayneh Yeheyis",
        itemName: "Macchiato",
        quantity: 1,
        pricePerItem: 35,
        paymentStatus: "Paid",
        note: "bad"},

    {   orderId: "006",
        customerName: "Selam Abebe",
        itemName: "Cake",
        quantity: 1,
        pricePerItem: "50",
        paymentStatus: "Paid",
        note: null}];
function calculateTotal() {
    const orderTotals = customer.map(order => ({
        ...order,
        totalPrice: order.quantity * order.pricePerItem
    }));

    return orderTotals;
    
}

customer.push({
    orderId: "007",
    customerName: "eyasu desse",
    itemName: "Juice",
    quantity: 2,
    pricePerItem: 40,
    paymentStatus: "Pending",
    note: null,
});

const orderTotals = calculateTotal();

function displayShopInformation() {

    const { shopName, owner } = shopInformation;
    const { city, country } = shopInformation.location;

    console.log(`Shop: ${shopName}`);
    console.log(`Owner: ${owner}`);
    console.log(`Location: ${city}, ${country}`);

}

displayShopInformation();
console.log("CUSTOMER ORDERS");
console.log(
       "orderId", "customerName",  "itemName",  "quantity",  "totalPrice",  "paymentStatus",
    );

customer.forEach((order, index) => {

    console.log(
        order.orderId,
        order.customerName,
        order.itemName,
        order.quantity,
        orderTotals[index].totalPrice,
        order.paymentStatus,
    );

});
console.log("ORDER SUMMARY");

const totalOrders = function (callback) {
    callback(orderTotals.length);
};

totalOrders(function (total) {
    console.log("Total orders:", total);
});
const paid = orderTotals.filter(order => order.paymentStatus === "Paid");
const pending = orderTotals.filter(order => order.paymentStatus === "Pending");

console.log("Total paid orders:", paid.length);
console.log("Total pending orders:", pending.length);
for (let i = 0; i < orderTotals.length; i++) {

    if (orderTotals[i].paymentStatus === "Paid") {

        console.log(orderTotals[i].customerName, "payment completed");

    } else {

        console.log(orderTotals[i].customerName, "payment pending");

    }

;}
const totalRevenue = paid.reduce((total, order) => {

    return total + order.totalPrice;

}, 0)


console.log("Total revenue:", totalRevenue, "ETB");
let outstandingAmount = 0;

function outstanding() {


    for (let i = 0; i < orderTotals.length; i++) {

        if (orderTotals[i].paymentStatus === "Pending") {

            outstandingAmount += orderTotals[i].totalPrice;

        }

    }

    console.log("Outstanding amount:", outstandingAmount, "ETB");

}

outstanding();

orderTotals.forEach(element => {
    console.log(element.itemName)
    
});
const selectedItem = "Juice";

const findItems = orderTotals.find(order =>
    order.itemName.toLowerCase() === selectedItem.toLowerCase()
);

console.log("ORDERS BY ITEM:", selectedItem);

console.log(
    findItems.customerName,
    findItems.itemName,
    findItems.totalPrice,
    "ETB"
);
function checkPaymentStatus(status) {

    switch (status) {

        case "Paid":console.log("Payment completed successfully");
            break;
        case "Pending": console.log("Payment is still pending");
            break;
        default:
            console.log("Unknown payment status");

    }

}

orderTotals.forEach(order => {

    console.log(order.customerName); checkPaymentStatus(order.paymentStatus);

});

let orderValue = 0;

for (let i = 0; i < orderTotals.length; i++) {

    orderValue += orderTotals[i].totalPrice;

}

console.log("Total order value:", orderValue, "ETB");

console.log(
    "Average order value:",
    orderValue / orderTotals.length,"ETB"
);

let mostExpensive = orderTotals[0];

for (let i = 0; i < orderTotals.length; i++) {

    if (orderTotals[i].totalPrice > mostExpensive.totalPrice) 
        { mostExpensive = orderTotals[i]; }
}

console.log("The most expensive order:", mostExpensive);

for (let i = 0; i < orderTotals.length; i++) {

    console.log(orderTotals[i].itemName);

}

const searchCustomer = orderTotals.filter(
    customer => customer.customerName.toLowerCase() === "belayneh yeheyis"
);

console.log("CUSTOMER SEARCH");
console.log(searchCustomer);

console.log("PAID ORDERS");
console.log(paid);

for (let i = 0; i < orderTotals.length; i++) {

    if ( orderTotals[i].paymentStatus === "Paid" &&  orderTotals[i].totalPrice >= 50
    ) 
    { console.log(orderTotals[i].customerName);}
}

customer.forEach(order => {

    if (Boolean(order.note)==true) {
console.log(  order.customerName, "note:",order.note?.toUpperCase()  );
} else {console.log( order.customerName, "note is not available" );}});

orderTotals.forEach(order => {
    const status = order.paymentStatus === "Paid"
        ? "Payment completed" : "Payment pending";

    console.log(order.customerName, status);

});
const convertedPrice = Number(customer[5].pricePerItem);

console.log("Converted price:", convertedPrice);
console.log("Data type:", typeof convertedPrice);
const updatedOrder = {
    ...customer[1],
    paymentStatus: "Paid"
};
console.log("Original order:", customer[1].paymentStatus);
console.log("Updated order:", updatedOrder.paymentStatus);
const objectToJSON = JSON.stringify(customer);
console.log(objectToJSON);
console.log(typeof objectToJSON);
const jsonToObject = JSON.parse(objectToJSON);
console.log(jsonToObject[2]);
console.log("       BUNABOX DAILY REPORT");
console.log("Shop:", shopInformation.shopName);
console.log("Owner:", shopInformation.owner);
console.log("Total orders:", orderTotals.length);
console.log("Paid orders:", paid.length);
console.log("Pending orders:", pending.length);
console.log("Revenue collected:", totalRevenue, "ETB");
console.log("Total order value:", orderValue, "ETB");
console.log("Average order value:",(orderValue / orderTotals.length), "ETB");
//Extra Challenges
let mostcheap =  orderTotals[0];

for (let i = 0; i <  orderTotals.length; i++) {

    if ( orderTotals[i].totalPrice < mostcheap.totalPrice) {
        mostcheap =  orderTotals[i];
    }
}

console.log("The cheapest order:", mostcheap);
function discountPrice(price, discount = 10) {

    const discountPrice = price - (price * discount / 100);

    return discountPrice;
}

console.log("10% discount of coffee:", discountPrice(40));
console.log("20% discount of coffee:", discountPrice(40, 20));

const paidorders =  orderTotals.filter(
    order => order.paymentStatus === "Paid"
);

const pendingOrders =  orderTotals.filter(
    order => order.paymentStatus === "Pending"
);
const ordersByPaymentStatus = {
    Paid: paidorders,
    Pending: pendingOrders
};

console.log("ORDERS GROUPED BY PAYMENT:", ordersByPaymentStatus);

let additionalrevenue = 0;

for (let i = 0; i <  orderTotals.length; i++) {

    if ( orderTotals[i].paymentStatus === "Pending") {
        additionalrevenue +=  orderTotals[i].totalPrice;
    }
}

console.log(
    "Additional revenue would be collected if all pending orders were paid:",
    additionalrevenue,
    "ETB"
);