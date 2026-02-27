const table = (() => {
    let items = [];
    return (item) => {
        items.push(item)
        return items
    }
})()

let orders = table("Mutton Soup");
orders = (table("Chicken Tandoori"));
orders = (table("Prawns Fry Biriyani"));

console.log(orders);

