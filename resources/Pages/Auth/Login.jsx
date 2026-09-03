import { Head } from "@inertiajs/react";
import AuthLayout from "@/Components/Layouts/AuthLayout";
import LoginForm from "@/Components/Fragments/Auth/Form/LoginForm";

function Login() {
    return (
        <>
            <Head title="Login" />
            <LoginForm />
        </>
    );
}

Login.layout = [AuthLayout];

export default Login;
