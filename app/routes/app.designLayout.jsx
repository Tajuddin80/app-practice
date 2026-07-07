// export default function DesignLayout() {
//     return (
//         <s-page heading="Dashboard" inlineSize="large">
//             <s-section padding="base">
//                 <s-stack background="base" inlineSize="large" justifyContent="space-between" direction="inline" padding="large" alignItems="center">
//                   <s-button icon="settings">settings</s-button>
//                     <s-stack direction="inline" gap="base" alignItems="center">
//                         <s-button commandFor="customer-menu">Edit customer</s-button>

//                         <s-menu id="customer-menu" accessibilityLabel="Customer actions">
//                             <s-button icon="merge">Merge customer</s-button>
//                             <s-button icon="incoming">Request customer data</s-button>
//                             <s-button icon="delete" tone="critical">
//                                 Delete customer
//                             </s-button>
//                         </s-menu>

//                         <s-button>Login</s-button>
//                     </s-stack>
//                 </s-stack>
//                 {/* Outer grid: Sidebar | Main+Right */}
//                 <s-grid gridTemplateColumns="50px 1fr" gap="base" background="subdued">
//                     {/* Sidebar */}
//                     <s-box padding="base" background="base" borderRadius="base">
//                         <s-stack direction="block" gap="base" alignItems="center" >
//                             <s-button variant="primary" icon="plus"></s-button>
//                             <s-button variant="primary" icon="search"></s-button>
//                             <s-button variant="primary" icon="settings"></s-button>
//                             <s-button variant="primary" icon="delete"></s-button>
//                             <s-button variant="primary" icon="edit"></s-button>
//                         </s-stack>
//                     </s-box>
//                     {/* Middle + right area */}
//                     <s-box padding="base" background="subdued" borderRadius="base">
//                         <s-heading>Main content</s-heading>
//                         <s-paragraph>
//                             This area can take the majority of the width
//                         </s-paragraph>

//                     </s-box>
//                 </s-grid></s-section>
//         </s-page>
//     );
// }

