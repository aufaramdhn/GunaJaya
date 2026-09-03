// Utils/formatters.js
export const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(amount);

export const formatNumber = (num) => new Intl.NumberFormat("id-ID").format(num);

export const formatDateTime = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("id-ID", {
        dateStyle: "short",
        timeStyle: "medium",
    }).format(date);
};
