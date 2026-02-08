// Generate static paths for artifacts
export async function generateStaticParams() {
  // Pre-generate pages for artifact IDs 1-20
  return Array.from({ length: 20 }, (_, i) => ({
    id: String(i + 1),
  }))
}

export default function ArtifactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