export default function DesignLayout() {
    const productClicked = () => {
        console.log("user clicked last product")
    }

    const demoTagWeight = [{
        id: 1,
        value: "US",
        size: "120KB",
        tone: "success",
        badge_text: "Healthy"
    }, {
        id: 2,
        value: "UK",
        size: "145KB",
        tone: "warning",
        badge_text: "Monitor"
    }, {
        id: 3,
        value: "Canada",
        size: "150KB",
        tone: "critical",
        badge_text: "Heavy"
    }
    ]
    const campaignData = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1782275455679-8926ea0b88fc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            title: "Campaign 1",
            status: "Active"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1782275455679-8926ea0b88fc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            title: "Campaign 2",
            status: "Inactive"
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1782275455679-8926ea0b88fc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            title: "Campaign 3",
            status: "Active"
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1782275455679-8926ea0b88fc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            title: "Campaign 4",
            status: "Inactive"
        }
    ]
    return (
        <s-page heading="My Shop Dashboard" inlineSize="large">

            <s-section heading="Horizontal stack" padding="base">
                <s-stack direction="inline" gap="base" alignItems="center" justifyContent="space-between">
                    <s-avatar initials="AB" size="small" alt="Avatar" />
                    <s-stack direction="block" gap="none">
                        <s-text type="strong">Alice Brown</s-text>
                        <s-paragraph tone="neutral" color="subdued">
                            Store owner
                        </s-paragraph>
                    </s-stack>
                    <s-button variant="secondary">View profile</s-button>
                </s-stack>
            </s-section>

            <s-section padding="base">
                {/* 1. Top navigation bar (header) */}
                <s-box padding="base" border="base" borderRadius="none">
                    <s-stack
                        direction="inline"
                        alignItems="center"
                        justifyContent="space-between"
                        gap="base"
                    >
                        {/* Left: branding */}
                        <s-stack direction="inline" alignItems="center" gap="base">
                            <s-thumbnail />
                            <s-stack direction="block" gap="none">
                                <s-text type="strong">Tasty</s-text>
                                <s-paragraph tone="neutral" color="subdued">
                                    Experience optimization platform
                                </s-paragraph>
                            </s-stack>
                        </s-stack>

                        {/* Right: global actions (account selector + user avatar) */}
                        <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="end">
                            <s-select
                                label="Account"
                                name="account"
                                placeholder="Select account"
                            >
                                <s-option value="shop-1">My Shopify Store</s-option>
                                <s-option value="shop-2">International Store</s-option>
                            </s-select>

                            <s-avatar initials="JD" alt="Jane Doe" size="large" />
                        </s-grid>
                    </s-stack>
                </s-box>

                {/* 2. Main layout split: sidebar + main content */}
                <s-stack direction="block" gap="base" padding="none">
                    <s-grid
                        gridTemplateColumns="auto 1fr"
                        gap="base"
                        alignItems="stretch"
                    >
                        {/* Left: narrow sidebar */}
                        <s-box padding="base" border="base" borderRadius="base">
                            <s-stack direction="block" gap="base" alignItems="center">
                                {/* Collapse toggle */}
                                <s-button
                                    variant="tertiary"
                                    icon="menu-vertical"
                                    accessibilityLabel="Collapse navigation"
                                ></s-button>

                                {/* Icon-only navigation items (modules) */}
                                <s-button
                                    variant="tertiary"
                                    icon="cart"
                                    accessibilityLabel="Dashboard"
                                ></s-button>
                                <s-button
                                    variant="tertiary"
                                    icon="product"
                                    accessibilityLabel="Campaigns"
                                ></s-button>
                                <s-button
                                    variant="tertiary"
                                    icon="cart"
                                    accessibilityLabel="Audiences"
                                ></s-button>
                                <s-button
                                    variant="tertiary"
                                    icon="product"
                                    accessibilityLabel="Personalizations"
                                ></s-button>
                                <s-button
                                    variant="tertiary"
                                    icon="cart"
                                    accessibilityLabel="Reports"
                                ></s-button>
                                <s-button
                                    variant="tertiary"
                                    icon="product"
                                    onClick={() => productClicked()}
                                    accessibilityLabel="Settings"
                                ></s-button>
                            </s-stack>
                        </s-box>

                        {/* Right: main content area */}
                        <s-box padding="base" background="subdued" borderRadius="base">
                            <s-stack direction="block" gap="base">
                                {/* 3.1 Row 1: Dashboard title + global filters */}
                                <s-box
                                    padding="base"
                                    background="base"
                                    border="base"
                                    borderRadius="base"
                                >
                                    <s-stack
                                        direction="inline"
                                        gap="base"
                                        alignItems="start"
                                        justifyContent="space-between"
                                    >
                                        {/* Left: page heading + greeting */}
                                        <s-stack direction="block" gap="none">
                                            <s-heading>My Shop Dashboard</s-heading>
                                            <s-paragraph tone="neutral" color="subdued">
                                                Welcome back, here is an overview of your shop
                                                performance.
                                            </s-paragraph>
                                        </s-stack>

                                        {/* Right: global filters */}
                                        <s-stack direction="inline" gap="base" alignItems="start" justifyContent="space-between">
                                            <s-select
                                                label="Scope"
                                                name="scope"
                                                placeholder="All properties"
                                            >
                                                <s-option value="all">All properties</s-option>
                                                <s-option value="main">Main store</s-option>
                                                <s-option value="eu">EU markets</s-option>
                                            </s-select>
                                            <s-date-picker type="range" name="dateRange" />
                                            <s-button variant="secondary" icon="save">
                                                Save view
                                            </s-button>
                                        </s-stack>
                                    </s-stack>
                                </s-box>

                                {/* 3.2 Row 2: 3-column performance metrics */}
                                <s-grid
                                    gridTemplateColumns="minmax(220px, 260px) 2fr minmax(220px, 260px)"
                                    gap="base"
                                >
                                    {/* Left column: Live Campaigns */}
                                    <s-box
                                        padding="base"
                                        background="base"
                                        border="base"
                                        borderRadius="base"
                                    >
                                        <s-stack direction="block" gap="base">
                                            <s-heading>Live campaigns</s-heading>
                                            <s-stack direction="block" gap="base">
                                                {/* Tests */}
                                                {campaignData.map((data) => {
                                                    return (
                                                        <s-stack
                                                            direction="inline"
                                                            alignItems="center"
                                                            justifyContent="space-between"
                                                        >
                                                            <s-stack
                                                                direction="inline"
                                                                gap="base"
                                                                alignItems="center"
                                                            >
                                                                <s-thumbnail
                                                                    src={data.image}
                                                                    alt={data.title}
                                                                    size="small"
                                                                />
                                                                <s-text type="strong">{data.title}</s-text>
                                                            </s-stack>
                                                            <s-text type="strong">{data.status}</s-text>
                                                        </s-stack>)
                                                })}
                                            </s-stack>
                                        </s-stack>
                                    </s-box>

                                    {/* Middle column: Campaigns Launched (chart placeholder) */}
                                    <s-box
                                        padding="base"
                                        background="base"
                                        border="base"
                                        borderRadius="base"
                                    >
                                        <s-stack direction="block" gap="base">
                                            <s-stack
                                                direction="inline"
                                                justifyContent="space-between"
                                                alignItems="center"
                                            >
                                                <s-stack direction="block" gap="none">
                                                    <s-heading>Campaigns launched</s-heading>
                                                    <s-paragraph tone="neutral" color="subdued">
                                                        Total launched in selected period
                                                    </s-paragraph>
                                                </s-stack>
                                                <s-text type="strong">58 total</s-text>
                                            </s-stack>

                                            {/* Legend */}
                                            <s-stack
                                                direction="inline"
                                                gap="base"
                                                alignItems="center"
                                            >
                                                <s-chip color="strong">US</s-chip>
                                                <s-chip color="base">EU</s-chip>
                                                <s-chip color="subdued">APAC</s-chip>
                                            </s-stack>

                                            {/* Replace this placeholder with your chart implementation */}
                                            <s-box
                                                padding="base"
                                                background="subdued"
                                                borderRadius="base"
                                            >
                                                <s-paragraph tone="neutral" color="subdued">
                                                    [Bar chart by market would render here]
                                                </s-paragraph>
                                            </s-box>
                                        </s-stack>
                                    </s-box>

                                    {/* Right column: Tag Weight by region */}
                                    <s-box
                                        padding="base"
                                        background="base"
                                        border="base"
                                        borderRadius="base"
                                    >
                                        <s-stack direction="block" gap="base">
                                            <s-heading>Tag weight</s-heading>
                                            <s-stack direction="block" gap="base">

                                                {
                                                    demoTagWeight.map((data) => {
                                                        return (

                                                            <s-stack
                                                                direction="inline"
                                                                justifyContent="space-between"
                                                                alignItems="center"
                                                            >
                                                                <s-text>{data.value}</s-text>
                                                                <s-stack
                                                                    direction="inline"
                                                                    gap="base"
                                                                    alignItems="center"
                                                                >
                                                                    <s-text type="strong">{
                                                                        data.size}</s-text>
                                                                    <s-badge tone={data.tone} color="base">
                                                                        {data.badge_text}
                                                                    </s-badge>
                                                                </s-stack>
                                                            </s-stack>

                                                        )
                                                    })
                                                }
                                            </s-stack>
                                        </s-stack>
                                    </s-box>
                                </s-grid>



                                {/* 3.3 Row 3: Operational data block (2 columns) */}
                                <s-grid gridTemplateColumns="1fr 1fr" gap="base">

                                    {/* Left: Campaigns scheduled */}
                                    <s-box
                                        padding="base"
                                        background="base"
                                        border="base"
                                        borderRadius="base"
                                    >
                                        <s-stack direction="block" gap="base">
                                            <s-heading>Campaigns scheduled</s-heading>
                                            <s-table variant="auto">
                                                <s-table-header-row>
                                                    <s-table-header listSlot="primary">
                                                        Campaign
                                                    </s-table-header>
                                                    <s-table-header listSlot="labeled">
                                                        Status
                                                    </s-table-header>
                                                    <s-table-header listSlot="labeled">
                                                        Scheduled
                                                    </s-table-header>
                                                </s-table-header-row>
                                                <s-table-body>
                                                    <s-table-row>
                                                        <s-table-cell>
                                                            <s-stack
                                                                direction="inline"
                                                                gap="base"
                                                                alignItems="center"
                                                            >
                                                                <s-thumbnail
                                                                    src="https://example.com/campaign-icon.svg"
                                                                    alt="Campaign"
                                                                    size="small"
                                                                />
                                                                <s-text>Summer A/B test</s-text>
                                                            </s-stack>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-badge tone="info" color="base">
                                                                Queued
                                                            </s-badge>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-badge tone="success" color="base">
                                                                Jun 20, 09:00
                                                            </s-badge>
                                                        </s-table-cell>
                                                    </s-table-row>

                                                    <s-table-row>
                                                        <s-table-cell>
                                                            <s-stack
                                                                direction="inline"
                                                                gap="base"
                                                                alignItems="center"
                                                            >
                                                                <s-thumbnail
                                                                    src="https://example.com/campaign-icon.svg"
                                                                    alt="Campaign"
                                                                    size="small"
                                                                />
                                                                <s-text>Homepage personalization</s-text>
                                                            </s-stack>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-badge tone="warning" color="base">
                                                                Needs review
                                                            </s-badge>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-badge tone="success" color="base">
                                                                Jun 22, 14:30
                                                            </s-badge>
                                                        </s-table-cell>
                                                    </s-table-row>
                                                </s-table-body>
                                            </s-table>
                                        </s-stack>
                                    </s-box>

                                    {/* Right: Most active collaborators */}
                                    <s-box
                                        padding="base"
                                        background="base"
                                        border="base"
                                        borderRadius="base"
                                    >
                                        <s-stack direction="block" gap="base">
                                            <s-heading>Most active collaborators</s-heading>
                                            <s-table variant="auto">
                                                <s-table-header-row>
                                                    <s-table-header listSlot="primary">
                                                        User
                                                    </s-table-header>
                                                    <s-table-header listSlot="labeled">
                                                        Connections
                                                    </s-table-header>
                                                    <s-table-header listSlot="labeled">
                                                        Last login
                                                    </s-table-header>
                                                </s-table-header-row>
                                                <s-table-body>
                                                    <s-table-row>
                                                        <s-table-cell>
                                                            <s-stack
                                                                direction="inline"
                                                                gap="base"
                                                                alignItems="center"
                                                            >
                                                                <s-avatar
                                                                    initials="JD"
                                                                    size="small"
                                                                    alt="Jane Doe"
                                                                />
                                                                <s-text>Jane Doe</s-text>
                                                            </s-stack>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-text type="strong">34</s-text>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-paragraph tone="neutral" color="subdued">
                                                                Today, 08:15
                                                            </s-paragraph>
                                                        </s-table-cell>
                                                    </s-table-row>

                                                    <s-table-row>
                                                        <s-table-cell>
                                                            <s-stack
                                                                direction="inline"
                                                                gap="base"
                                                                alignItems="center"
                                                            >
                                                                <s-avatar
                                                                    initials="MS"
                                                                    size="small"
                                                                    alt="Mark Smith"
                                                                />
                                                                <s-text>Mark Smith</s-text>
                                                            </s-stack>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-text type="strong">27</s-text>
                                                        </s-table-cell>
                                                        <s-table-cell>
                                                            <s-paragraph tone="neutral" color="subdued">
                                                                Yesterday, 16:40
                                                            </s-paragraph>
                                                        </s-table-cell>
                                                    </s-table-row>
                                                </s-table-body>
                                            </s-table>
                                        </s-stack>
                                    </s-box>

                                </s-grid>
                            </s-stack>
                        </s-box>
                    </s-grid>
                </s-stack>
            </s-section>
        </s-page>
    );
}
