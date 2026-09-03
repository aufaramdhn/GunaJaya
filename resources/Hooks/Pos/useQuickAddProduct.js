import { useForm, usePage } from "@inertiajs/react";

export const useQuickAddProduct = (onSuccess) => {
    const { auth } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            name: "",
            sell_price: "",
            buy_price: "",
        });

    const handleChange = (e) => setData(e.target.name, e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();

        // For staff, buy price input is hidden in UI; send fallback value required by current backend validation.
        const payload = isAdmin ? data : { ...data, buy_price: 0 };

        post("/dashboard/items/quick-add", {
            data: payload,
            onSuccess: (page) => {
                onSuccess?.(page.props.flash?.item);
                reset();
            },
            onError: () => {},
        });
    };

    return {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
        reset,
        clearErrors,
    };
};
