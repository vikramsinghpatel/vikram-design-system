import React from "react";
import { createRoot } from "react-dom/client";
import {
  Badge,
  Button,
  Card,
  Input,
  ThemeProvider,
} from "@vikram-singh-patel/design-system";
import type { ButtonProps, ButtonVariant, IconButtonProps, SelectProps, RadioGroupProps, SwitchProps } from "@vikram-singh-patel/design-system";
import "@vikram-singh-patel/design-system/styles.css";

// Compile against the published declaration surface, not source files.
const variant: ButtonVariant = "outline";
const buttonProps: ButtonProps = { variant };
const iconProps: IconButtonProps = { label: "Action", children: "..." };
const selectProps: SelectProps = { label: "Category", options: [] };
const radioProps: RadioGroupProps = { label: "Choice", name: "choice", options: [] };
const switchProps: SwitchProps = { label: "Enabled", checked: false, onChange: () => undefined };
void [iconProps, selectProps, radioProps, switchProps];

function ConsumerApp() {
  return (
    <ThemeProvider defaultAppearance="light" defaultBrand="ocean" persist={false}>
      <main className="mx-auto grid min-h-screen max-w-2xl content-center gap-6 p-8">
        <div className="space-y-2">
          <Badge tone="success">Package installed</Badge>
          <h1 className="text-2xl font-semibold text-foreground">Independent consumer app</h1>
          <p className="text-sm text-foreground-secondary">
            This app imports the built package, public component types and compiled styles.
          </p>
        </div>
        <Card className="grid gap-4">
          <Input label="Company name" placeholder="Enter a company name" />
          <div className="flex flex-wrap gap-2">
            <Button>Primary action</Button>
            <Button {...buttonProps}>Secondary action</Button>
          </div>
        </Card>
      </main>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConsumerApp />
  </React.StrictMode>,
);
