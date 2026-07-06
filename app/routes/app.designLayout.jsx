export default function DesignLayout() {
    return (
        <s-page heading="Dashboard" inlineSize="large">
            <s-section padding="base">
                <s-stack background="base" inlineSize="large" justifyContent="space-between" direction="inline" padding="large" alignItems="center">
                  <s-button icon="settings">settings</s-button>
                    <s-stack direction="inline" gap="base" alignItems="center">
                        <s-button commandFor="customer-menu">Edit customer</s-button>

                        <s-menu id="customer-menu" accessibilityLabel="Customer actions">
                            <s-button icon="merge">Merge customer</s-button>
                            <s-button icon="incoming">Request customer data</s-button>
                            <s-button icon="delete" tone="critical">
                                Delete customer
                            </s-button>
                        </s-menu>

                        <s-button>Login</s-button>
                    </s-stack>
                </s-stack>
                {/* Outer grid: Sidebar | Main+Right */}
                <s-grid gridTemplateColumns="50px 1fr" gap="base" background="subdued">
                    {/* Sidebar */}
                    <s-box padding="base" background="base" borderRadius="base">
                        <s-stack direction="block" gap="base" alignItems="center" >
                            <s-button variant="primary" icon="plus"></s-button>
                            <s-button variant="primary" icon="search"></s-button>
                            <s-button variant="primary" icon="settings"></s-button>
                            <s-button variant="primary" icon="delete"></s-button>
                            <s-button variant="primary" icon="edit"></s-button>
                        </s-stack>
                    </s-box>
                    {/* Middle + right area */}
                    <s-box padding="base" background="subdued" borderRadius="base">
                        <s-heading>Main content</s-heading>
                        <s-paragraph>
                            This area can take the majority of the width
                        </s-paragraph>

                    </s-box>
                </s-grid></s-section>
        </s-page>
    );
}