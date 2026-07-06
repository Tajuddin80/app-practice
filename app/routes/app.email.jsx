import { useState } from "react";

export default function EmailPage() {
    const [submittedEmail, setSubmittedEmail] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const email = formData.get("email");

        // FormDataEntryValue is string | File, but for an email input it will be a string.
        if (typeof email === "string") {
            setSubmittedEmail(email);
        } else {
            setSubmittedEmail("");
        }

        event.currentTarget.reset();
    };

    return (
        <s-page heading="Email Form" inlineSize="base">
            <s-section heading="Email">
                <s-stack direction="block" gap="base">
                    <s-text type="strong">Email</s-text>

                    <form onSubmit={handleSubmit}>
                        <s-stack direction="inline" alignItems="center" gap="base">
                            <s-email-field
                                name="email"
                                placeholder="you@example.com"
                                autocomplete="email"
                                required
                            ></s-email-field>

                            <s-button variant="primary" type="submit">
                                Submit
                            </s-button>
                        </s-stack>
                    </form>
                </s-stack>

                <s-text>
                    Submitted Email: {submittedEmail || "No email submitted"}
                </s-text>
            </s-section>

            <s-section heading="Actions">
                <s-stack
                    direction="inline"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <s-button variant="primary"> Save </s-button>
                    <s-button variant="primary" onClick={() => {
                        setSubmittedEmail("");
                        console.log("Email removed");
                    }} tone="critical"> Remove </s-button>
                </s-stack>
            </s-section>

        </s-page>
    );
}