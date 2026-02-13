import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
    return (
        <div className="flex h-screen items-center justify-center bg-dc-bg-tertiary">
            <SignUp />
        </div>
    );
}
