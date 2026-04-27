const orders = [
  { user: "Ali", amount: 100 },
  { user: "Ali", amount: 200 },
  { user: "Ahmed", amount: 300 }
];

function MergeOrders(orders) {
    return orders.reduce((acc, item) => {
        const existing = acc.find(order => order.user === item.user);
        if (existing) {
            existing.amount += item.amount;
        } else {
            acc.push({ user: item.user, amount: item.amount });
        }
        return acc;
    }, []);
}

const mergedOrders = MergeOrders(orders);
console.log(mergedOrders);