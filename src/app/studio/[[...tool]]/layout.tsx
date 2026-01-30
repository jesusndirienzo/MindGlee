// app/studio/[[...tool]]/layout.tsx
import StyledComponentsRegistry from "../../../sanity/lib/registry";

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StyledComponentsRegistry>{children}</StyledComponentsRegistry>;
}
