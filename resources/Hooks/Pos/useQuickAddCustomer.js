import { useForm } from "@inertiajs/react";
import { useState } from "react";

export const useQuickAddCustomer = (onCustomerSelected) => {
    const [showAddCustomerForm, setShowAddCustomerForm] = useState(false);

    const {
        data: customerData,
        setData: setCustomerData,
        post: postCustomer,
        processing: customerProcessing,
        errors: customerErrors,
        reset: resetCustomer,
        clearErrors: clearCustomerErrors,
    } = useForm({
        name: "",
        phone: "",
        address: "",
        notes: "",
    });

    const handleCustomerChange = (e) =>
        setCustomerData(e.target.name, e.target.value);

    const toggleAddCustomerForm = () => {
        setShowAddCustomerForm((prev) => !prev);
        clearCustomerErrors();
    };

    const closeAddCustomerForm = () => {
        setShowAddCustomerForm(false);
        clearCustomerErrors();
    };

    const submitNewCustomer = () => {
        postCustomer("/pos/customers/quick-add", {
            preserveScroll: true,
            onSuccess: (page) => {
                const createdCustomer = page.props.flash?.customer;
                if (createdCustomer?.id) {
                    onCustomerSelected?.(
                        String(createdCustomer.id),
                        createdCustomer,
                    );
                }

                resetCustomer();
                clearCustomerErrors();
                setShowAddCustomerForm(false);
            },
        });
    };

    return {
        showAddCustomerForm,
        customerData,
        customerProcessing,
        customerErrors,
        handleCustomerChange,
        toggleAddCustomerForm,
        closeAddCustomerForm,
        submitNewCustomer,
    };
};
