import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useLogin = () => {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        username: "",
        password: "",
        remember: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    const toggleShowPassword = () => setShowPassword((prev) => !prev);

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/login", {
            onSuccess: () => {
                // Forces session/UI sync on hosting environments where Inertia redirect can be delayed.
                window.location.reload();
            },
            onError: () => {
                reset("password");
            },
        });
    };

    return {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
        showPassword,
        toggleShowPassword,
    };
};
