import { useForm } from "@inertiajs/react";
import { useEffect } from "react";

export const useEditCategory = (category, onSuccess) => {
    const { data, setData, put, processing, errors, reset, clearErrors } =
        useForm({
            name: category?.name || "",
        });

    useEffect(() => {
        if (category) {
            setData("name", category.name);
        }
    }, [category]);

    const handleChange = (e) => setData("name", e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/dashboard/categories/${category.id}`, {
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
