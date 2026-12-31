export default function getFormattedPrice(price) {

    // Check whether price is null or undefined
    if (price == null) {
        return "N/A";
    }

    const priceInNumber = Number(price);

    // Check whether price is a valid number
    if (isNaN(priceInNumber)) {
        return "N/A";
    } else {
        return "LKR " + priceInNumber.toLocaleString("en-LK");
    }
}