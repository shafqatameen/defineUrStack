import { BuilderWorkspace } from "@/modules/builder/components/BuilderWorkspace"

export const metadata = {
  title: 'Stack Builder | DefineUrStack',
  description: 'Select your tech stack and architecture to generate a production blueprint.',
}

export default function BuilderPage() {
  return <BuilderWorkspace />
}
