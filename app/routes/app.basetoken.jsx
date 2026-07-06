export default function ExampleBaseTokens() {
  return (
    <s-page heading="Base token" inlineSize="base">
      <s-section heading="Spacing and border">
        <s-box
          padding="base"
          background="subdued"
          border="base"
          borderRadius="base"
        >
          <s-text>Content with base padding, border, and radius.</s-text>
        </s-box>
      </s-section>

      <s-section heading="Stack gap">
        <s-stack direction="block" gap="base">
          <s-box padding="base" background="subdued">
            <s-text>Item 1</s-text>
          </s-box>
          <s-box padding="base" background="subdued">
            <s-text>Item 2</s-text>
          </s-box>
        </s-stack>
      </s-section>
    </s-page>
  );
}