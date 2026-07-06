export default function ExtraPage() {
  return (
    <s-page heading="Extra page" inlineSize="base">
      <s-section heading="Extra section">
        <s-paragraph>
          The app template comes with an additional page which demonstrates how
          to create multiple pages within app navigation using{" "}
          <s-link
            href="https://shopify.dev/docs/apps/tools/app-bridge"
            target="_blank"
            tone="critical"
            underline="none"
          >
            App Bridge
          </s-link>
          .
        </s-paragraph>

        <s-paragraph>
          To create your own page and have it show up in the app navigation, add
          a page inside <code>app/routes</code>, and a link to it in the{" "}
          <code>&lt;ui-nav-menu&gt;</code> component found in{" "}
          <code>app/routes/app.jsx</code>.
        </s-paragraph>
      </s-section>
      <s-section>
        <s-stack direction="inline" gap="base">
          <s-button variant="primary" href="https://www.google.com" target="_blank">Google</s-button>
          <s-button variant="secondary">Secondary button</s-button>
          <s-button variant="tertiary">Tertiary</s-button>
          <s-button variant="auto"></s-button>
        </s-stack>
      </s-section>

{/* table testing  */}
      <s-section heading="Table section">
        <s-table variant="auto">
          <s-table-header-row>
            <s-table-header listSlot="primary">Title</s-table-header>
            <s-table-header listSlot="labeled" format="text">
              Price
            </s-table-header>
            <s-table-header listSlot="labeled" format="text">
              Status
            </s-table-header>
          </s-table-header-row>

          <s-table-body>
            <s-table-row>
              <s-table-cell>Example product 1</s-table-cell>
              <s-table-cell>$10.00</s-table-cell>
              <s-table-cell>Active</s-table-cell>
            </s-table-row>
            <s-table-row>
              <s-table-cell>Example product 2</s-table-cell>
              <s-table-cell>$25.00</s-table-cell>
              <s-table-cell>Draft</s-table-cell>
            </s-table-row>
            <s-table-row>
              <s-table-cell>Example product 3</s-table-cell>
              <s-table-cell>$40.00</s-table-cell>
              <s-table-cell>Archived</s-table-cell>
            </s-table-row>
          </s-table-body>
        </s-table>
      </s-section>

{/* popover testing */}
      <s-section heading="Testing popover">
        <s-button commandFor="actions-popover">Open popover</s-button>
        <s-popover id="actions-popover">
          <s-stack direction="block">
            <s-button variant="tertiary">Button 3</s-button>
            <s-button variant="tertiary">Button 1</s-button>
            <s-button variant="tertiary">Button 2</s-button>
          </s-stack>
        </s-popover>
      </s-section>

      <s-section slot="aside" heading="Resources">
        <s-unordered-list>
          <s-list-item>
            <s-link
              href="https://shopify.dev/docs/apps/design-guidelines/navigation#app-nav"
              target="_blank"
              tone="auto"
            >
              App nav best practices
            </s-link>
          </s-list-item>
        </s-unordered-list>
      </s-section>

      
    </s-page>
  );
}