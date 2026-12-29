import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  decorators: [(Story, context) => {
    const title = String(context.title ?? "");
    const isCashier =
      title === "Overview" ||
      title.startsWith("Foundations/") ||
      title.startsWith("Atoms/") ||
      title.startsWith("Molecules/") ||
      title.startsWith("Organisms/") ||
      title.startsWith("Templates/");
    const isDark = context.globals.theme === "dark";
    const scope = isCashier ? (isDark ? "cashier-ds" : "cashier-paper") : "";
    const brand = String(context.globals.brand ?? "novabet");
    const isFullBleed =
      Boolean(context.parameters?.fullBleed) ||
      title === "Overview" ||
      title.startsWith("Foundations/") ||
      title.startsWith("Atoms/") ||
      title.startsWith("Molecules/") ||
      title === "Organisms/Bottom Sheets" ||
      title === "Organisms/Home Hub Modules" ||
      title === "Organisms/Transaction Status Card" ||
      title === "Organisms/KYC Verification" ||
      title.startsWith("Templates/");
    return (
      <div
        className={`${isDark ? "dark" : ""} ${scope} min-h-screen bg-background text-foreground`}
        data-brand={isCashier ? brand : undefined}
      >
        <div className={isCashier && isFullBleed ? "" : "p-6"}>
          <Story />
        </div>
      </div>
    );
  }],
  globalTypes: {
    theme: { description: "Theme", toolbar: { title: "Theme", items: ["light", "dark"], dynamicTitle: true } },
    brand: {
      description: "White-label brand",
      toolbar: {
        title: "Brand",
        items: ["novabet", "voltplay", "arenabet"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "dark", brand: "novabet" },
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'todo' },
    options: {
      showPanel: false,
      storySort: {
        order: [
          'Overview',
          'Foundations',
          ['Design Tokens', 'Icons & 3D Marks'],
          'Atoms',
          ['Actions', 'Badges & Display', 'Inputs & Controls'],
          'Molecules',
          ['Widget Header', 'Cards & Rows', 'Navigation & Pickers', 'Feedback & Summaries'],
          'Organisms',
          [
            'Bonus Offer',
            'Home Hub Modules',
            'Bottom Sheets',
            'Deposit Timeline',
            'Transaction Status Card',
            'Payment Forms',
            'Payment Status Screens',
            'KYC Verification',
          ],
          'Templates',
          [
            'Home Hub',
            'Deposit',
            ['Methods', 'BLIK Outcomes', 'Card Outcomes'],
            'Withdrawal',
            ['Overview & States', 'Rails & Outcomes', 'KYC'],
            'Transaction History',
            ['List States', 'Detail Views'],
          ],
        ],
      },
    },
  },
}
export default preview
