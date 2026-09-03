import { useForm } from "@inertiajs/react";

export const useCreateCategory = (onSuccess) => {
    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            name: "",
        });

    const handleChange = (e) => setData("name", e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/dashboard/categories", {
            onSuccess: () => {
                reset();
                onSuccess?.();
            },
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
