import React, { useState, useEffect } from "react";
import { Head } from "@inertiajs/react";
import { router } from "@inertiajs/react";
import DashLayout from "@/Components/Layouts/DashLayout";
import Card from "@/Components/Elements/Common/Card";
import ProfileHeader from "@/Components/Fragments/Dashboard/Profile/Content/ProfileHeader";
import ProfileForm from "@/Components/Fragments/Dashboard/Profile/Form/ProfileForm";
import Skeleton from "@/Components/Elements/Common/Skeleton";

function ProfileSkeleton() {
    return (
        <Card className="w-full max-w-lg">
            {/* Header skeleton */}
            <Card.Header>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between w-full">
                    <div className="flex flex-col gap-2">
                        <Skeleton className="h-8 w-40" />
                        <Skeleton className="h-3 w-44" />
                    </div>
                    <Skeleton className="h-8 w-36 rounded-lg" />
                </div>
            </Card.Header>
            {/* Form skeleton */}
            <Card.Body>
                <div className="flex flex-col gap-5">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="flex flex-col gap-1.5">
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-10 w-full rounded-lg" />
                        </div>
                    ))}
                    <div className="h-px bg-border-100" />
                    <div className="flex gap-3">
                        <Skeleton className="h-10 w-24 rounded-lg" />
                        <Skeleton className="h-10 flex-1 rounded-lg" />
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
}

function Profile() {
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const offStart = router.on("start", () => setIsLoading(true));
        const offFinish = router.on("finish", () => setIsLoading(false));
        return () => { offStart(); offFinish(); };
    }, []);

    return (
        <>
            <Head title="Profil Saya" />
            <div className="flex justify-center">
                {isLoading ? (
                    <ProfileSkeleton />
                ) : (
                    <Card className="w-full max-w-lg">
                        <Card.Header>
                            <ProfileHeader />
                        </Card.Header>
                        <Card.Body>
                            <ProfileForm />
                        </Card.Body>
                    </Card>
                )}
            </div>
        </>
    );
}

Profile.layout = [DashLayout];

export default Profile;
